// SCREEN 2 - Add / Edit Transaction
// Feature 1: Income and Expense Management
// The user picks Income or Expense, then enters amount, category, date and a note.
// The form is checked (validated) before saving.
// If a transaction is sent to this screen, we edit it instead of adding a new one.

import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet } from 'react-native';
import { useData } from '../context/DataContext';
import {
  getToday,
  getThisMonth,
  getMonthTransactions,
  getTotals,
  getBudgetAlert,
} from '../utils/helpers';
import { showMessage } from '../utils/messages';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../constants/categories';
import COLORS from '../constants/colors';
import Header from '../components/Header';
import Card from '../components/Card';
import ToggleTabs from '../components/ToggleTabs';
import ChipRow from '../components/ChipRow';
import InputField from '../components/InputField';
import DateField from '../components/DateField';
import AppButton from '../components/AppButton';

// The two sides of the switch at the top
const TYPES = [
  { value: 'expense', title: 'Expense', icon: 'arrow-up', color: COLORS.expense },
  { value: 'income', title: 'Income', icon: 'arrow-down', color: COLORS.income },
];

// Buttons that add money to the amount
const QUICK_AMOUNTS = ['+250', '+500', '+1000', '+2500'];

export default function AddTransactionScreen({ navigation, route }) {
  const { transactions, budget, addTransaction, updateTransaction } = useData();

  // The transaction to edit (undefined when adding a new one)
  const editItem = route.params?.transaction;

  // Form values
  const [type, setType] = useState(editItem ? editItem.type : 'expense');
  const [amount, setAmount] = useState(editItem ? String(editItem.amount) : '');
  const [category, setCategory] = useState(editItem ? editItem.category : '');
  const [date, setDate] = useState(editItem ? editItem.date : getToday());
  const [note, setNote] = useState(editItem ? editItem.note : '');
  const [errors, setErrors] = useState({});

  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  // Example: the amount is 250 and the user taps "+500" -> 750
  function addQuickAmount(text) {
    setAmount(String((Number(amount) || 0) + Number(text)));
  }

  // Check the form. Returns true when there are no errors.
  function validate() {
    const newErrors = {};
    if (amount === '' || isNaN(amount) || Number(amount) <= 0) {
      newErrors.amount = 'Please enter an amount more than 0.';
    }
    if (category === '') {
      newErrors.category = 'Please select a category.';
    }
    if (date === '') {
      newErrors.date = 'Please select a date.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  // Budget alert message for this month, or null if there is nothing to warn about
  function findBudgetAlert(item) {
    const otherItems = transactions.filter((t) => t.id !== editItem?.id);
    const month = getThisMonth();
    const oldSpent = getTotals(getMonthTransactions(transactions, month)).expense;
    const newSpent = getTotals(getMonthTransactions([...otherItems, item], month)).expense;
    return getBudgetAlert(oldSpent, newSpent, budget);
  }

  function handleSave() {
    if (!validate()) return;

    const item = { type, amount: Number(amount), category, date, note: note.trim() };

    const budgetAlert = findBudgetAlert(item);

    if (editItem) updateTransaction(editItem.id, item);
    else addTransaction(item);

    navigation.goBack();

    // Show the budget alert if a level was passed, or a normal success message
    if (budgetAlert) showMessage('⚠️ Budget Alert', budgetAlert);
    else showMessage('Success', 'Transaction saved.');
  }

  return (
    <ScrollView style={styles.screen} keyboardShouldPersistTaps="handled">
      <Header
        title={editItem ? 'Edit Transaction' : 'Add Transaction'}
        subtitle="Record an income or expense"
        onBack={() => navigation.goBack()}
      />

      <View style={styles.content}>
        {/* Expense / Income switch */}
        <ToggleTabs
          options={TYPES}
          selected={type}
          onSelect={(value) => {
            setType(value);
            setCategory(''); // categories are different for income and expense
          }}
        />

        {/* Big amount with quick buttons */}
        <Card>
          <Text style={styles.label}>Amount (LKR)</Text>
          <View style={styles.amountRow}>
            <Text style={styles.currency}>LKR</Text>
            <TextInput
              style={styles.amountInput}
              value={amount}
              onChangeText={setAmount}
              placeholder="0"
              placeholderTextColor={COLORS.grey}
              keyboardType="numeric"
            />
          </View>
          {errors.amount ? <Text style={styles.error}>{errors.amount}</Text> : null}
          <ChipRow options={QUICK_AMOUNTS} onSelect={addQuickAmount} />
        </Card>

        <Card>
          <Text style={styles.label}>Category</Text>
          <ChipRow options={categories.map((c) => c.name)} selected={category} onSelect={setCategory} />
          {errors.category ? <Text style={styles.error}>{errors.category}</Text> : null}

          <DateField label="Date" value={date} onChange={setDate} error={errors.date} />

          <InputField
            label="Note (optional)"
            value={note}
            onChangeText={setNote}
            placeholder="e.g. Canteen lunch"
          />
        </Card>

        <AppButton title="Save Transaction" icon="content-save-outline" onPress={handleSave} />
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
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: COLORS.border,
    marginBottom: 12,
  },
  currency: {
    fontSize: 20,
    color: COLORS.grey,
    marginRight: 10,
  },
  amountInput: {
    flex: 1,
    minWidth: 0, // lets the box shrink on small screens
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
    paddingVertical: 4,
  },
  error: {
    color: COLORS.expense,
    fontSize: 13,
    marginBottom: 10,
  },
});
