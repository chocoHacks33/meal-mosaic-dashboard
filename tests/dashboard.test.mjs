import test from "node:test";
import assert from "node:assert/strict";

import { formatCurrency, mealCardMarkup, meals, sortMeals, summarizeMeals } from "../app.mjs";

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

test("meal sorting supports useful planning orders without mutating the source list", () => {
  assert.equal(sortMeals(meals, "name-asc")[0].id, "overnight-oats");
  assert.equal(sortMeals(meals, "cost-desc")[0].id, "sheet-pan-vegetables");
  assert.equal(sortMeals(meals, "prep-asc")[0].id, "overnight-oats");
  assert.equal(sortMeals(meals, "protein-desc")[0].id, "sesame-noodles");
  assert.equal(sortMeals(meals, "unknown")[0].day, "Monday");
  assert.deepEqual(meals.map((meal) => meal.day), [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Sunday",
  ]);
});
