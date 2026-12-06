// ----- البيانات -----
var totalRequired = 128;

var terms = [
  {
    name: "Fall 2024",
    courses: [
      { code: "CS101", title: "Introduction to Programming", credits: 3, grade: "A" },
      { code: "MATH151", title: "Calculus I", credits: 4, grade: "B+" },
      { code: "ENG101", title: "Academic Writing", credits: 3, grade: "A-" },
      { code: "PHYS101", title: "Physics I", credits: 4, grade: "B" }
    ]
  },
  {
    name: "Spring 2025",
    courses: [
      { code: "CS102", title: "Object-Oriented Programming", credits: 3, grade: "A-" },
      { code: "MATH152", title: "Calculus II", credits: 4, grade: "C+" },
      { code: "CS120", title: "Discrete Mathematics", credits: 3, grade: "B" },
      { code: "STAT201", title: "Probability & Statistics", credits: 3, grade: "F" }
    ]
  },
  {
    name: "Fall 2025",
    courses: [
      { code: "CS201", title: "Data Structures", credits: 3, grade: "B+" },
      { code: "CS210", title: "Computer Organization", credits: 3, grade: "A" },
      { code: "MATH210", title: "Linear Algebra", credits: 3, grade: "B-" },
      { code: "STAT201", title: "Probability & Statistics", credits: 3, grade: "B" }
    ]
  }
];

var currentCourses = [
  { code: "CS301", title: "Algorithms", credits: 3 },
  { code: "CS320", title: "Database Systems", credits: 3 },
  { code: "CS330", title: "Operating Systems", credits: 3 },
  { code: "CS340", title: "Computer Networks", credits: 3 }
];

var gradePoints = {
  "A+": 4.0, "A": 4.0, "A-": 3.7,
  "B+": 3.3, "B": 3.0, "B-": 2.7,
  "C+": 2.3, "C": 2.0, "C-": 1.7,
  "D+": 1.3, "D": 1.0, "F": 0.0
};

// ----- الحسابات -----

// معدل فصل واحد
function termGpa(courses) {
  var hours = 0;
  var total = 0;
  for (var i = 0; i < courses.length; i++) {
    hours += courses[i].credits;
    total += gradePoints[courses[i].grade] * courses[i].credits;
  }
  return hours === 0 ? 0 : total / hours;
}

// المعدل التراكمي (لو المادة اتعادت بناخد آخر محاولة بس)
function cumulative(termList) {
  var latest = {};
  for (var i = 0; i < termList.length; i++) {
    for (var j = 0; j < termList[i].courses.length; j++) {
      var c = termList[i].courses[j];
      latest[c.code] = c;
    }
  }

  var hours = 0;
  var earned = 0;
  var total = 0;
  for (var code in latest) {
    var course = latest[code];
    hours += course.credits;
    total += gradePoints[course.grade] * course.credits;
    if (course.grade !== "F") {
      earned += course.credits;
    }
  }

  return {
    gpa: hours === 0 ? 0 : total / hours,
    earned: earned
  };
}

// ----- العرض -----

function showSummary() {
  var result = cumulative(terms);

  var registered = 0;
  for (var i = 0; i < currentCourses.length; i++) {
    registered += currentCourses[i].credits;
  }

  var remaining = totalRequired - result.earned - registered;
  if (remaining < 0) {
    remaining = 0;
  }

  document.getElementById("gpa").textContent = result.gpa.toFixed(2);
  document.getElementById("earned").textContent = result.earned;
  document.getElementById("registered").textContent = registered;
  document.getElementById("remaining").textContent = remaining;
}

function showCurrentCourses() {
  var html = "";
  for (var i = 0; i < currentCourses.length; i++) {
    var c = currentCourses[i];
    html += "<tr>" +
      "<td>" + c.code + "</td>" +
      "<td>" + c.title + "</td>" +
      "<td>" + c.credits + "</td>" +
      "</tr>";
  }
  document.getElementById("currentBody").innerHTML = html;
}

function showHistory() {
  var selected = document.getElementById("termFilter").value;
  var html = "";

  for (var i = 0; i < terms.length; i++) {
    if (selected !== "all" && Number(selected) !== i) {
      continue;
    }

    var term = terms[i];
    var rows = "";
    var hours = 0;

    for (var j = 0; j < term.courses.length; j++) {
      var c = term.courses[j];
      hours += c.credits;
      var cls = c.grade === "F" ? "failed" : "";
      rows += "<tr class='" + cls + "'>" +
        "<td>" + c.code + "</td>" +
        "<td>" + c.title + "</td>" +
        "<td>" + c.credits + "</td>" +
        "<td>" + c.grade + "</td>" +
        "</tr>";
    }

    var cum = cumulative(terms.slice(0, i + 1));

    html += "<div class='term'>" +
      "<h3>" + term.name + "</h3>" +
      "<table>" +
      "<thead><tr><th>Code</th><th>Course</th><th>Credits</th><th>Grade</th></tr></thead>" +
      "<tbody>" + rows + "</tbody>" +
      "</table>" +
      "<p class='term-info'>Hours: " + hours +
      " | Term GPA: " + termGpa(term.courses).toFixed(2) +
      " | Cumulative GPA: " + cum.gpa.toFixed(2) + "</p>" +
      "</div>";
  }

  document.getElementById("history").innerHTML = html;
}

function fillTermFilter() {
  var select = document.getElementById("termFilter");
  var html = "<option value='all'>All terms</option>";
  for (var i = 0; i < terms.length; i++) {
    html += "<option value='" + i + "'>" + terms[i].name + "</option>";
  }
  select.innerHTML = html;
  select.onchange = showHistory;
}

// ----- تشغيل -----
showSummary();
showCurrentCourses();
fillTermFilter();
showHistory();