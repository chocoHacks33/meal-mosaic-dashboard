export const meals = [
  {
    id: "overnight-oats",
    day: "Monday",
    type: "Breakfast",
    name: "Berry overnight oats",
    cuisine: "Nordic-inspired",
    servings: 3,
    protein: 18,
    prepMinutes: 12,
    cost: 8.4,
    status: "Prep ahead",
  },
  {
    id: "sesame-noodles",
    day: "Tuesday",
    type: "Lunch",
    name: "Sesame tofu noodles",
    cuisine: "East Asian",
    servings: 4,
    protein: 26,
    prepMinutes: 30,
    cost: 14.8,
    status: "Cook fresh",
  },
  {
    id: "lentil-curry",
    day: "Wednesday",
    type: "Dinner",
    name: "Coconut lentil curry",
    cuisine: "South Asian",
    servings: 5,
    protein: 24,
    prepMinutes: 38,
    cost: 16.25,
    status: "Batch cook",
  },
  {
    id: "taco-bowls",
    day: "Thursday",
    type: "Dinner",
    name: "Smoky bean taco bowls",
    cuisine: "Mexican-inspired",
    servings: 4,
    protein: 22,
    prepMinutes: 28,
    cost: 15.6,
    status: "Cook fresh",
  },
  {
    id: "pesto-pasta",
    day: "Friday",
    type: "Lunch",
    name: "Pea pesto pasta",
    cuisine: "Italian-inspired",
    servings: 4,
    protein: 21,
    prepMinutes: 24,
    cost: 13.35,
    status: "Quick meal",
  },
  {
    id: "sheet-pan-vegetables",
    day: "Sunday",
    type: "Dinner",
    name: "Harissa sheet-pan vegetables",
    cuisine: "North African-inspired",
    servings: 5,
    protein: 17,
    prepMinutes: 20,
    cost: 17.1,
    status: "Batch cook",
  },
];

export function summarizeMeals(items) {
  const totals = items.reduce(
    (summary, meal) => ({
      cost: summary.cost + meal.cost,
      servings: summary.servings + meal.servings,
      protein: summary.protein + meal.protein,
      prepMinutes: summary.prepMinutes + meal.prepMinutes,
    }),
    { cost: 0, servings: 0, protein: 0, prepMinutes: 0 },
  );

  return {
    ...totals,
    averageProtein: items.length ? Math.round(totals.protein / items.length) : 0,
  };
}

export function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

export function buildPlanSummary(items) {
  const totals = summarizeMeals(items);
  const mealLines = items.map(
    (meal) =>
      `${meal.day}: ${meal.name} — ${meal.type}, ${meal.servings} servings, ${meal.prepMinutes} min`,
  );

  return [
    "Meal Mosaic weekly plan",
    "",
    ...mealLines,
    "",
    `Totals: ${formatCurrency(totals.cost)} · ${totals.servings} servings · ${totals.prepMinutes} min prep`,
    `Average protein: ${totals.averageProtein} g per serving`,
  ].join("\n");
}

export async function copyPlanSummary(items, clipboard = navigator.clipboard) {
  const summary = buildPlanSummary(items);
  await clipboard.writeText(summary);
  return summary;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export function mealCardMarkup(meal) {
  return `
    <article class="meal-card">
      <div class="meal-card__topline">
        <span class="meal-card__day">${escapeHtml(meal.day)}</span>
        <span class="meal-card__type">${escapeHtml(meal.type)}</span>
      </div>
      <h3>${escapeHtml(meal.name)}</h3>
      <p class="meal-card__cuisine">${escapeHtml(meal.cuisine)}</p>
      <dl class="meal-card__facts">
        <div><dt>Servings</dt><dd>${meal.servings}</dd></div>
        <div><dt>Protein</dt><dd>${meal.protein} g</dd></div>
        <div><dt>Prep</dt><dd>${meal.prepMinutes} min</dd></div>
        <div><dt>Cost</dt><dd>${formatCurrency(meal.cost)}</dd></div>
      </dl>
      <p class="meal-card__status"><span aria-hidden="true"></span>${escapeHtml(meal.status)}</p>
    </article>
  `;
}

export function renderDashboard(documentRef = document, items = meals) {
  const summary = summarizeMeals(items);
  documentRef.querySelector("#total-cost").textContent = formatCurrency(summary.cost);
  documentRef.querySelector("#total-servings").textContent = String(summary.servings);
  documentRef.querySelector("#average-protein").textContent = `${summary.averageProtein} g`;
  documentRef.querySelector("#total-prep").textContent = `${summary.prepMinutes} min`;
  documentRef.querySelector("#meal-list").innerHTML = items.map(mealCardMarkup).join("");
}

export function attachCopyButton(
  documentRef = document,
  items = meals,
  clipboard = navigator.clipboard,
) {
  const button = documentRef.querySelector("#copy-plan");
  const status = documentRef.querySelector("#copy-status");

  button.addEventListener("click", async () => {
    button.disabled = true;
    try {
      await copyPlanSummary(items, clipboard);
      status.textContent = "Weekly plan copied.";
    } catch {
      status.textContent = "The weekly plan could not be copied. Try again.";
    } finally {
      button.disabled = false;
    }
  });
}

if (typeof document !== "undefined") {
  attachCopyButton();
  renderDashboard();
}

