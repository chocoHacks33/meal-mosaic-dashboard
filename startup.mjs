export async function start(page, load) {
  const status = page.querySelector("#loading");
  try {
    await load();
    page.querySelector("main").hidden = false;
    status.remove();
  } catch (error) {
    status.textContent = "Could not load the meal plan. Check the local server and reload this page.";
    console.error(error);
  }
}

if (typeof document !== "undefined") {
  await start(document, () => import("./app.mjs"));
}
