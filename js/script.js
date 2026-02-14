// Year
document.getElementById("year").textContent = new Date().getFullYear();

const root = document.documentElement;
const themeBtn = document.getElementById("themeToggle");

// Load saved theme or default to "dark"
const savedTheme = localStorage.getItem("theme") || "dark";
root.setAttribute("data-theme", savedTheme);

function updateThemeButton() {
  const t = root.getAttribute("data-theme") || "dark";
  if (themeBtn) themeBtn.textContent = t === "dark" ? "Light" : "Dark";
}
updateThemeButton();

// Toggle theme
themeBtn?.addEventListener("click", () => {
  const current = root.getAttribute("data-theme") || "dark";
  const next = current === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  updateThemeButton();
});

// Back to top
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
  if (!toTop) return;
  toTop.style.display = window.scrollY > 500 ? "inline-grid" : "none";
});
toTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Newsletter form demo
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");

form?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (note) note.textContent = "✅ You’re on the drop list (demo).";
  form.reset();
});
