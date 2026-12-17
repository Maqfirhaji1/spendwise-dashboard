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


---

## Deployment and publishing with GitHub and Netlify

### Project title and description

**SpendWise — Interactive Budget Dashboard** is a static, responsive budgeting website. It allows users to record expenses, change a monthly budget, and see totals and budget status update in the browser.

### Technologies used

- HTML5 for page structure and forms.
- CSS3 for styling and responsive layouts.
- JavaScript (ES6+) for arrays, conditionals, loops, DOM manipulation, and event handling.
- GitHub for source control and project hosting.
- Netlify for static website hosting and continuous deployment.

### GitHub repository information

- Repository: [Maqfirhaji1/spendwise-dashboard](https://github.com/Maqfirhaji1/spendwise-dashboard)
- Default branch: `main`
- Visibility: Public

### Live Netlify website URL

**Pending first Netlify deployment.** After connecting this public GitHub repository to Netlify, set the site name to a meaningful available name such as `spendwise-garissa`. Copy the actual generated `.netlify.app` address into this section. Do not submit this README as deployment-complete until the real live URL has been added and tested.

### Deployment process summary

1. Keep the complete website files in the root of the public GitHub repository.
2. Sign in to Netlify and choose **Add new project** / **Import an existing project**.
3. Choose GitHub and authorize Netlify to access this repository.
4. Select `Maqfirhaji1/spendwise-dashboard` and the `main` branch.
5. Configure the site as a static website. The included `netlify.toml` sets the publish directory to the repository root (`.`) and does not require a build command.
6. Deploy the site, then open **Site configuration** / **Domain management** to change the generated site name to an available name related to SpendWise.
7. Copy the live Netlify URL and replace the pending note above with the actual URL.
8. Test the website on desktop and mobile. Check that the HTML, CSS, JavaScript, forms, expense list, and budget updates work.
9. To test continuous deployment, make a visible change to the page, commit and push it to the `main` branch, then confirm Netlify starts and completes a new production deploy. Refresh the live site and verify the visible change is present.

### Challenges encountered during deployment

The project is a static HTML/CSS/JavaScript site and does not need a package installation or compilation step. The main deployment dependency is authorizing Netlify to access the GitHub repository and choosing the correct publish directory. The `netlify.toml` file documents the root publish directory so the site can be deployed without a build command. The first Netlify deployment and its URL still need to be completed in the Netlify account.

### Lessons learned

- A public GitHub repository can act as the source for a hosted website.
- Netlify can publish static files directly without a framework or build process.
- A correct publish directory is essential for Netlify to find `index.html`.
- Connecting a GitHub branch enables continuous deployment after future pushes.
- A successful deployment should be followed by browser testing of layout, assets, scripts, and interactive features.

### Deployment verification checklist

- [ ] Netlify project is connected to the public GitHub repository.
- [ ] First production deployment succeeds.
- [ ] A meaningful Netlify site name has been set.
- [ ] Actual live Netlify URL is added above.
- [ ] Live website loads with no missing CSS or JavaScript.
- [ ] Add, delete, clear, and budget-update actions work on the live site.
- [ ] A visible change is pushed to GitHub and appears after an automatic Netlify deployment.
