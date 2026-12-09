import test from "node:test";
import assert from "node:assert/strict";

import {
  buildPlanSummary,
  copyPlanSummary,
  formatCurrency,
  mealCardMarkup,
  meals,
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

test("copyable plan summary includes every meal and useful weekly totals", async () => {
  let copiedText = "";
  const clipboard = {
    async writeText(value) {
      copiedText = value;
    },
  };

  const summary = await copyPlanSummary(meals, clipboard);
  assert.equal(summary, copiedText);
  assert.equal(summary, buildPlanSummary(meals));
  assert.match(summary, /^Meal Mosaic weekly plan/);
  assert.match(summary, /Monday: Berry overnight oats/);
  assert.match(summary, /Sunday: Harissa sheet-pan vegetables/);
  assert.match(summary, /Totals: \$85\.50 · 25 servings · 152 min prep/);
  assert.match(summary, /Average protein: 21 g per serving/);
});
