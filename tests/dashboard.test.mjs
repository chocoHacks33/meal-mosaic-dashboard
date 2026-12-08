import test from "node:test";
import assert from "node:assert/strict";

import { filterMeals, formatCurrency, mealCardMarkup, meals, summarizeMeals } from "../app.mjs";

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

test("meal type filter returns only the requested meals", () => {
  const lunches = filterMeals(meals, "Lunch");
  assert.equal(lunches.length, 2);
  assert.ok(lunches.every((meal) => meal.type === "Lunch"));
  assert.deepEqual(filterMeals(meals, "all"), meals);
});
