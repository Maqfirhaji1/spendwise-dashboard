/*
 * SpendWise — Interactive Budget Manager (Week 6)
 * Demonstrates conditionals, arrays, loops, DOM manipulation, and events.
 */

const currency = "KSh";
let monthlyBudget = 100000;

// Multiple expense records are kept in an array of objects.
let expenses = [
  { id: 1, title: "Naivas Supermarket", amount: 2450, category: "Food & groceries", date: "2026-12-17" },
  { id: 2, title: "Ride payment", amount: 850, category: "Transport", date: "2026-12-16" },
  { id: 3, title: "Electricity token", amount: 1200, category: "Utilities", date: "2026-12-15" }
];

let nextExpenseId = 4;

const expenseForm = document.querySelector("#expense-form");
const expenseList = document.querySelector("#expense-list");
const expenseCount = document.querySelector("#expense-count");
const emptyState = document.querySelector("#empty-state");
const formMessage = document.querySelector("#form-message");
const budgetForm = document.querySelector("#budget-form");
const budgetInput = document.querySelector("#monthly-budget");
const clearExpensesButton = document.querySelector("#clear-expenses");

function formatCurrency(amount) {
  return currency + " " + amount.toLocaleString("en-KE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

// A loop totals all expense records stored in the array.
function calculateTotalExpenses() {
  let total = 0;
  for (const expense of expenses) {
    total += expense.amount;
  }
  return total;
}

function calculateRemainingBalance() {
  return monthlyBudget - calculateTotalExpenses();
}

function getBudgetStatus(remaining, budget) {
  // Conditionals make a decision based on the user's current budget.
  if (remaining < 0) {
    return {
      label: "Over budget",
      message: "You are over budget by " + formatCurrency(Math.abs(remaining)) + ". Review your spending.",
      className: "over-budget"
    };
  }

  if (remaining === 0) {
    return {
      label: "Budget fully used",
      message: "You have used your entire monthly budget. Avoid extra spending.",
      className: "budget-reached"
    };
  }

  if (calculateTotalExpenses() >= budget * 0.8) {
    return {
      label: "Approaching limit",
      message: "You have used at least 80% of your budget. Spend carefully.",
      className: "approaching-budget"
    };
  }

  return {
    label: "On track",
    message: "You have " + formatCurrency(remaining) + " left in your budget. Keep it up!",
    className: "on-track"
  };
}

function getCategoryIcon(category) {
  const icons = {
    "Food & groceries": "🛒",
    "Transport": "🚕",
    "Rent & housing": "⌂",
    "Entertainment": "♫",
    "Utilities": "ϟ",
    "Other": "•"
  };
  return icons[category] || "•";
}

// Build expense rows with DOM methods and a loop (no user input is inserted as HTML).
function renderExpenseList() {
  expenseList.replaceChildren();

  for (const expense of expenses) {
    const row = document.createElement("div");
    row.className = "expense-item";

    const icon = document.createElement("span");
    icon.className = "expense-item-icon";
    icon.textContent = getCategoryIcon(expense.category);

    const info = document.createElement("div");
    info.className = "expense-item-info";

    const title = document.createElement("strong");
    title.textContent = expense.title;

    const details = document.createElement("small");
    details.textContent = expense.category + " · " + expense.date;

    info.append(title, details);

    const amount = document.createElement("strong");
    amount.className = "expense-item-amount";
    amount.textContent = "− " + formatCurrency(expense.amount);

    const removeButton = document.createElement("button");
    removeButton.className = "delete-expense";
    removeButton.type = "button";
    removeButton.textContent = "×";
    removeButton.setAttribute("aria-label", "Delete " + expense.title);
    removeButton.dataset.expenseId = String(expense.id);

    row.append(icon, info, amount, removeButton);
    expenseList.append(row);
  }

  expenseCount.textContent = expenses.length + (expenses.length === 1 ? " record" : " records");
  emptyState.hidden = expenses.length !== 0;
  clearExpensesButton.disabled = expenses.length === 0;
}

// Update existing dashboard figures and the budget progress display.
function updateDashboard() {
  const total = calculateTotalExpenses();
  const remaining = monthlyBudget - total;
  const percentage = monthlyBudget > 0 ? (total / monthlyBudget) * 100 : 0;
  const status = getBudgetStatus(remaining, monthlyBudget);

  const expenseSummary = document.querySelector(".summary-card:nth-child(3) .summary-value");
  if (expenseSummary) expenseSummary.textContent = formatCurrency(total);

  const budgetPanel = document.querySelector(".budget-panel");
  if (budgetPanel) {
    const totalLabel = budgetPanel.querySelector(".budget-total strong");
    const budgetLabel = budgetPanel.querySelector(".budget-total span");
    const progress = budgetPanel.querySelector(".large-progress span");
    const legend = budgetPanel.querySelector(".budget-legend");
    const note = budgetPanel.querySelector(".budget-note");
    const badge = budgetPanel.querySelector(".budget-badge");

    totalLabel.textContent = formatCurrency(total);
    budgetLabel.textContent = "of " + formatCurrency(monthlyBudget) + " budget";
    progress.style.width = Math.min(percentage, 100) + "%";
    legend.innerHTML = "<span><i class=\"legend-spent\"></i>Spent <strong>" + percentage.toFixed(1) + "%</strong></span><span><i class=\"legend-left\"></i>Remaining <strong>" + Math.max(0, 100 - percentage).toFixed(1) + "%</strong></span>";
    note.textContent = status.message;
    badge.textContent = status.label;
    badge.className = "budget-badge " + status.className;
  }

  renderExpenseList();
}

// Event: submit a new expense record.
expenseForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const formData = new FormData(expenseForm);
  const title = String(formData.get("title")).trim();
  const amount = Number(formData.get("amount"));
  const category = String(formData.get("category"));
  const date = String(formData.get("date"));

  if (!title || !Number.isFinite(amount) || amount <= 0 || !date) {
    formMessage.textContent = "Please enter a name, valid amount, and date.";
    formMessage.className = "form-message error";
    return;
  }

  expenses.push({
    id: nextExpenseId++,
    title: title,
    amount: amount,
    category: category,
    date: date
  });

  expenseForm.reset();
  document.querySelector("#expense-date").value = new Date().toISOString().slice(0, 10);
  formMessage.textContent = "Expense added. Your dashboard has been updated.";
  formMessage.className = "form-message";
  updateDashboard();
});

