// SCREEN 5 - Reports
// Feature 4: Smart Spending Analysis (totals, spending by category, alerts and tips)
// Feature 6: Recurring Expense Reminders
// Feature 7: Monthly PDF Report

import React, { useState } from 'react';
import { View, Text, ScrollView, Platform, StyleSheet } from 'react-native';
import { useData } from '../context/DataContext';
import {
  formatLKR,
  getToday,
  getThisMonth,
  getMonthTransactions,
  getTotals,
  getCategoryTotals,
  getPercent,
  getInsights,
  getBudgetMessage,
  getDailyLimit,
  getReminderTime,
} from '../utils/helpers';
import { showMessage } from '../utils/messages';
import { createMonthlyReport } from '../utils/pdfReport';
import { scheduleReminder, askBrowserPermission } from '../utils/notifications';
import { getCategory } from '../constants/categories';
import COLORS from '../constants/colors';
import Header from '../components/Header';
import Card from '../components/Card';
import InputField from '../components/InputField';
import DateField from '../components/DateField';
import AppButton from '../components/AppButton';
import ProgressBar from '../components/ProgressBar';
import AlertBox from '../components/AlertBox';
import Icon from '../components/Icon';
import SmallButton from '../components/SmallButton';

export default function ReportsScreen() {
  const { transactions, budget, reminders, addReminder, deleteReminder } = useData();

  // Reminder form
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [dueDate, setDueDate] = useState(getToday());
  const [dueTime, setDueTime] = useState('');
  const [errors, setErrors] = useState({});

  // This month's data for the analysis
  const monthList = getMonthTransactions(transactions, getThisMonth());
  const totals = getTotals(monthList);
  const totalSpent = totals.expense;
  const savings = totals.balance; // income - expenses
  const categoryTotals = getCategoryTotals(monthList);
  const tips = getInsights(transactions);

  // Budget alerts (same rules as the Budget screen)
  const budgetPercent = getPercent(totalSpent, budget);
  const spentToday = getTotals(transactions.filter((t) => t.date === getToday())).expense;
  const dailyLimit = getDailyLimit(budget, totalSpent - spentToday);

  // ----- Feature 6: reminders -----
  async function saveReminder() {
    const newErrors = {};
    if (title.trim() === '') newErrors.title = 'Please enter a name.';
    if (amount === '' || isNaN(amount) || Number(amount) <= 0) {
      newErrors.amount = 'Please enter an amount more than 0.';
    }
    if (dueDate === '') newErrors.dueDate = 'Please select a date.';
    if (dueTime === '') newErrors.dueTime = 'Please select a time.';
    else if (getReminderTime({ dueDate, dueTime }) <= new Date()) {
      newErrors.dueTime = 'Please select a time in the future.';
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const reminder = { title: title.trim(), amount: Number(amount), dueDate, dueTime };
    askBrowserPermission();
    const notificationId = await scheduleReminder(reminder); // null in a browser
    addReminder({ ...reminder, notificationId });
    setTitle('');
    setAmount('');
    setDueDate(getToday());
    setDueTime('');

    if (Platform.OS === 'web') {
      showMessage('Success', 'Reminder saved. Keep this page open, and allow notifications if the browser asks.');
    } else if (notificationId) {
      showMessage('Success', 'Reminder saved. You will get a notification.');
    } else {
      showMessage('Reminder saved', 'Notifications are off. Please allow them in phone settings.');
    }
  }

  // ----- Feature 7: PDF report -----
  async function exportPdf() {
    if (monthList.length === 0) {
      showMessage('No data', 'Add some transactions this month first.');
      return;
    }
    try {
      const saved = await createMonthlyReport(transactions);
      if (saved) showMessage('Success', 'PDF report saved.');
    } catch (error) {
      console.log('PDF error:', error);
      showMessage('Error', `Could not create the PDF. ${error.message}`);
    }
  }

  return (
    <ScrollView style={styles.screen}>
      {/* Feature 7: the PDF button is in the header */}
      <Header title="Reports" subtitle="Summary and alerts">
        <AppButton title="Export PDF" icon="file-pdf-box" onPress={exportPdf} />
      </Header>

      <View style={styles.content}>
        {/* Feature 4: this month's totals */}
        <View style={styles.row}>
          <Card style={styles.half}>
            <Text style={styles.small}>Total Spent</Text>
            <Text style={styles.amount}>{formatLKR(totalSpent)}</Text>
            <Text style={styles.small}>this month</Text>
          </Card>
          <Card style={styles.half}>
            <Text style={styles.small}>Net Savings</Text>
            <Text style={[styles.amount, { color: savings < 0 ? COLORS.expense : COLORS.income }]}>
              {formatLKR(savings)}
            </Text>
            <Text style={styles.small}>income - expenses</Text>
          </Card>
        </View>

        {/* Feature 4: spending by category */}
        <Card title="Spending by Category (this month)">
          {totalSpent === 0 ? (
            <Text style={styles.empty}>No expenses this month.</Text>
          ) : (
            Object.keys(categoryTotals).map((category) => {
              const percent = getPercent(categoryTotals[category], totalSpent);
              return (
                <View key={category}>
                  <View style={styles.row}>
                    <Text style={styles.text}>{category}</Text>
                    <Text style={styles.small}>
                      {formatLKR(categoryTotals[category])} ({percent}%)
                    </Text>
                  </View>
                  <ProgressBar percent={percent} color={getCategory(category).color} />
                </View>
              );
            })
          )}
        </Card>

        {/* Budget alerts: show only if a budget is set */}
        {budget > 0 ? (
          <Card title="Budget Alerts">
            <AlertBox
              warning={budgetPercent >= 50}
              title={`${budgetPercent}% of budget used`}
              text={getBudgetMessage(budgetPercent)}
            />
            <AlertBox
              warning={spentToday > dailyLimit}
              title={spentToday > dailyLimit ? 'Over your daily limit' : 'Daily limit on track'}
              text={`Spent today: ${formatLKR(spentToday)}. Daily limit: ${formatLKR(dailyLimit)}.`}
            />
          </Card>
        ) : null}

        {/* Feature 4: smart tips */}
        <Card title="Smart Insights">
          {tips.map((tip, index) => (
            <View key={index} style={styles.tip}>
              <Icon name="lightbulb-on-outline" color={COLORS.warning} />
              <Text style={[styles.text, styles.flex]}>{tip}</Text>
            </View>
          ))}
        </Card>

        {/* Feature 6: reminders */}
        <Card title="Payment Reminders">
          <InputField label="Name" value={title} onChangeText={setTitle} placeholder="e.g. Wi-Fi bill" error={errors.title} />
          <InputField label="Amount (LKR)" value={amount} onChangeText={setAmount} placeholder="e.g. 2900" keyboardType="numeric" error={errors.amount} />
          <DateField label="Due Date" value={dueDate} onChange={setDueDate} error={errors.dueDate} />
          <DateField label="Time" mode="time" value={dueTime} onChange={setDueTime} error={errors.dueTime} />
          <AppButton title="Add Reminder" icon="plus" onPress={saveReminder} />

          {reminders.length === 0 ? (
            <Text style={styles.empty}>No reminders yet.</Text>
          ) : (
            reminders.map((r) => (
              <View key={r.id} style={styles.reminderRow}>
                <View style={styles.flex}>
                  <Text style={styles.reminderTitle}>{r.title}</Text>
                  <Text style={styles.small}>
                    {formatLKR(r.amount)} • Due {r.dueDate} {r.dueTime}
                  </Text>
                </View>
                <SmallButton title="Delete" icon="trash-can-outline" onPress={() => deleteReminder(r.id)} danger />
              </View>
            ))
          )}
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 16,
  },
  text: {
    fontSize: 15,
    color: COLORS.text,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  half: {
    width: '48%',
  },
  amount: {
    fontSize: 19,
    fontWeight: 'bold',
    color: COLORS.text,
    marginVertical: 4,
  },
  tip: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  empty: {
    color: COLORS.grey,
    textAlign: 'center',
    marginTop: 10,
  },
  reminderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginTop: 6,
  },
  flex: {
    flex: 1,
  },
  reminderTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
  },
  small: {
    fontSize: 13,
    color: COLORS.grey,
  },
});
