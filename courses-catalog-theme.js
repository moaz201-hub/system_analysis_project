const root = document.documentElement;
const themeBtn = document.getElementById("themeToggle");

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
}

const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const menuToggle = document.getElementById("menuToggle");

const toggleMenu = (open) => {
  if (sidebar) sidebar.classList.toggle("open", open);
  if (overlay) overlay.classList.toggle("show", open);
};

if (menuToggle) menuToggle.addEventListener("click", () => toggleMenu(true));
if (overlay) overlay.addEventListener("click", () => toggleMenu(false));