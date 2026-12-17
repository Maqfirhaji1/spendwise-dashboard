# SpendWise — Interactive Budget Dashboard

SpendWise is a responsive personal budgeting dashboard built with HTML, CSS, and JavaScript. The Week 6 update turns the static dashboard into an interactive expense tracker: users can add and delete expenses, clear records, change their monthly budget, and see the dashboard recalculate immediately.

## Project files

| File | Purpose |
|---|---|
| `index.html` | Dashboard layout, expense form, expense list, and budget controls. |
| `style.css` | Responsive layout, dashboard styling, and interactive form/list components. |
| `script.js` | Expense array, conditional budget decisions, loops, DOM updates, and event listeners. |
| `README.md` | Project overview, implementation notes, and testing guide. |

## Improvements made this week

- Added an expense form with name, amount, category, and date fields.
- Added a live expense list showing all recorded expenses.
- Added delete controls for individual expense records and a Clear all action.
- Added a form to change the monthly budget.
- Updated the dashboard expense total, budget progress bar, remaining amount, and budget status dynamically.
- Added validation and helpful messages for invalid form submissions.
- Made the expense manager responsive for mobile and desktop screens.

## How conditionals are used

The `getBudgetStatus()` function uses `if`, `else if`, and `else` statements to evaluate the difference between the monthly budget and total expenses.

- If expenses exceed the budget, the dashboard displays **Over budget** and the overspent amount.
- If expenses exactly equal the budget, it displays **Budget fully used**.
- If 80% or more of the budget has been spent, it displays **Approaching limit**.
- Otherwise, it displays **On track** and the remaining balance.

Validation conditionals also prevent empty names, invalid amounts, and invalid budget values from being added.

## How arrays are used to store data

The `expenses` array stores multiple expense objects. Each object has an `id`, `title`, `amount`, `category`, and `date`. This makes it possible to manage many records using one collection rather than separate variables for every expense.

- `expenses.push()` adds a new record.
- `filter()` removes a selected record or clears the collection.
- Each record has a unique ID so the correct expense can be deleted.

The records are held in memory while the page is open. Refreshing the browser resets the list to the three sample records.

## How loops process the data

The `for...of` loop in `calculateTotalExpenses()` visits every expense and adds its amount to the total. A second `for...of` loop in `renderExpenseList()` creates a visible row for each record. These loops automatically work with the current number of expenses.

## How the DOM is updated

The application uses DOM methods such as `querySelector()`, `createElement()`, `textContent`, `append()`, `replaceChildren()`, and `className`.

After any successful add, delete, clear, or budget update, `updateDashboard()` recalculates totals and updates:
- The monthly expenses summary card.
- The total spent and budget amount.
- The budget progress bar and percentage labels.
- The status badge and explanatory message.
- The expense list and record count.

User-entered expense names are assigned with `textContent` rather than inserted as HTML.

## How user interactions are handled through events

JavaScript event listeners connect user actions to application logic:

1. The expense form listens for the `submit` event, validates input, adds an object to the array, and refreshes the dashboard.
2. The expense list listens for `click` events. Event delegation detects which delete button was clicked and removes that record.
3. The budget form listens for `submit` and updates the monthly budget after validation.
4. The Clear all button listens for `click` and asks for confirmation before removing all records.

Each event calls the appropriate update function so the displayed data stays in sync with the array.

## Challenges encountered and how they were resolved

- **Keeping totals accurate after several changes:** all totals are recalculated from the expense array whenever a record changes, instead of manually adjusting separate totals.
- **Handling buttons created dynamically:** event delegation is attached to the expense-list container, so delete buttons added later also work.
- **Preventing invalid data:** form validation checks that names are present and amounts and budgets are valid positive numbers.
- **Displaying user-entered text safely:** expense names are inserted using `textContent`, avoiding unsafe HTML insertion.
- **Handling an empty expense list:** the interface displays a helpful empty-state message and disables the Clear all button.

## How to run

1. Clone or download this repository.
2. Open the folder in Visual Studio Code.
3. Open `index.html` in a browser, or run it with the Live Server extension.
4. Add an expense using the form.
5. Delete one expense, try Clear all, and add another.
6. Change the monthly budget and observe the total, progress bar, and status message.

No package installation or build step is required. An internet connection is only needed for the optional Google Fonts.

## Testing checklist

- [ ] Add an expense with valid details.
- [ ] Try submitting the form with a missing name or amount.
- [ ] Add multiple expenses and verify the total.
- [ ] Delete one expense and verify that totals change.
- [ ] Clear all records and verify the empty-state message.
- [ ] Set a budget below expenses and verify **Over budget**.
- [ ] Set expenses equal to the budget and verify **Budget fully used**.
- [ ] Spend 80% or more and verify **Approaching limit**.
- [ ] Set a higher budget and verify **On track**.
- [ ] Check the layout on desktop and mobile.

## Notes

All displayed expenses are sample data. New changes are stored in the browser's JavaScript memory only and are not saved to a database or across page refreshes. Currency is displayed in Kenyan Shillings (KSh).
