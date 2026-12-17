# SpendWise Dashboard Shell

A responsive personal-finance dashboard interface built with semantic HTML5 and modern CSS. This project is the visual foundation for a future SpendWise budgeting and expense-tracking capstone project.

## Project overview

The dashboard presents a user's financial snapshot, spending categories, recent transactions, and monthly budget overview. It uses realistic static sample data in Kenyan Shillings (KSh). The dashboard includes a JavaScript foundation for collecting budget and expense inputs, validating values, calculating the remaining balance and spending percentage, and printing a labelled report in the browser console. It does not use a backend or save data. assignment.

## Files

| File | Purpose |
|---|---|
| `index.html` | Defines the page structure, navigation, dashboard summary, category cards, transactions, and budget overview. |
| `style.css` | Defines the visual theme, CSS Grid and Flexbox layouts, responsive breakpoints, card interactions, and dark-mode variables. |
| `README.md` | Explains the project, technologies, features, and how to run it. |

## Features

- Sidebar navigation and a dashboard header.
- Four financial summary cards: total balance, monthly income, expenses, and savings.
- Six category cards: Food & Groceries, Transport, Rent & Housing, Entertainment, Savings, and Utilities.
- Recent transaction list and monthly budget overview.
- Kenyan Shilling (KSh) sample financial figures.
- Light and dark color palettes using CSS custom properties.
- Responsive layout: the page changes to one column below 768px.
- Keyboard-accessible category cards with visible focus styling.
- Hover and keyboard-focus micro-interactions lasting 220ms.
- Reduced-motion support for users who prefer less animation.

## Layout techniques

### CSS Grid
CSS Grid controls the overall two-column page layout (sidebar and main content), the summary cards, category cards, and lower dashboard panels. At mobile widths, the main dashboard layout becomes a single column.

### Flexbox
Flexbox arranges the sidebar navigation, header controls, profile area, card headings, card content, transaction rows, and footer content.

### CSS custom properties
The `:root` selector defines the brand, accent, surface, background, text, border, status, and shadow tokens. The dark-mode media query overrides the root color variables so the same components can use the alternate palette.

### Responsive design
A media query at `max-width: 767px` stacks the dashboard into one column and adapts the navigation for narrow screens. A tablet breakpoint adjusts the card grids.

## How to run

1. Download or clone this repository.
2. Open the project folder.
3. Open `index.html` in a modern web browser.

No package installation, build process, or server is required. An internet connection is only needed if you want the optional Google Fonts to load; fallback fonts are provided.

## How to test responsiveness

1. Open `index.html` in Chrome.
2. Open Developer Tools (`F12` or `Ctrl + Shift + I`).
3. Select the **Toggle device toolbar** icon.
4. Test desktop, tablet, and mobile widths.
5. Confirm that at widths below 768px the dashboard uses a single-column layout.

## How to test the dark theme

Set your operating system or browser's preferred color scheme to dark. The dashboard will automatically apply the dark palette through `prefers-color-scheme: dark`.

## Assignment requirements checklist

- [x] Sidebar / navigation menu
- [x] Header
- [x] At least six realistic financial category cards
- [x] CSS Grid for the overall page layout
- [x] Flexbox for internal component arrangements
- [x] No absolute positioning for page layout
- [x] CSS custom properties declared on `:root`
- [x] Responsive single-column layout below 768px
- [x] Hover and keyboard-focus card interactions (220ms)
- [x] Dark theme using root variable overrides
- [x] README documentation

## Notes

All financial information and account details shown are fictional sample content for demonstration purposes. The dashboard is a static front-end layout and does not process or store real financial data.


## Week 6 JavaScript foundation

- `script.js` is linked from `index.html` using a deferred script.
- `const` and `let` variables store currency, sample values, and user-entered amounts.
- Browser prompts collect the monthly budget and total expenses.
- Input is converted to numbers and validated as non-negative values.
- Reusable functions calculate the remaining balance and percentage spent.
- The report is printed in the browser Developer Tools Console.

## How to run

1. Open `index.html` in a modern browser.
2. Enter a monthly budget and total expenses in the prompts.
3. Press **F12** and open the **Console** tab to see the report.

Sample test: budget `120000`, expenses `45000`; expected balance `75000` and spending `37.50%`.

All financial figures are fictional sample data. Calculations run locally in the browser and are not saved or sent to a server.