// Event delegation handles clicks on any dynamically-created delete button.
expenseList.addEventListener("click", function (event) {
  const deleteButton = event.target.closest(".delete-expense");
  if (!deleteButton) return;

  const expenseId = Number(deleteButton.dataset.expenseId);
  expenses = expenses.filter(function (expense) {
    return expense.id !== expenseId;
  });

  updateDashboard();
  formMessage.textContent = "Expense removed and totals recalculated.";
  formMessage.className = "form-message";
});

// Event: update the monthly budget and evaluate the new situation.
budgetForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const newBudget = Number(budgetInput.value);

  if (!Number.isFinite(newBudget) || newBudget <= 0) {
    budgetInput.setCustomValidity("Enter a budget greater than zero.");
    budgetInput.reportValidity();
    return;
  }

  budgetInput.setCustomValidity("");
  monthlyBudget = newBudget;
  updateDashboard();
  formMessage.textContent = "Monthly budget updated successfully.";
  formMessage.className = "form-message";
});

// Event: remove all records after asking for confirmation.
clearExpensesButton.addEventListener("click", function () {
  if (expenses.length === 0) return;
  const confirmed = window.confirm("Are you sure you want to clear all expense records?");
  if (!confirmed) return;

  expenses = [];
  updateDashboard();
  formMessage.textContent = "All expense records have been cleared.";
  formMessage.className = "form-message";
});

// Initialize date and render the initial array data.
document.querySelector("#expense-date").value = new Date().toISOString().slice(0, 10);
updateDashboard();
