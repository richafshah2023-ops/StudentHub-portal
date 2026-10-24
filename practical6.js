
const PAGE_SIZE = 5;

const state = {
    students: [],
    events: [],
    faqs: [],
    studentPage: 1,
    eventPage: 1,
    faqPage: 1
};

async function loadJSON(file, statusId) {
    const status = document.getElementById(statusId);

    try {
        const response = await fetch("data/" + file);

        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }

        return await response.json();
    } catch (error) {
        status.textContent = "Could not load data. Run this project using a local server and check the JSON file path.";
        console.error("Error loading " + file, error);
        return null;
    }
}

function renderPagination(containerId, total, currentPage, changePage) {
    const container = document.getElementById(containerId);
    container.replaceChildren();

    const pages = Math.ceil(total / PAGE_SIZE);

    if (pages <= 1) return;

    for (let page = 1; page <= pages; page++) {
        const button = document.createElement("button");
        button.textContent = page;
        button.disabled = page === currentPage;

        button.addEventListener("click", function () {
            changePage(page);
        });

        container.appendChild(button);
    }
}

function renderStudents() {
    const query = document.getElementById("studentSearch").value.toLowerCase();
    const course = document.getElementById("courseFilter").value;
    const sort = document.getElementById("studentSort").value;

    let records = state.students.filter(function (student) {
        const text = (student.name + " " + student.email + " " + student.course).toLowerCase();

        return text.includes(query) &&
            (!course || student.course === course);
    });

    records.sort(function (a, b) {
        if (sort === "name-desc") return b.name.localeCompare(a.name);
        if (sort === "year") return a.year - b.year;
        return a.name.localeCompare(b.name);
    });

    const totalPages = Math.max(1, Math.ceil(records.length / PAGE_SIZE));
    state.studentPage = Math.min(state.studentPage, totalPages);

    const start = (state.studentPage - 1) * PAGE_SIZE;
    const pageRecords = records.slice(start, start + PAGE_SIZE);
    const list = document.getElementById("studentList");

    list.replaceChildren();

    pageRecords.forEach(function (student) {
        const card = document.createElement("article");
        card.className = "data-card";

        const title = document.createElement("h3");
        title.textContent = student.name;

        const email = document.createElement("p");
        email.textContent = "Email: " + student.email;

        const courseText = document.createElement("p");
        courseText.textContent = "Course: " + student.course;

        const year = document.createElement("p");
        year.textContent = "Year: " + student.year;

        card.append(title, email, courseText, year);
        list.appendChild(card);
    });

    document.getElementById("studentStatus").textContent =
        records.length + " student record(s) found.";

    renderPagination("studentPagination", records.length, state.studentPage, function (page) {
        state.studentPage = page;
        renderStudents();
    });
}

function renderEvents() {
    const query = document.getElementById("eventSearch").value.toLowerCase();
    const category = document.getElementById("eventCategory").value;

    const records = state.events.filter(function (event) {
        return (event.title + " " + event.description).toLowerCase().includes(query) &&
            (!category || event.category === category);
    });

    const totalPages = Math.max(1, Math.ceil(records.length / PAGE_SIZE));
    state.eventPage = Math.min(state.eventPage, totalPages);

    const start = (state.eventPage - 1) * PAGE_SIZE;
    const pageRecords = records.slice(start, start + PAGE_SIZE);
    const list = document.getElementById("eventList");

    list.replaceChildren();

    pageRecords.forEach(function (event) {
        const card = document.createElement("article");
        card.className = "data-card";

        const title = document.createElement("h3");
        title.textContent = event.title;

        const categoryText = document.createElement("p");
        categoryText.textContent = "Category: " + event.category;

        const date = document.createElement("p");
        date.textContent = "Date: " + event.date;

        const description = document.createElement("p");
        description.textContent = event.description;

        card.append(title, categoryText, date, description);
        list.appendChild(card);
    });

    document.getElementById("eventStatus").textContent =
        records.length + " event(s) found.";

    renderPagination("eventPagination", records.length, state.eventPage, function (page) {
        state.eventPage = page;
        renderEvents();
    });
}

function renderFAQs() {
    const query = document.getElementById("faqSearch").value.toLowerCase();

    const records = state.faqs.filter(function (faq) {
        return (faq.question + " " + faq.answer).toLowerCase().includes(query);
    });

    const totalPages = Math.max(1, Math.ceil(records.length / PAGE_SIZE));
    state.faqPage = Math.min(state.faqPage, totalPages);

    const start = (state.faqPage - 1) * PAGE_SIZE;
    const pageRecords = records.slice(start, start + PAGE_SIZE);
    const list = document.getElementById("faqList");

    list.replaceChildren();

    pageRecords.forEach(function (faq) {
        const item = document.createElement("details");
        item.className = "faq-item";

        const question = document.createElement("summary");
        question.textContent = faq.question;

        const answer = document.createElement("p");
        answer.textContent = faq.answer;

        item.append(question, answer);
        list.appendChild(item);
    });

    document.getElementById("faqStatus").textContent =
        records.length + " FAQ(s) found.";

    renderPagination("faqPagination", records.length, state.faqPage, function (page) {
        state.faqPage = page;
        renderFAQs();
    });
}

// Search, filter and sorting events
document.getElementById("studentSearch").addEventListener("input", function () {
    state.studentPage = 1;
    renderStudents();
});

document.getElementById("courseFilter").addEventListener("change", function () {
    state.studentPage = 1;
    renderStudents();
});

document.getElementById("studentSort").addEventListener("change", function () {
    state.studentPage = 1;
    renderStudents();
});

document.getElementById("eventSearch").addEventListener("input", function () {
    state.eventPage = 1;
    renderEvents();
});

document.getElementById("eventCategory").addEventListener("change", function () {
    state.eventPage = 1;
    renderEvents();
});

document.getElementById("faqSearch").addEventListener("input", function () {
    state.faqPage = 1;
    renderFAQs();
});

// Fetch the three datasets
async function initialize() {
    const [students, events, faqs] = await Promise.all([
        loadJSON("students.json", "studentStatus"),
        loadJSON("events.json", "eventStatus"),
        loadJSON("faqs.json", "faqStatus")
    ]);

    if (students) {
        state.students = students;
        renderStudents();
    }

    if (events) {
        state.events = events;
        renderEvents();
    }

    if (faqs) {
        state.faqs = faqs;
        renderFAQs();
    }
}

initialize();
