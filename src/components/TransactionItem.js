// TransactionItem: one transaction card in the list, with Edit and Delete.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import COLORS from '../constants/colors';
import { getCategory } from '../constants/categories';
import { formatLKR } from '../utils/helpers';
import Card from './Card';
import Icon from './Icon';
import SmallButton from './SmallButton';

export default function TransactionItem({ item, onEdit, onDelete }) {
  const isIncome = item.type === 'income';
  const category = getCategory(item.category);

  return (
    <Card>
      <View style={styles.row}>
        {/* '22' at the end makes the same color very light */}
        <View style={[styles.circle, { backgroundColor: category.color + '22' }]}>
          <Icon name={category.icon} size={22} color={category.color} />
        </View>
        <View style={styles.middle}>
          <Text style={styles.title}>{item.category}</Text>
          <Text style={styles.small}>{item.date}</Text>
        </View>
        <Text style={[styles.amount, { color: isIncome ? COLORS.income : COLORS.expense }]}>
          {isIncome ? '+' : '-'}
          {formatLKR(item.amount)}
        </Text>
      </View>

      {item.note ? <Text style={styles.note}>{item.note}</Text> : null}

      <View style={styles.buttons}>
        <SmallButton title="Edit" icon="pencil-outline" onPress={onEdit} />
        <SmallButton title="Delete" icon="trash-can-outline" onPress={onDelete} danger />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  middle: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  small: {
    fontSize: 13,
    color: COLORS.grey,
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  note: {
    fontSize: 14,
    color: COLORS.grey,
    marginTop: 10,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginTop: 12,
    paddingTop: 10,
  },
});
