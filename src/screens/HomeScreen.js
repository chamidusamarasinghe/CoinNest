// SCREEN 1 - Home
// Feature 1: Income and Expense Management
// Shows the balance, total income, total expenses and all transactions.
// The list can be searched and filtered. Each transaction can be edited or deleted.

import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet } from 'react-native';
import { useData } from '../context/DataContext';
import { formatLKR, getTotals } from '../utils/helpers';
import { confirmDelete } from '../utils/messages';
import COLORS from '../constants/colors';
import Header from '../components/Header';
import Card from '../components/Card';
import AppButton from '../components/AppButton';
import ChipRow from '../components/ChipRow';
import Icon from '../components/Icon';
import TransactionItem from '../components/TransactionItem';

export default function HomeScreen({ navigation }) {
  const { transactions, deleteTransaction } = useData();
  const totals = getTotals(transactions);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All'); // All, Income or Expense

  // Newest transactions first
  const sortedList = [...transactions].sort((a, b) => (a.date < b.date ? 1 : -1));

  // Keep only the transactions that match the filter and the search text
  const visibleList = sortedList.filter((item) => {
    const matchesFilter = filter === 'All' || item.type === filter.toLowerCase();
    const text = `${item.category} ${item.note} ${item.amount}`.toLowerCase();
    return matchesFilter && text.includes(search.trim().toLowerCase());
  });

  // Ask before deleting
  function handleDelete(item) {
    const text = `Delete ${item.category} - ${formatLKR(item.amount)}?`;
    confirmDelete(text, () => deleteTransaction(item.id));
  }

  return (
    <ScrollView style={styles.screen} keyboardShouldPersistTaps="handled">
      <Header
        title="Coin Nest"
        subtitle="Smart Expense Tracker"
        logo={require('../../assets/logo.jpeg')}
      />

      <View style={styles.content}>
        {/* Balance */}
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Current Balance</Text>
          <Text style={styles.balance}>{formatLKR(totals.balance)}</Text>
        </View>

        {/* Total income and total expenses */}
        <View style={styles.row}>
          <Card style={styles.half}>
            <Text style={styles.small}>Total Income</Text>
            <Text style={[styles.amount, { color: COLORS.income }]}>{formatLKR(totals.income)}</Text>
          </Card>
          <Card style={styles.half}>
            <Text style={styles.small}>Total Expenses</Text>
            <Text style={[styles.amount, { color: COLORS.expense }]}>{formatLKR(totals.expense)}</Text>
          </Card>
        </View>

        <AppButton title="Add Transaction" icon="plus" onPress={() => navigation.navigate('AddTransaction')} />

        {/* Search and filter */}
        <Text style={styles.heading}>Transactions</Text>
        <View style={styles.searchBox}>
          <Icon name="magnify" color={COLORS.grey} />
          <TextInput
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholder="Search note, category or amount"
            placeholderTextColor={COLORS.grey}
          />
        </View>
        <ChipRow options={['All', 'Income', 'Expense']} selected={filter} onSelect={setFilter} />

        {/* List of transactions */}
        {transactions.length === 0 ? (
          <Text style={styles.empty}>No transactions yet. Tap Add Transaction.</Text>
        ) : null}
        {transactions.length > 0 && visibleList.length === 0 ? (
          <Text style={styles.empty}>No transactions match your search.</Text>
        ) : null}
        {visibleList.map((item) => (
          <TransactionItem
            key={item.id}
            item={item}
            onEdit={() => navigation.navigate('AddTransaction', { transaction: item })}
            onDelete={() => handleDelete(item)}
          />
        ))}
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
  balanceCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: 20,
    marginBottom: 14,
  },
  balanceLabel: {
    color: COLORS.lightBlue,
    fontSize: 14,
  },
  balance: {
    color: COLORS.white,
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  half: {
    width: '48%',
  },
  small: {
    fontSize: 13,
    color: COLORS.grey,
  },
  amount: {
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 4,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 20,
    marginBottom: 10,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    padding: 12,
    fontSize: 15,
    color: COLORS.text,
  },
  empty: {
    color: COLORS.grey,
    textAlign: 'center',
    padding: 10,
  },
});
