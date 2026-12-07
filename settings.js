
// ========== MOCK DATA ==========

const defaultSections = [
    {
        id: "CS101-01",
        course: "Introduction to Programming",
        instructor: "Dr. James Wilson",
        capacity: 30
    },
    {
        id: "CS102-02",
        course: "Data Structures",
        instructor: "Dr. Sarah Miller",
        capacity: 30
    },
    {
        id: "CS201-01",
        course: "Database Systems",
        instructor: "Dr. Michael Brown",
        capacity: 30
    },
    {
        id: "CS202-03",
        course: "Web Development",
        instructor: "Dr. Emily Davis",
        capacity: 30
    },
    {
        id: "CS301-01",
        course: "Computer Networks",
        instructor: "Dr. Robert Wilson",
        capacity: 30
    },
    {
        id: "CS302-02",
        course: "Cyber Security",
        instructor: "Dr. David Smith",
        capacity: 30
    }
];

// ========== LOAD SAVED DATA ==========

function loadSections() {
    try {
        const saved = localStorage.getItem("sectionsData");
        if (!saved) return defaultSections;

        const parsed = JSON.parse(saved);

        if (
            !Array.isArray(parsed) ||
            parsed.length !== defaultSections.length ||
            parsed.some((item, index) =>
                item.id !== defaultSections[index].id ||
                !Number.isInteger(item.capacity) ||
                item.capacity < 1 ||
                item.capacity > 500
            )
        ) {
            return defaultSections;
        }

        return parsed;
    } catch (error) {
        return defaultSections;
    }
}

let sections = loadSections();

let registrationOpen = (() => {
    try {
        const saved = localStorage.getItem("registrationOpen");
        return saved === null ? true : saved === "true";
    } catch (error) {
        return true;
    }
})();

// ========== ELEMENTS ==========

const table = document.getElementById("sectionsTable");
const registrationToggle = document.getElementById("registrationToggle");
const registrationStatus = document.getElementById("registrationStatus");
const registrationDescription = document.getElementById("registrationDescription");
const statusDot = document.getElementById("statusDot");

const totalSections = document.getElementById("totalSections");
const totalCapacity = document.getElementById("totalCapacity");
const availableSections = document.getElementById("availableSections");

const saveButton = document.getElementById("saveChanges");
const successMessage = document.getElementById("successMessage");
const searchInput = document.getElementById("searchInput");
const changeMessage = document.getElementById("changeMessage");

// ========== RENDER TABLE ==========

function renderSections(filter = "") {

    table.innerHTML = "";

    const filteredSections = sections.filter(section => {
        const searchText = (
            section.id + " " +
            section.course + " " +
            section.instructor
        ).toLowerCase();

        return searchText.includes(filter.toLowerCase());
    });

    if (filteredSections.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center; color:var(--muted)">
                    No sections found.
                </td>
            </tr>
        `;
    }

    filteredSections.forEach(section => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <span class="section-id">${section.id}</span>
            </td>

            <td>
                <span class="course-name">${section.course}</span>
            </td>

            <td>
                <span class="instructor">${section.instructor}</span>
            </td>

            <td>
                <span class="current-capacity">${section.capacity} Seats</span>
            </td>

            <td>
                <input
                    type="number"
                    class="capacity-input"
                    data-id="${section.id}"
                    value="${section.capacity}"
                    min="1"
                    max="500"
                    aria-label="New capacity for ${section.id}"
                >
            </td>
        `;

        table.appendChild(row);
    });

    updateSummary();
}

// ========== UPDATE SUMMARY ==========

function updateSummary() {

    const total = sections.reduce(
        (sum, section) => sum + section.capacity, 0
    );

    totalSections.textContent = sections.length;
    totalCapacity.textContent = total;

    availableSections.textContent = sections.filter(
        section => section.capacity > 0
    ).length;
}

// ========== REGISTRATION CONTROL ==========

function updateRegistrationStatus() {

    registrationToggle.checked = registrationOpen;

    if (registrationOpen) {

        registrationStatus.textContent = "Registration is Open";

        registrationDescription.textContent =
            "Students can currently register for courses.";

        statusDot.classList.remove("closed");

    } else {

        registrationStatus.textContent = "Registration is Closed";

        registrationDescription.textContent =
            "Students cannot register for courses at the moment.";

        statusDot.classList.add("closed");
    }
}

registrationToggle.addEventListener("change", function () {

    registrationOpen = this.checked;

    try {
        localStorage.setItem(
            "registrationOpen",
            registrationOpen
        );

        updateRegistrationStatus();
        showSuccess(
            registrationOpen
                ? "✓ Registration has been opened successfully!"
                : "✓ Registration has been closed successfully!"
        );

    } catch (error) {
        alert("Unable to save registration settings in this browser.");
    }
});

// ========== SAVE CAPACITY CHANGES ==========

saveButton.addEventListener("click", function () {

    const inputs = table.querySelectorAll(".capacity-input");

    let valid = true;
    const newCapacities = {};

    inputs.forEach(input => {

        const value = Number(input.value);

        if (
            input.value.trim() === "" ||
            !Number.isInteger(value) ||
            value < 1 ||
            value > 500
        ) {
            input.classList.add("invalid");
            valid = false;
        } else {
            input.classList.remove("invalid");
            newCapacities[input.dataset.id] = value;
        }

    });

    if (!valid) {
        changeMessage.textContent =
            "Please enter a whole number between 1 and 500.";
        return;
    }

    const updatedSections = sections.map(section => {

        if (Object.hasOwn(newCapacities, section.id)) {
            return {
                ...section,
                capacity: newCapacities[section.id]
            };
        }

        return section;
    });

    try {
        localStorage.setItem(
            "sectionsData",
            JSON.stringify(updatedSections)
        );

        sections = updatedSections;

        renderSections(searchInput.value);

        changeMessage.textContent =
            "All capacity changes have been saved.";

        showSuccess("✓ Section capacities updated successfully!");

    } catch (error) {
        alert("Unable to save changes in this browser.");
    }
});

// ========== SEARCH SECTIONS ==========

searchInput.addEventListener("input", function () {
    renderSections(this.value);
});

// ========== SUCCESS MESSAGE ==========

function showSuccess(message) {

    successMessage.textContent = message;
    successMessage.classList.add("show");

    setTimeout(() => {
        successMessage.classList.remove("show");
    }, 3000);
}

// ========== INITIALIZE PAGE ==========

renderSections();
updateRegistrationStatus();
