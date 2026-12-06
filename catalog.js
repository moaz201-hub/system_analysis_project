const COURSES = [
  {
    code: "CS201",
    name: "Data Structures",
    dept: "CS",
    deptName: "Computer Science",
    credits: 3,
    prerequisite: "CS101",
    instructor: "Dr. Tarek El-Mansy",
    days: "Sun/Tue",
    time: "09:00 – 10:30",
    period: "Morning",
    seatsAvailable: 14,
    seatsTotal: 40
  },
  {
    code: "CS202",
    name: "Database Systems",
    dept: "CS",
    deptName: "Computer Science",
    credits: 3,
    prerequisite: "CS102",
    instructor: "Prof. Karim Abdel-Rahman",
    days: "Sun/Tue",
    time: "12:30 – 14:00",
    period: "Afternoon",
    seatsAvailable: 19,
    seatsTotal: 45
  },
  {
    code: "CS203",
    name: "Algorithms",
    dept: "CS",
    deptName: "Computer Science",
    credits: 3,
    prerequisite: "CS201",
    instructor: "Dr. Nadia Hassan",
    days: "Mon/Wed",
    time: "10:30 – 12:00",
    period: "Morning",
    seatsAvailable: 4,
    seatsTotal: 35
  },
  {
    code: "CS204",
    name: "Software Engineering",
    dept: "CS",
    deptName: "Computer Science",
    credits: 3,
    prerequisite: "None",
    instructor: "Dr. Salma Mahmoud",
    days: "Mon/Wed",
    time: "14:00 – 16:00",
    period: "Afternoon",
    seatsAvailable: 12,
    seatsTotal: 40
  },
  {
    code: "CS205",
    name: "Operating Systems",
    dept: "CS",
    deptName: "Computer Science",
    credits: 3,
    prerequisite: "None",
    instructor: "Dr. Sherif Nabil",
    days: "Thu",
    time: "16:30 – 18:30",
    period: "Evening",
    seatsAvailable: 0,
    seatsTotal: 35
  }
];

const tableBody = document.getElementById("courseTableBody");
const emptyState = document.getElementById("emptyState");
const resultsCount = document.getElementById("resultsCount");

const catalogSearch = document.getElementById("catalogSearch");
const topbarSearch = document.getElementById("topbarSearch");
const deptFilter = document.getElementById("deptFilter");
const dayFilter = document.getElementById("dayFilter");
const timeFilter = document.getElementById("timeFilter");
const openOnlyFilter = document.getElementById("openOnlyFilter");
const resetBtn = document.getElementById("resetFilters");

function getSeatBadge(available, total) {
  if (available === 0) {
    return `<span class="seat-badge seat-full">● Full (0/${total})</span>`;
  }
  if (available <= 5) {
    return `<span class="seat-badge seat-low">● ${available} / ${total} left</span>`;
  }
  return `<span class="seat-badge seat-open">● ${available} / ${total} open</span>`;
}

function renderCourses(list) {
  resultsCount.textContent = `Showing ${list.length} of ${COURSES.length} courses`;

  if (list.length === 0) {
    tableBody.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  tableBody.innerHTML = list
    .map((course) => {
      const isFull = course.seatsAvailable === 0;
      return `
        <tr>
          <td><span class="code-pill">${course.code}</span></td>
          <td>
            <span class="course-title">${course.name}</span>
            <span class="dept-tag">${course.deptName}</span>
          </td>
          <td>${course.credits} Cr.</td>
          <td><span class="prereq-pill">${course.prerequisite}</span></td>
          <td>${course.instructor}</td>
          <td class="schedule-cell">
            <strong>${course.days}</strong><br>
            <small>${course.time}</small>
          </td>
          <td>${getSeatBadge(course.seatsAvailable, course.seatsTotal)}</td>
          <td>
            <button
              type="button"
              class="btn-select"
              ${isFull ? "disabled" : ""}
              onclick="selectCourse('${course.code}')"
            >
              ${isFull ? "Waitlist Full" : "+ Add Course"}
            </button>
          </td>
        </tr>
      `;
    })
    .join("");
}

function applyFilters() {
  const query = catalogSearch.value.trim().toLowerCase();
  const dept = deptFilter.value;
  const day = dayFilter.value;
  const period = timeFilter.value;
  const openOnly = openOnlyFilter.checked;

  const filtered = COURSES.filter((c) => {
    const matchesQuery =
      !query ||
      c.code.toLowerCase().includes(query) ||
      c.name.toLowerCase().includes(query);

    const matchesDept = dept === "ALL" || c.dept === dept;
    const matchesDay = day === "ALL" || c.days === day;
    const matchesTime = period === "ALL" || c.period === period;
    const matchesSeats = !openOnly || c.seatsAvailable > 0;

    return matchesQuery && matchesDept && matchesDay && matchesTime && matchesSeats;
  });

  renderCourses(filtered);
}

catalogSearch.addEventListener("input", () => {
  topbarSearch.value = catalogSearch.value;
  applyFilters();
});

topbarSearch.addEventListener("input", () => {
  catalogSearch.value = topbarSearch.value;
  applyFilters();
});

deptFilter.addEventListener("change", applyFilters);
dayFilter.addEventListener("change", applyFilters);
timeFilter.addEventListener("change", applyFilters);
openOnlyFilter.addEventListener("change", applyFilters);

resetBtn.addEventListener("click", () => {
  catalogSearch.value = "";
  topbarSearch.value = "";
  deptFilter.value = "ALL";
  dayFilter.value = "ALL";
  timeFilter.value = "ALL";
  openOnlyFilter.checked = false;
  applyFilters();
});

function selectCourse(code) {
  try {
    const selected = JSON.parse(localStorage.getItem("selectedCourses") || "[]");
    if (!selected.includes(code)) {
      selected.push(code);
      localStorage.setItem("selectedCourses", JSON.stringify(selected));
    }
  } catch (e) {}
  window.location.href = `registration.html?add=${encodeURIComponent(code)}`;
}

renderCourses(COURSES);