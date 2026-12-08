import test from "node:test";
import assert from "node:assert/strict";

import {
  cuisineInsightsMarkup,
  formatCurrency,
  mealCardMarkup,
  meals,
  summarizeCuisines,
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

test("cuisine insights combine repeated cuisine styles", () => {
  const secondNordicMeal = {
    ...meals[0],
    id: "nordic-lunch",
    servings: 2,
    cost: 4.1,
  };
  const insights = summarizeCuisines([...meals, secondNordicMeal]);
  const nordic = insights.find((insight) => insight.cuisine === "Nordic-inspired");

  assert.deepEqual(nordic, {
    cuisine: "Nordic-inspired",
    meals: 2,
    servings: 5,
    cost: 12.5,
    servingShare: 19,
  });
});

test("cuisine cards expose serving-share context", () => {
  const markup = cuisineInsightsMarkup(meals);
  assert.match(markup, /South Asian: 20% of planned servings/);
  assert.match(markup, /5 servings · 1 meal · \$16\.25/);
});
