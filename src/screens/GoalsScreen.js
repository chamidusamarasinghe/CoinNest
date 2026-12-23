// SCREEN 4 - Savings Goals
// Feature 3: Savings Goal Tracker
// The user creates a goal, adds money to it, and sees the progress.

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useData } from '../context/DataContext';
import { formatLKR, getPercent } from '../utils/helpers';
import { showMessage } from '../utils/messages';
import COLORS from '../constants/colors';
import Screen from '../components/Screen';
import Card from '../components/Card';
import InputField from '../components/InputField';
import DateField from '../components/DateField';
import AppButton from '../components/AppButton';
import ProgressBar from '../components/ProgressBar';
import SmallButton from '../components/SmallButton';

export default function GoalsScreen() {
  const { goals, addGoal, addMoneyToGoal, deleteGoal } = useData();
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [date, setDate] = useState('');
  const [errors, setErrors] = useState({});
  const [savingInputs, setSavingInputs] = useState({});

  function createGoal() {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Please enter a goal name.';
    if (!target || isNaN(target) || Number(target) <= 0) newErrors.target = 'Please enter a target more than 0.';
    if (!date) newErrors.date = 'Please select a date.';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    addGoal({ name: name.trim(), target: Number(target), date });
    setName('');
    setTarget('');
    setDate('');
    showMessage('Success', 'Savings goal created.');
  }

  function addSavings(goal) {
    const amount = Number(savingInputs[goal.id]);
    if (!amount || amount <= 0) {
      showMessage('Error', 'Please enter an amount more than 0.');
      return;
    }
    addMoneyToGoal(goal.id, amount);
    setSavingInputs({ ...savingInputs, [goal.id]: '' });

    const done = goal.saved + amount >= goal.target;
    showMessage(done ? 'Congratulations!' : 'Success', done ? `You completed your goal "${goal.name}".` : 'Savings added.');
  }

  return (
    <Screen title="Savings Goals" subtitle="Save money for your dreams">
      <Card title="Create a Goal">
        <InputField label="Goal Name" value={name} onChangeText={setName} placeholder="e.g. New Laptop" error={errors.name} />
        <InputField label="Target Amount (LKR)" value={target} onChangeText={setTarget} placeholder="e.g. 150000" keyboardType="numeric" error={errors.target} />
        <DateField label="Target Date" value={date} onChange={setDate} error={errors.date} />
        <AppButton title="Create Goal" icon="plus" onPress={createGoal} />
      </Card>

      {goals.length === 0 ? <Text style={styles.empty}>No goals yet.</Text> : null}

      {goals.map((goal) => {
        const percent = getPercent(goal.saved, goal.target);
        const completed = goal.saved >= goal.target;

        return (
          <Card key={goal.id} title={goal.name}>
            <Text style={styles.text}>Target: {formatLKR(goal.target)} by {goal.date}</Text>
            <Text style={styles.text}>Saved: {formatLKR(goal.saved)}</Text>
            <Text style={styles.text}>Remaining: {formatLKR(Math.max(goal.target - goal.saved, 0))}</Text>
            <ProgressBar percent={percent} color={completed ? COLORS.income : COLORS.teal} />
            <Text style={styles.percent}>{percent}%</Text>

            {completed ? (
              <Text style={styles.completed}>✅ Completed!</Text>
            ) : (
              <View style={styles.addRow}>
                <TextInput
                  style={styles.input}
                  value={savingInputs[goal.id] || ''}
                  onChangeText={(text) => setSavingInputs({ ...savingInputs, [goal.id]: text })}
                  placeholder="Amount"
                  keyboardType="numeric"
                />
                <TouchableOpacity style={styles.addButton} onPress={() => addSavings(goal)}>
                  <Text style={styles.addText}>Add Savings</Text>
                </TouchableOpacity>
              </View>
            )}

            <View style={styles.deleteRow}>
              <SmallButton title="Delete" icon="trash-can-outline" onPress={() => deleteGoal(goal.id)} danger />
            </View>
          </Card>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 15,
    color: COLORS.text,
    marginBottom: 3,
  },
  percent: {
    fontWeight: 'bold',
    color: COLORS.teal,
  },
  completed: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.income,
    marginTop: 6,
  },
  addRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  input: {
    flex: 1,
    backgroundColor: COLORS.field,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 10,
    marginRight: 8,
  },
  addButton: {
    backgroundColor: COLORS.teal,
    borderRadius: 10,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  addText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  deleteRow: {
    alignItems: 'flex-end',
    marginTop: 10,
  },
  empty: {
    color: COLORS.grey,
    textAlign: 'center',
  },
});
