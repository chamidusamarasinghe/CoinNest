// Small helper functions used by many screens.

// ---------- Money and dates ----------

// 12500 -> "LKR 12,500"
export function formatLKR(amount) {
  return 'LKR ' + Math.round(amount).toLocaleString('en-US');
}

// Date -> "2026-12-17"
export function toDateText(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

// Date -> "09:30"
export function toTimeText(date) {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

// Today's date as text
export function getToday() {
  return toDateText(new Date());
}

// The exact date and time of a reminder (9:00 AM if it has no time)
export function getReminderTime(reminder) {
  return new Date(`${reminder.dueDate}T${reminder.dueTime || '09:00'}:00`);
}

// This month as text, e.g. "2026-12"
export function getThisMonth() {
  return getToday().slice(0, 7);
}

// Last month as text, e.g. "2026-11"
export function getLastMonth() {
  const now = new Date();
  const last = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  return `${last.getFullYear()}-${String(last.getMonth() + 1).padStart(2, '0')}`;
}

// Make a simple unique id
export function makeId() {
  return Date.now().toString() + Math.random().toString().slice(2, 6);
}

// ---------- Calculations ----------

// Add up income and expenses of a list of transactions
export function getTotals(transactions) {
  let income = 0;
  let expense = 0;
  transactions.forEach((item) => {
    if (item.type === 'income') income += item.amount;
    else expense += item.amount;
  });
  return { income, expense, balance: income - expense };
}

// Keep only the transactions of one month ("2026-12")
export function getMonthTransactions(transactions, month) {
  return transactions.filter((item) => item.date.startsWith(month));
}

// Total spent in each category. Example: { Food: 4000, Bills: 14900 }
export function getCategoryTotals(transactions) {
  const totals = {};
  transactions.forEach((item) => {
    if (item.type === 'expense') {
      totals[item.category] = (totals[item.category] || 0) + item.amount;
    }
  });
  return totals;
}

// Percentage, e.g. 8000 of 10000 -> 80
export function getPercent(value, total) {
  if (total <= 0) return 0;
  return Math.round((value / total) * 100);
}

// Budget alert message using the 50%, 80% and 100% rules
export function getBudgetMessage(percent) {
  if (percent >= 100) return 'Budget finished! Stop extra spending.';
  if (percent >= 80) return 'Careful! You passed 80% of your budget.';
  if (percent >= 50) return 'You passed 50% of your budget.';
  return 'Good. You are within your budget.';
}

// Check if new spending passed 50%, 80% or 100% of the budget.
// Returns the alert message, or null if no new level was passed.
export function getBudgetAlert(oldSpent, newSpent, budget) {
  if (budget <= 0) return null; // no budget is set
  const oldPercent = (oldSpent / budget) * 100;
  const newPercent = (newSpent / budget) * 100;

  for (const level of [100, 80, 50]) {
    if (oldPercent < level && newPercent >= level) return getBudgetMessage(level);
  }
  return null;
}

// Daily limit = money left in the budget / days left in the month
export function getDailyLimit(budget, spentThisMonth) {
  const now = new Date();
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const daysLeft = lastDay - now.getDate() + 1; // today is counted
  const moneyLeft = budget - spentThisMonth;
  if (moneyLeft <= 0) return 0;
  return Math.floor(moneyLeft / daysLeft);
}

// ---------- Smart spending tips (simple rules, no AI) ----------

export function getInsights(transactions) {
  const tips = [];
  const thisMonth = getMonthTransactions(transactions, getThisMonth());
  const lastMonth = getMonthTransactions(transactions, getLastMonth());
  const thisTotal = getTotals(thisMonth).expense;
  const lastTotal = getTotals(lastMonth).expense;

  if (thisTotal === 0) {
    tips.push('Add some expenses to see your spending tips.');
    return tips;
  }

  // 1. Highest spending category
  const categoryTotals = getCategoryTotals(thisMonth);
  let topCategory = '';
  let topAmount = 0;
  for (const category in categoryTotals) {
    if (categoryTotals[category] > topAmount) {
      topCategory = category;
      topAmount = categoryTotals[category];
    }
  }
  tips.push(`You spend the most on ${topCategory} (${formatLKR(topAmount)}).`);

  // 2. Compare with last month
  if (lastTotal > 0) {
    if (thisTotal > lastTotal) {
      tips.push(`You spent ${formatLKR(thisTotal - lastTotal)} more than last month.`);
    } else {
      tips.push(`Well done! You spent ${formatLKR(lastTotal - thisTotal)} less than last month.`);
    }
  }

  // 3. A suggestion to save money
  if (topCategory === 'Food') tips.push('Tip: Cook at home or bring lunch to save on food.');
  else if (topCategory === 'Transport') tips.push('Tip: Use a bus pass or share rides.');
  else if (topCategory === 'Shopping') tips.push('Tip: Wait one day before buying things you want.');
  else tips.push('Tip: Write down every small spend. They add up quickly.');

  return tips;
}
