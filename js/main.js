const themeButton = document.querySelector("#themeButton");
const root = document.documentElement;
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)");

const applyTheme = (dark) => {
  root.dataset.theme = dark ? "dark" : "light";
  themeButton.setAttribute("aria-pressed", String(dark));
  themeButton.textContent = dark ? "Light mode" : "Dark mode";
};

let savedTheme = null;
try {
  savedTheme = localStorage.getItem("portfolio-theme");
} catch {
  // Keep the theme control usable when browser storage is disabled.
}

applyTheme(savedTheme === null ? preferredTheme.matches : savedTheme === "dark");
themeButton.addEventListener("click", () => {
  const dark = root.dataset.theme !== "dark";
  applyTheme(dark);
  try {
    localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  } catch {
    // The current page still updates.
  }
});
