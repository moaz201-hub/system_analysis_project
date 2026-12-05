
// ===== Dark / Light toggle (saved in localStorage) =====
const root = document.documentElement;
const themeBtn = document.getElementById("themeToggle");

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;

    try {
      localStorage.setItem("theme", next);
    } catch (e) {}
  });
}


// ===== Mobile sidebar open / close =====
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

const toggleMenu = (open) => {
  if (!sidebar || !overlay) return;

  sidebar.classList.toggle("open", open);
  overlay.classList.toggle("show", open);
};

const menuToggle = document.getElementById("menuToggle");

if (menuToggle) {
  menuToggle.addEventListener("click", () => toggleMenu(true));
}

if (overlay) {
  overlay.addEventListener("click", () => toggleMenu(false));
}


// ===== Course Registration =====

const courseRows = document.querySelectorAll(".courses-table tbody tr");

const statCards = document.querySelectorAll(".stat-card");

const creditsElement = statCards[0]?.querySelector("h3");
const coursesElement = statCards[1]?.querySelector("h3");

const messageBox = document.getElementById("enrollmentMessage");
const messageTitle = document.getElementById("messageTitle");
const messageText = document.getElementById("messageText");

let registeredCredits = 12;
let registeredCourses = 4;
const maxCredits = 18;


// Show registration message
function showMessage(title, message) {
  if (!messageBox || !messageTitle || !messageText) return;

  messageTitle.textContent = title;
  messageText.textContent = message;
  messageBox.hidden = false;
}


// Update registration statistics
function updateStats() {
  if (creditsElement) {
    creditsElement.innerHTML =
      `${registeredCredits} <small>/ ${maxCredits}</small>`;
  }

  if (coursesElement) {
    coursesElement.textContent = registeredCourses;
  }
}


// Register buttons
document.querySelectorAll(".register-btn").forEach(button => {

  button.addEventListener("click", () => {

    const row = button.closest("tr");

    if (!row) return;

    const courseCode = button.dataset.course;

    const courseName = row.cells[1].textContent.trim();

    const creditHours = Number(row.cells[2].textContent.trim());

    const status = row.querySelector(".status");


    // Check prerequisites
    if (!status || !status.classList.contains("eligible")) {

      showMessage(
        "Registration Failed",
        `You are not eligible to register for ${courseCode} because you have not completed its prerequisites.`
      );

      return;
    }


    // Prevent duplicate registration
    if (button.disabled) return;


    // Check maximum credit hours
    if (registeredCredits + creditHours > maxCredits) {

      showMessage(
        "Registration Failed",
        "You cannot register because you have reached the maximum credit hours."
      );

      return;
    }


    // Complete registration
    registeredCredits += creditHours;
    registeredCourses++;

    button.textContent = "Registered";
    button.disabled = true;

    showMessage(
      "Registration Successful",
      `${courseCode} - ${courseName} has been added to your schedule successfully.`
    );

    updateStats();

  });

});
