// SCREEN 3 - Budget
// Feature 2: Smart Budget Alerts
// Feature 5: Daily Spending Limit
// The user sets a monthly budget. The app shows how much is used,
// gives alerts at 50%, 80% and 100%, and shows a daily spending limit.

import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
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
import Header from '../components/Header';
import Card from '../components/Card';
import InputField from '../components/InputField';
import AppButton from '../components/AppButton';
import ProgressBar from '../components/ProgressBar';
import AlertBox from '../components/AlertBox';

export default function BudgetScreen() {
  const { transactions, budget, setBudget } = useData();
  const [budgetText, setBudgetText] = useState('');
  const [error, setError] = useState('');

  // Spending this month and today
  const spent = getTotals(getMonthTransactions(transactions, getThisMonth())).expense;
  const spentToday = getTotals(transactions.filter((t) => t.date === getToday())).expense;

  const percent = getPercent(spent, budget);
  const dailyLimit = getDailyLimit(budget, spent - spentToday);

  // Bar color changes with the percentage
  let barColor = COLORS.teal;
  if (percent >= 100) barColor = COLORS.expense;
  else if (percent >= 80) barColor = COLORS.warning;
  else if (percent >= 50) barColor = COLORS.sky;

  function saveBudget() {
    if (budgetText === '' || isNaN(budgetText) || Number(budgetText) <= 0) {
      setError('Please enter a budget more than 0.');
      return;
    }
    const newBudget = Number(budgetText);
    setBudget(newBudget);
    setBudgetText('');
    setError('');

    // The user may already have spent 50% or more of the new budget
    const budgetAlert = getBudgetAlert(0, spent, newBudget);
    if (budgetAlert) showMessage('⚠️ Budget Alert', budgetAlert);
    else showMessage('Success', 'Monthly budget saved.');
  }

  return (
    <ScrollView style={styles.screen}>
      <Header title="Budget" subtitle="Control your monthly spending" />

      <View style={styles.content}>
        {/* Form to set the budget */}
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

        {/* Show the budget only after it is set */}
        {budget > 0 ? (
          <>
            <Card title="This Month">
              <Text style={styles.text}>Budget: {formatLKR(budget)}</Text>
              <Text style={styles.text}>Spent: {formatLKR(spent)}</Text>
              <Text style={styles.text}>Remaining: {formatLKR(budget - spent)}</Text>
              <ProgressBar percent={percent} color={barColor} />
              <AlertBox
                warning={percent >= 50}
                title={`${percent}% of budget used`}
                text={getBudgetMessage(percent)}
              />
            </Card>

            <Card title="Daily Spending Limit">
              <Text style={styles.big}>{formatLKR(dailyLimit)} per day</Text>
              <Text style={styles.text}>Spent today: {formatLKR(spentToday)}</Text>
              {spentToday > dailyLimit ? (
                <AlertBox warning title="Over your daily limit" text="You spent more than your daily limit today." />
              ) : (
                <AlertBox title="Daily limit on track" text="Good! You are within your daily limit." />
              )}
            </Card>
          </>
        ) : (
          <Text style={styles.empty}>Set a budget to see alerts and your daily limit.</Text>
        )}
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
