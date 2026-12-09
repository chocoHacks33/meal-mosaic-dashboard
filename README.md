# Meal Mosaic Dashboard

Meal Mosaic is a small, dependency-free dashboard for reviewing a weekly meal plan at a glance. It turns a practical sample menu into useful totals for grocery cost, protein, servings, and kitchen time.

## Run locally

Start the built-in static server, then open <http://localhost:4173>:

```bash
npm start
```

No build step or package install is required.

## Check the project

```bash
npm run check
```

The check command validates the browser module and runs the Node test suite.

## What is included

- Responsive weekly meal cards with type, cuisine, servings, and prep details
- Configurable meal ordering by weekday, name, cost, prep time, or protein
- Summary metrics for cost, protein, portions, and prep time
- Accessible semantic structure and visible focus styles
- Pure data helpers covered by built-in Node tests

The bundled entries are sample data, so the dashboard is useful immediately and easy to adapt to a real household plan.

