import test from "node:test";
import assert from "node:assert/strict";

import {
  createMealsCsv,
  formatCurrency,
  mealCardMarkup,
  meals,
  sanitizeCsvCell,
  summarizeMeals,
} from "../app.mjs";

test("sample menu contains distinct meal entries", () => {
  assert.equal(meals.length, 6);
  assert.equal(new Set(meals.map((meal) => meal.id)).size, meals.length);
});

test("summary totals cost, servings, protein, and prep time", () => {
  assert.deepEqual(summarizeMeals(meals), {
    cost: 85.5,
    servings: 25,
    protein: 128,
    prepMinutes: 152,
    averageProtein: 21,
  });
});

test("empty menus produce zeroed summary values", () => {
  assert.deepEqual(summarizeMeals([]), {
    cost: 0,
    servings: 0,
    protein: 0,
    prepMinutes: 0,
    averageProtein: 0,
  });
});

test("meal cards include key planning details", () => {
  const card = mealCardMarkup(meals[0]);
  assert.match(card, /Berry overnight oats/);
  assert.match(card, /Prep ahead/);
  assert.match(card, /\$8\.40/);
  assert.equal(formatCurrency(12.5), "$12.50");
});

test("CSV export includes a header and every meal", () => {
  const csv = createMealsCsv(meals);
  const lines = csv.split("\r\n");
  assert.equal(lines.length, meals.length + 1);
  assert.equal(lines[0], "Day,Type,Meal,Cuisine,Servings,Protein (g),Prep (min),Cost,Status");
  assert.match(csv, /Wednesday,Dinner,Coconut lentil curry/);
});

test("CSV cells quote delimiters and neutralize formulas", () => {
  assert.equal(sanitizeCsvCell('Soup, "two ways"'), '"Soup, ""two ways"""');
  assert.equal(sanitizeCsvCell("=2+3"), "'=2+3");
  assert.equal(sanitizeCsvCell("  @SUM(A1:A2)"), "'  @SUM(A1:A2)");
});
