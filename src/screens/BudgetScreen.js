// SCREEN 3 - Budget
// Feature 2: Smart Budget Alerts
// Feature 5: Daily Spending Limit
// The user sets a monthly budget. The app shows how much is used,
// gives alerts at 50%, 80% and 100%, and shows a daily spending limit.

import React, { useState } from 'react';
import { Text, StyleSheet } from 'react-native';
import { useData } from '../context/DataContext';
import {
  formatLKR,
  getToday,
  getThisMonth,
  getMonthTransactions,
  getTotals,
  getPercent,
  getBudgetMessage,
  getBudgetAlert,
  getDailyLimit,
} from '../utils/helpers';
import { showMessage } from '../utils/messages';
import COLORS from '../constants/colors';
import Screen from '../components/Screen';
import Card from '../components/Card';
import InputField from '../components/InputField';
import AppButton from '../components/AppButton';
import ProgressBar from '../components/ProgressBar';
import AlertBox from '../components/AlertBox';

export default function BudgetScreen() {
  const { transactions, budget, setBudget } = useData();
  const [budgetText, setBudgetText] = useState('');
  const [error, setError] = useState('');

  const spent = getTotals(getMonthTransactions(transactions, getThisMonth())).expense;
  const spentToday = getTotals(transactions.filter((t) => t.date === getToday())).expense;
  const percent = getPercent(spent, budget);
  const dailyLimit = getDailyLimit(budget, spent - spentToday);

  const barColor =
    percent >= 100 ? COLORS.expense : percent >= 80 ? COLORS.warning : percent >= 50 ? COLORS.sky : COLORS.teal;

  function saveBudget() {
    if (!budgetText || isNaN(budgetText) || Number(budgetText) <= 0) {
      setError('Please enter a budget more than 0.');
      return;
    }
    const newBudget = Number(budgetText);
    setBudget(newBudget);
    setBudgetText('');
    setError('');

    const budgetAlert = getBudgetAlert(0, spent, newBudget);
    showMessage(budgetAlert ? '⚠️ Budget Alert' : 'Success', budgetAlert || 'Monthly budget saved.');
  }

  return (
    <Screen title="Budget" subtitle="Control your monthly spending">
      <Card title="Set Monthly Budget">
        <InputField
          label="Budget (LKR)"
          value={budgetText}
          onChangeText={setBudgetText}
          placeholder="e.g. 35000"
          keyboardType="numeric"
          error={error}
        />
        <AppButton title="Save Budget" icon="content-save-outline" onPress={saveBudget} />
      </Card>

      {budget > 0 ? (
        <>
          <Card title="This Month">
            <Text style={styles.text}>Budget: {formatLKR(budget)}</Text>
            <Text style={styles.text}>Spent: {formatLKR(spent)}</Text>
            <Text style={styles.text}>Remaining: {formatLKR(budget - spent)}</Text>
            <ProgressBar percent={percent} color={barColor} />
            <AlertBox warning={percent >= 50} title={`${percent}% of budget used`} text={getBudgetMessage(percent)} />
          </Card>

          <Card title="Daily Spending Limit">
            <Text style={styles.big}>{formatLKR(dailyLimit)} per day</Text>
            <Text style={styles.text}>Spent today: {formatLKR(spentToday)}</Text>
            <AlertBox
              warning={spentToday > dailyLimit}
              title={spentToday > dailyLimit ? 'Over your daily limit' : 'Daily limit on track'}
              text={
                spentToday > dailyLimit
                  ? 'You spent more than your daily limit today.'
                  : 'Good! You are within your daily limit.'
              }
            />
          </Card>
        </>
      ) : (
        <Text style={styles.empty}>Set a budget to see alerts and your daily limit.</Text>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 15,
    color: COLORS.text,
    marginBottom: 4,
  },
  big: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 6,
  },
  empty: {
    color: COLORS.grey,
    textAlign: 'center',
    marginTop: 10,
  },
});
