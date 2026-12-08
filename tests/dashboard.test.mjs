import test from "node:test";
import assert from "node:assert/strict";

import {
  budgetStorageKey,
  calculateBudgetProgress,
  formatCurrency,
  mealCardMarkup,
  meals,
  normalizeBudgetTarget,
  readBudgetTarget,
  summarizeMeals,
  writeBudgetTarget,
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

test("budget progress reports remaining and overspent amounts", () => {
  assert.deepEqual(calculateBudgetProgress(85.5, 100), {
    difference: 14.5,
    percent: 86,
    isOverBudget: false,
  });
  assert.deepEqual(calculateBudgetProgress(110, 100), {
    difference: -10,
    percent: 100,
    isOverBudget: true,
  });
});

test("budget targets validate and persist through storage", () => {
  const values = new Map();
  const storage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };

  assert.equal(normalizeBudgetTarget("not-a-number"), 100);
  writeBudgetTarget(storage, 125.5);
  assert.equal(values.get(budgetStorageKey), "125.5");
  assert.equal(readBudgetTarget(storage), 125.5);
});
