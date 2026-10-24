
const registrationForm = document.getElementById("registrationForm");

if (registrationForm) {
    const studentName = document.getElementById("studentName");
    const email = document.getElementById("email");
    const mobile = document.getElementById("mobile");
    const role = document.getElementById("role");
    const course = document.getElementById("course");
    const year = document.getElementById("year");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const terms = document.getElementById("terms");

    function showError(id, message) {
        document.getElementById(id).textContent = message;
    }

    function clearError(id) {
        showError(id, "");
    }

    function validateForm() {
        let valid = true;

        document.querySelectorAll(".error").forEach(function (item) {
            item.textContent = "";
        });

        document.getElementById("formMessage").textContent = "";

        if (!/^[A-Za-z ]{2,50}$/.test(studentName.value.trim())) {
            showError("studentNameError",
                "Enter a name using letters and spaces (at least 2 characters).");
            valid = false;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
            showError("emailError", "Enter a valid email address.");
            valid = false;
        }

        if (!/^[6-9]\d{9}$/.test(mobile.value.trim())) {
            showError("mobileError", "Enter a valid 10-digit Indian mobile number.");
            valid = false;
        }

        if (!role.value) {
            showError("roleError", "Please select a role.");
            valid = false;
        }

        if (!course.value) {
            showError("courseError", "Please select a course.");
            valid = false;
        }

        if (!year.value) {
            showError("yearError", "Please select your year.");
            valid = false;
        }

        if (!document.querySelector('input[name="gender"]:checked')) {
            showError("genderError", "Please select your gender.");
            valid = false;
        }

        if (password.value.length < 8 ||
            !/[A-Z]/.test(password.value) ||
            !/[a-z]/.test(password.value) ||
            !/[0-9]/.test(password.value)) {
            showError("passwordError",
                "Use at least 8 characters with uppercase, lowercase and a number.");
            valid = false;
        }

        if (confirmPassword.value !== password.value ||
            confirmPassword.value === "") {
            showError("confirmPasswordError", "Passwords do not match.");
            valid = false;
        }

        if (!terms.checked) {
            showError("termsError", "You must accept the terms.");
            valid = false;
        }

        return valid;
    }

    // Password strength meter
    password.addEventListener("input", function () {
        let score = 0;
        const value = password.value;

        if (value.length >= 8) score++;
        if (/[A-Z]/.test(value)) score++;
        if (/[a-z]/.test(value)) score++;
        if (/[0-9]/.test(value)) score++;
        if (/[^A-Za-z0-9]/.test(value)) score++;

        const bar = document.getElementById("strengthBar");
        const text = document.getElementById("strengthText");

        bar.style.width = (score * 20) + "%";

        const levels = [
            "Not entered", "Very weak", "Weak", "Fair", "Good", "Strong"
        ];

        text.textContent = "Password strength: " + levels[score];

        clearError("passwordError");
    });

    // Real-time error clearing
    [studentName, email, mobile, role, course, year,
     password, confirmPassword].forEach(function (field) {
        field.addEventListener("input", function () {
            const error = document.getElementById(field.id + "Error");
            if (error) error.textContent = "";
        });

        field.addEventListener("change", function () {
            const error = document.getElementById(field.id + "Error");
            if (error) error.textContent = "";
        });
    });

    document.querySelectorAll('input[name="gender"]').forEach(function (radio) {
        radio.addEventListener("change", function () {
            clearError("genderError");
        });
    });

    terms.addEventListener("change", function () {
        clearError("termsError");
    });

    registrationForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (validateForm()) {
            document.getElementById("formMessage").textContent =
                "Registration form validated successfully!";

            document.getElementById("formMessage").className = "success-message";
        } else {
            document.getElementById("formMessage").textContent =
                "Please correct the errors above.";

            document.getElementById("formMessage").className = "failure-message";
        }
    });
}
