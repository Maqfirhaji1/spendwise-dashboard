/*
 * SpendWise — JavaScript Foundation
 * Collects a monthly budget and expenses, calculates the remaining balance,
 * and prints a clearly labelled financial summary in the browser console.
 */

const currency = "KSh";
const defaultBudget = 100000;
const defaultExpenses = 76350;
let monthlyBudget = defaultBudget;
let totalExpenses = defaultExpenses;

function askForAmount(message, fallbackValue) {
  const response = window.prompt(message, String(fallbackValue));

  if (response === null || response.trim() === "") {
    return fallbackValue;
  }

  const amount = Number(response.replace(/,/g, "").trim());

  if (!Number.isFinite(amount) || amount < 0) {
    window.alert("Enter a valid number equal to or greater than zero. The sample value will be used.");
    return fallbackValue;
  }

  return amount;
}

function calculateRemainingBalance(budget, expenses) {
  return budget - expenses;
}

function calculateSpendingPercentage(budget, expenses) {
  if (budget === 0) return expenses === 0 ? 0 : 100;
  return (expenses / budget) * 100;
}

function formatCurrency(amount) {
  return currency + " " + amount.toLocaleString("en-KE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function displayBudgetReport(budget, expenses) {
  const remainingBalance = calculateRemainingBalance(budget, expenses);
  const spendingPercentage = calculateSpendingPercentage(budget, expenses);

  console.clear();
  console.log("========== SPENDWISE MONTHLY BUDGET REPORT ==========");
  console.log("Monthly budget:       " + formatCurrency(budget));
  console.log("Total expenses:       " + formatCurrency(expenses));
  console.log("Remaining balance:    " + formatCurrency(remainingBalance));
  console.log("Budget used:          " + spendingPercentage.toFixed(2) + "%");

  if (remainingBalance > 0) {
    console.log("Status:               You are within your budget.");
  } else if (remainingBalance === 0) {
    console.log("Status:               You have used your entire budget.");
  } else {
    console.log("Status:               Over budget by " + formatCurrency(Math.abs(remainingBalance)));
  }

  console.log("=====================================================");
}

function startSpendWise() {
  console.log("SpendWise JavaScript foundation loaded successfully.");
  monthlyBudget = askForAmount("Enter your monthly budget in KSh:", defaultBudget);
  totalExpenses = askForAmount("Enter your total expenses in KSh:", defaultExpenses);
  displayBudgetReport(monthlyBudget, totalExpenses);
}

startSpendWise();
