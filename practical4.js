
/* PRACTICAL 4: JavaScript Interactivity */

// 1. HAMBURGER MENU
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
        const isOpen = mainNav.classList.toggle("menu-open");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });
}

// 2. NOTIFICATION BANNER
const noticeBanner = document.getElementById("noticeBanner");
const closeNotice = document.getElementById("closeNotice");

if (noticeBanner && closeNotice) {
    closeNotice.addEventListener("click", function () {
        noticeBanner.hidden = true;
    });
}

// 3. FAQ ACCORDION
document.querySelectorAll(".faq-question").forEach(function (question) {
    question.addEventListener("click", function () {
        const answer = question.nextElementSibling;
        const isOpen = question.getAttribute("aria-expanded") === "true";

        question.setAttribute("aria-expanded", String(!isOpen));
        answer.hidden = isOpen;
    });
});

// 4. CONTENT SLIDER
const slides = [
    {
        title: "Upcoming Events",
        text: "Discover workshops, seminars and college activities."
    },
    {
        title: "Student Community",
        text: "Connect with fellow students and participate in activities."
    },
    {
        title: "Learning Resources",
        text: "Explore useful resources for your studies."
    }
];

let currentSlide = 0;

const slideTitle = document.getElementById("slideTitle");
const slideText = document.getElementById("slideText");

function showSlide() {
    if (slideTitle && slideText) {
        slideTitle.textContent = slides[currentSlide].title;
        slideText.textContent = slides[currentSlide].text;
    }
}

const nextSlide = document.getElementById("nextSlide");
const prevSlide = document.getElementById("prevSlide");

if (nextSlide && prevSlide) {
    nextSlide.addEventListener("click", function () {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide();
    });

    prevSlide.addEventListener("click", function () {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide();
    });
}

// 5. MODAL POPUP
const infoModal = document.getElementById("infoModal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");

if (infoModal && openModal && closeModal) {
    openModal.addEventListener("click", function () {
        infoModal.hidden = false;
        closeModal.focus();
    });

    function hideModal() {
        infoModal.hidden = true;
        openModal.focus();
    }

    closeModal.addEventListener("click", hideModal);

    infoModal.addEventListener("click", function (event) {
        if (event.target === infoModal) {
            hideModal();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !infoModal.hidden) {
            hideModal();
        }
    });
}

// 6. LIGHT/DARK THEME WITH LOCAL STORAGE
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    const savedTheme = localStorage.getItem("studentHubTheme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
    }

    function updateThemeButton() {
        themeToggle.textContent =
            document.body.classList.contains("dark-theme")
                ? "Switch to Light Mode"
                : "Switch to Dark Mode";
    }

    updateThemeButton();

    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-theme");

        const theme = document.body.classList.contains("dark-theme")
            ? "dark"
            : "light";

        localStorage.setItem("studentHubTheme", theme);
        updateThemeButton();
    });
}
