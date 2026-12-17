# SpendWise — Personal Finance Dashboard

A responsive personal finance dashboard built with **HTML5, CSS3, and vanilla JavaScript**. SpendWise presents a monthly financial overview and includes an interactive expense manager where users can add, delete, and clear expense records, change a monthly budget, and see totals and budget status recalculate.

## Live project

- **Live website:** https://spendwise-dashboard-lx9l.netlify.app/
- **GitHub repository:** https://github.com/Maqfirhaji1/spendwise-dashboard
- **Hosting:** Netlify
- **Production branch:** `main)

## Features

### Dashboard interface
- Financial summary cards for balance, income, expenses, and savings.
- Spending category cards with amounts and progress indicators.
- Recent transaction examples.
- Monthly budget overview.
- Responsive sidebar navigation and dashboard layout.
- Light and dark appearance based on the visitor's system preference.

### Interactive expense manager
- Add an expense with a name, amount, category, and date.
- View expense records in a generated list.
- Delete an individual expense.
- Clear all expense records after confirmation.
- Change the monthly budget.
- Recalculate expense totals, remaining budget, progress, and budget status after changes.
- Validate required fields and positive numeric values.
- Display an empty-state message when no expense records remain.

> **Data note:** The current expense manager stores records in a JavaScript array in the browser's memory. It does not use a database or browser storage. Added records and budget changes reset when the page is refreshed. The financial summary cards and category/transaction examples in the main dashboard are illustrative sample content; they are not connected to a bank account or live financial data.

## Technologies

| Technology | Use |
|---|---|
| HTML5 | Page structure, navigation, dashboard sections, and forms |
| CSS3 | Layout, visual design, responsive breakpoints, and theme variables |
| JavaScript (ES6+) | Arrays, objects, conditionals, loops, DOM manipulation, validation, and event handling |
| Git and GitHub | Version control and source-code repository |
| Netlify | Static website hosting and Git-based deployment |

No framework, package installation, or compilation step is required.

## Project structure

```text
spendwise-dashboard/
├── index.html      # Dashboard structure and forms
├── style.css       # Dashboard styling and responsive layout
├── script.js       # Expense and budget interactions
├── netlify.toml    # Netlify publishing configuration
└── README.md       # Project documentation
```

## How the JavaScript concepts are used

### Variables, arrays, and objects
The application uses a `monthlyBudget` variable and an `expenses` array. Each expense is represented as an object containing an ID, title, amount, category, and date. New records are added to the array; filtering is used to remove selected records.

### Conditionals
The `getBudgetStatus()` function evaluates the remaining budget and selects a status:
- **Over budget:** expenses exceed the budget.
- **Budget fully used:** expenses equal the budget.
- **Approaching limit:** at least 80% of the budget has been spent.
- **On track:** spending is below the 80% threshold.

Conditional checks also validate user input and handle an empty expense list.

### Loops
A `for...of` loop in `calculateTotalExpenses()` adds the amounts of all expense objects. Another loop in `renderExpenseList()` creates a visible row for every record.

### DOM manipulation
The script selects form and display elements with methods such as `querySelector()`. It creates expense rows with `createElement()`, updates text and attributes, appends elements, and uses `replaceChildren()` to refresh the list.

User-entered expense names are displayed with `textContent`, rather than being inserted as HTML.

### Events and user interaction
- The expense form handles the `submit` event to validate and add a record.
- The expense-list container handles click events through event delegation for delete buttons.
- The Clear all button handles clicks and requests confirmation.
- The budget form handles submission to validate and update the monthly budget.

## Run the project locally

1. Clone the repository:
   ```bash
   git clone https://github.com/Maqfirhaji1/spendwise-dashboard.git
   ```
2. Open the `spendwise-dashboard` folder in Visual Studio Code or another editor.
3. Open `index.html` in a web browser, or use the Live Server extension.
4. Try adding, deleting, and clearing expenses.
5. Change the monthly budget and observe the recalculated status.

An internet connection is needed to load the optional Google Fonts. The core site is static and does not require a server-side application.

## Testing guide

Use this checklist when testing the interactive expense manager:

- [ ] Add an expense with valid details and confirm it appears in the list.
- [ ] Try submitting without a required field.
- [ ] Try an invalid or non-positive amount.
- [ ] Add multiple expenses and check the total.
- [ ] Delete one record and confirm the total changes.
- [ ] Clear all records and confirm the empty state appears.
- [ ] Set the budget below total expenses and confirm **Over budget**.
- [ ] Set the budget equal to total expenses and confirm **Budget fully used**.
- [ ] Confirm **Approaching limit** at 80% or more of the budget.
- [ ] Set a higher budget and confirm **On track**.
- [ ] Check the layout at desktop and mobile widths.
- [ ] Refresh the page and confirm the documented in-memory reset behavior.

The live site has been opened and its dashboard has been confirmed to load. The interactive test cases above should be completed in the browser before marking them as passed.

## Deployment with GitHub and Netlify

The project is deployed from the GitHub repository using Netlify.

### Netlify configuration

The `netlify.toml` file configures the static site:

- **Publish directory:** `.` (repository root)
- **Build command:** empty; no build command is required
- **Node version setting:** `20`

Netlify serves the static files directly from the repository root, where `index.html` is located.

### Deployment steps

1. Push the website files to the public GitHub repository.
2. Sign in to Netlify and choose **Add new project** or **Import an existing project**.
3. Connect the GitHub account and grant Netlify access to the repository.
4. Select `Maqfirhaji1/spendwise-dashboard`.
5. Select the `main` branch.
6. Confirm the publish directory is the repository root and no build command is needed.
7. Start the deployment and wait for Netlify to finish publishing.
8. Open the generated production URL and check that the dashboard loads.
9. For continuous deployment, push a subsequent change to `main` and confirm Netlify starts a new production deployment.

### Continuous deployment

The Netlify site is connected to the GitHub repository's `main` branch. Commits pushed to that branch are intended to trigger a new deployment automatically. To complete the assignment's deployment verification, make a small visible change, push it to GitHub, and confirm that the updated version appears on the live website.

## Challenges and lessons learned

- **Repository access:** Netlify must be authorized to access the correct GitHub repository.
- **Publish directory:** The publish directory must point to the folder containing `index.html`; this project uses the repository root.
- **No build step:** A plain HTML, CSS, and JavaScript project can be published without a framework build command.
- **Keeping totals consistent:** Recalculating values from the expense array after each action helps keep the displayed figures synchronized.
- **Dynamic controls:** Event delegation allows delete actions to work for rows created after the page loads.
- **Deployment workflow:** Connecting a Git branch to Netlify makes it possible to publish future commits without manually uploading the site.

## Deployment checklist

- [x] Public GitHub repository created and project files pushed.
- [x] Netlify connected to the GitHub repository.
- [x] Production site deployed.
- [x] Live website URL recorded in this README.
- [x] Live website opened and dashboard loading confirmed.
- [ ] Add, delete, clear, and budget-update interactions tested on the live site.
- [ ] Responsive layout checked on desktop and mobile.
- [ ] A later GitHub commit confirmed to trigger a new Netlify deployment.

## Author / project

**Project:** SpendWise — Personal Finance Dashboard  
**Repository owner:** Maqfirhaji1  
**Currency displayed:** Kenyan Shillings (KSh)

---

*SpendWise is a demonstration project for learning front-end web development and deployment. Its sample financial figures are illustrative and should not be treated as real account balances or financial records.*
