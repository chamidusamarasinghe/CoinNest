// Make the monthly report as HTML, then save it as a PDF file.

import COLORS from '../constants/colors';
import {
  formatLKR,
  getThisMonth,
  getMonthTransactions,
  getTotals,
  getCategoryTotals,
  getPercent,
} from './helpers';
import { savePdf } from './savePdf';

// Returns true when the PDF is saved, or false if the user cancels
export async function createMonthlyReport(transactions) {
  const month = getThisMonth();
  const list = getMonthTransactions(transactions, month);
  const totals = getTotals(list);
  const categoryTotals = getCategoryTotals(list);

  // One row with a simple bar for each category (this is the chart in the PDF)
  let categoryRows = '';
  for (const category in categoryTotals) {
    const percent = getPercent(categoryTotals[category], totals.expense);
    categoryRows += `
      <tr>
        <td>${category}</td>
        <td width="50%"><div style="background:${COLORS.primary}; height:12px; width:${percent}%"></div></td>
        <td>${formatLKR(categoryTotals[category])} (${percent}%)</td>
      </tr>`;
  }

  // One row for each transaction
  let transactionRows = '';
  list.forEach((item) => {
    const sign = item.type === 'income' ? '+' : '-';
    transactionRows += `
      <tr>
        <td>${item.date}</td>
        <td>${item.category}</td>
        <td>${item.note.replace(/</g, '&lt;')}</td>
        <td>${sign} ${formatLKR(item.amount)}</td>
      </tr>`;
  });

  const html = `
    <div style="font-family: Arial; padding: 10px; color: black;">
      <h1 style="color:${COLORS.primary};">SalliWise</h1>
      <h3>Monthly Report: ${month}</h3>
      <p>Total Income: <b style="color:green;">${formatLKR(totals.income)}</b></p>
      <p>Total Expenses: <b style="color:red;">${formatLKR(totals.expense)}</b></p>
      <p>Remaining Balance: <b>${formatLKR(totals.balance)}</b></p>

      <h3>Spending by Category</h3>
      <table width="100%">${categoryRows}</table>

      <h3>Transactions</h3>
      <table width="100%" border="1" cellpadding="6" style="border-collapse: collapse;">
        <tr><th>Date</th><th>Category</th><th>Note</th><th>Amount</th></tr>
        ${transactionRows}
      </table>
    </div>`;

  return savePdf(html, `SalliWise-Report-${month}.pdf`);
}
