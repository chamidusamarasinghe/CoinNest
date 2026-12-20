# SalliWise - Smart Expense Tracker (Group 9)

A simple money tracker app made with **React Native + Expo (SDK 58)**.
There is no backend. All data is saved on the phone with **AsyncStorage**.

## How to run

```
npm install
npx expo start
```

Scan the QR code with the **Expo Go** app (SDK 58) on your Android phone.
Press `a` for the Android Emulator, or `w` to open it in a browser (localhost).

## The 5 screens

| Screen | Features |
|--------|----------|
| 1. Home | Feature 1: balance, total income, total expenses, list of transactions with search, filter, Edit and Delete |
| 2. Add Transaction | Feature 1: add or edit an income or expense |
| 3. Budget | Feature 2: budget alerts, Feature 5: daily spending limit |
| 4. Goals | Feature 3: savings goals |
| 5. Reports | Feature 4: spending analysis, Feature 6: reminders, Feature 7: PDF report |

## How to use each feature

**1. Income & Expense Management**
On Home, tap **Add Transaction**. Choose **Expense** or **Income**, type the amount
(or tap the quick buttons, for example **+500**),
tap a category, pick the date from the calendar and add a note if you want. Tap **Save Transaction**.
The balance and totals on Home update by themselves.
Tap **Edit** on a transaction to change it, or **Delete** to remove it.
Use the search box, or **All / Income / Expense**, to find a transaction.

**2. Smart Budget Alerts**
Open **Budget**, type your monthly budget (for example 35000) and tap **Save Budget**.
The progress bar shows how much you used. A popup alert shows when an expense passes 50%, 80% or 100% of the budget.
Each alert shows one time, when that level is passed.

**3. Savings Goal Tracker**
Open **Goals**. Type a goal name, target amount and target date, then tap **Create Goal**.
To save money, type an amount in the goal's box and tap **Add Savings**.
The bar shows saved and remaining money. When you reach the target it shows **Completed!**

**4. Smart Spending Analysis**
Open **Reports**. The two cards at the top show this month's total spent and net savings.
"Spending by Category" shows how much you spent on each category this month.
"Smart Insights" shows your highest spending category, a comparison with last month and a tip.

**5. Daily Spending Limit**
Open **Budget** (after setting a budget). It shows how much you can spend per day
(money left ÷ days left in the month) and gives a warning if you spent more today.

**6. Recurring Expense Reminders**
Open **Reports**, scroll to **Payment Reminders**. Type a name and amount, pick the date and time,
then tap **Add Reminder**. Each reminder fires one time.
- Phone, app open: you get a phone notification on time.
- Phone, app closed: Android sends the notification, but it can be some minutes late.
- Browser: you get a browser notification if you allow it. Keep the page open.

For a quick demo, pick today's date and a time 1 or 2 minutes from now.

**7. Monthly PDF Report**
Open **Reports** and tap **Export PDF** at the top. A PDF with income, expenses, balance,
category bars and all transactions is created.
- Android phone: the folder picker opens. Tap **Use this folder**, then **Allow**. The PDF is saved there.
- iPhone: the share menu opens. Select **Save to Files**.
- Browser: the PDF goes to the Downloads folder.

## Folder structure

```
App.js                        -> navigation (Stack + Bottom Tabs)
src/
  screens/                    -> the 5 screens
  components/                 -> reusable parts: Card, AppButton, SmallButton, InputField,
                                 ProgressBar, ToggleTabs, ChipRow, AlertBox, Icon,
                                 TransactionItem, Header,
                                 DateField (phone), DateField.web (browser)
  context/DataContext.js      -> all data (useState + useEffect + AsyncStorage)
  utils/helpers.js            -> money format, dates and all calculations
  utils/messages.js           -> popup messages for phone and browser
  utils/notifications.js      -> reminders (expo-notifications)
  utils/pdfReport.js          -> makes the monthly report
  utils/savePdf.js            -> saves the PDF on the phone
  utils/savePdf.web.js        -> downloads the PDF in the browser
  constants/                  -> colors and categories (with icons)
```

## Where each PDF requirement is shown

| Requirement | Where |
|-------------|-------|
| useState and useEffect | `DataContext.js`, every screen's form |
| Reusable components | `src/components/` |
| React Navigation (Stack + Tab) | `App.js` |
| Form handling and validation | `validate()` in AddTransactionScreen, forms in Budget, Goals, Reports |
| Conditional rendering | Error messages, "No transactions yet", alert boxes, budget cards, "Completed!" |
| StyleSheet | Bottom of every file |
| AsyncStorage | `DataContext.js` |
| Error handling and messages | `try / catch`, popup messages in `messages.js` |
