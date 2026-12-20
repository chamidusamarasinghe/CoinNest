// Categories for expenses and income.
// Each one has a name, a color and an icon.
// Icon names are from MaterialCommunityIcons (see https://icons.expo.fyi).

const OTHER = { name: 'Other', color: '#64748B', icon: 'dots-horizontal' };

export const EXPENSE_CATEGORIES = [
  { name: 'Food', color: '#1D4ED8', icon: 'silverware-fork-knife' },
  { name: 'Transport', color: '#00857A', icon: 'bus' },
  { name: 'Education', color: '#7C5CFA', icon: 'book-open-outline' },
  { name: 'Shopping', color: '#DB2777', icon: 'shopping-outline' },
  { name: 'Bills', color: '#C2570C', icon: 'file-document-outline' },
  OTHER,
];

export const INCOME_CATEGORIES = [
  { name: 'Salary', color: '#006C49', icon: 'briefcase-outline' },
  { name: 'Allowance', color: '#0284C7', icon: 'bank-outline' },
  { name: 'Freelance', color: '#00857A', icon: 'cash-multiple' },
  OTHER,
];

// Find a category (with its color and icon) by name
export function getCategory(name) {
  const all = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];
  return all.find((item) => item.name === name) || OTHER;
}
