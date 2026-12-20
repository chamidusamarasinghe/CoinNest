// DataContext keeps all the app data in one place, so every screen can use it.
// - useState keeps the data in memory.
// - useEffect loads the data from AsyncStorage when the app opens,
//   and saves it again every time something changes.

import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { makeId, getReminderTime } from '../utils/helpers';
import { cancelReminder, showReminderNow } from '../utils/notifications';

const STORAGE_KEY = '@smart_expense_data';
const DataContext = createContext();

export function DataProvider({ children }) {
  const [transactions, setTransactions] = useState([]);
  const [budget, setBudget] = useState(0); // monthly budget in LKR
  const [goals, setGoals] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // 1. Load saved data one time when the app starts
  useEffect(() => {
    async function loadData() {
      try {
        const text = await AsyncStorage.getItem(STORAGE_KEY);
        if (text !== null) {
          const data = JSON.parse(text);
          setTransactions(data.transactions);
          setBudget(data.budget);
          setGoals(data.goals);
          setReminders(data.reminders);
        }
      } catch (error) {
        console.log('Could not load data:', error);
      }
      setLoaded(true);
    }
    loadData();
  }, []);

  // 2. Save all data when anything changes (only after loading is finished)
  useEffect(() => {
    if (!loaded) return;
    const data = { transactions, budget, goals, reminders };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data)).catch((error) =>
      console.log('Could not save data:', error)
    );
  }, [transactions, budget, goals, reminders, loaded]);

  // 3. Check every 5 seconds if a reminder is due, and show its notification
  useEffect(() => {
    const timer = setInterval(() => {
      const due = reminders.find((r) => !r.shown && getReminderTime(r) <= new Date());
      if (due) {
        setReminders(reminders.map((r) => (r.id === due.id ? { ...r, shown: true } : r)));
        showReminderNow(due);
      }
    }, 5000);
    return () => clearInterval(timer); // stop the old timer
  }, [reminders]);

  // ----- Transactions -----
  function addTransaction(item) {
    setTransactions([{ ...item, id: makeId() }, ...transactions]);
  }

  function updateTransaction(id, item) {
    setTransactions(transactions.map((t) => (t.id === id ? { ...item, id } : t)));
  }

  function deleteTransaction(id) {
    setTransactions(transactions.filter((t) => t.id !== id));
  }

  // ----- Savings goals -----
  function addGoal(goal) {
    setGoals([...goals, { ...goal, id: makeId(), saved: 0 }]);
  }

  function addMoneyToGoal(id, amount) {
    setGoals(goals.map((g) => (g.id === id ? { ...g, saved: g.saved + amount } : g)));
  }

  function deleteGoal(id) {
    setGoals(goals.filter((g) => g.id !== id));
  }

  // ----- Reminders -----
  function addReminder(reminder) {
    setReminders([...reminders, { ...reminder, id: makeId() }]);
  }

  function deleteReminder(id) {
    const reminder = reminders.find((r) => r.id === id);
    cancelReminder(reminder.notificationId);
    setReminders(reminders.filter((r) => r.id !== id));
  }

  return (
    <DataContext.Provider
      value={{
        transactions,
        budget,
        goals,
        reminders,
        setBudget,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        addGoal,
        addMoneyToGoal,
        deleteGoal,
        addReminder,
        deleteReminder,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

// Screens use this to get the data: const { transactions } = useData();
export function useData() {
  return useContext(DataContext);
}
