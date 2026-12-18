/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeLabel = document.getElementById("theme-label");

function setTheme(theme) {
    const isLight = theme === "light";
    document.body.dataset.theme = isLight ? "light" : "dark";
    themeIcon.textContent = isLight ? "☾" : "☼";
    themeLabel.textContent = isLight ? "Dark mode" : "Light mode";
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
    themeToggle.setAttribute("title", isLight ? "Switch to dark theme" : "Switch to light theme");
    themeToggle.setAttribute("aria-pressed", String(isLight));
    document.querySelector('meta[name="theme-color"]').setAttribute("content", isLight ? "#f3f5f7" : "#050607");
}

let savedTheme = "light";
try {
    savedTheme = localStorage.getItem("portfolio-theme-v4") || "light";
} catch (error) {
    // Theme switching still works when browser storage is unavailable.
}
setTheme(savedTheme);

themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.dataset.theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    try {
        localStorage.setItem("portfolio-theme-v4", nextTheme);
    } catch (error) {
        // Keep the selected theme for this page even without persistent storage.
    }
});

menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// Close the mobile menu when a navigation link is clicked.

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation menu");

    });

});


// Close the menu if the user clicks outside the navigation.

document.addEventListener("click", (event) => {

    const clickedInsideMenu = navMenu.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {

        navMenu.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

    }

});

// Allow keyboard users to close the mobile menu with Escape.
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && navMenu.classList.contains("open")) {

        navMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        menuToggle.focus();

    }

});


/* =========================================
   2. SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if ("IntersectionObserver" in window && !prefersReducedMotion) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach((element) => {

        element.classList.add("show");

    });

}



/* =========================================
   3. ACTIVE NAVIGATION LINK
========================================= */

const sections = document.querySelectorAll("main section[id]");

function updateActiveNavigation() {

    let currentSection = "home";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });


    navLinks.forEach((link) => {

        link.classList.remove("active");
        link.removeAttribute("aria-current");

        if (link.getAttribute("href") === `#${currentSection}`) {

            link.classList.add("active");
            link.setAttribute("aria-current", "location");

        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);
updateActiveNavigation();



/* =========================================
   4. BACK TO TOP BUTTON
========================================= */

const backToTopButton = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backToTopButton.classList.add("visible");

    } else {

        backToTopButton.classList.remove("visible");

    }

});


backToTopButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
    });

});



/* =========================================
   5. HERO TYPING ANIMATION
========================================= */

const typingText = document.getElementById("typing-text");

const roles = [
    "Future Full-Stack Developer",
    "Always Learning",
    "Building Web Experiences"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;


function typeRole() {

    if (prefersReducedMotion) {

        typingText.textContent = roles[0];

        return;

    }

    const currentRole = roles[roleIndex];

    if (deleting) {

        characterIndex--;

    } else {

        characterIndex++;

    }


    typingText.textContent = currentRole.substring(
        0,
        characterIndex
    );


    let typingSpeed = deleting ? 45 : 85;


    if (!deleting && characterIndex === currentRole.length) {

        deleting = true;

        typingSpeed = 1800;

    } else if (deleting && characterIndex === 0) {

        deleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        typingSpeed = 400;

    }


    setTimeout(typeRole, typingSpeed);

}


typeRole();



/* =========================================
   6. CONTACT FORM VALIDATION
========================================= */

const contactForm = document.getElementById("contact-form");

const formStatus = document.getElementById("form-status");
const submitButton = contactForm.querySelector('button[type="submit"]');
const submitButtonLabel = submitButton.innerHTML;
const contactPageUrl = document.getElementById("contact-page-url");
const contactReplyTo = document.getElementById("contact-replyto");

if (window.location.protocol === "http:" || window.location.protocol === "https:") {
    const pageUrl = new URL(window.location.href);
    pageUrl.search = "";
    pageUrl.hash = "";
    contactPageUrl.value = pageUrl.toString();
}


const formFields = {

    name: document.getElementById("name"),

    email: document.getElementById("email"),

    subject: document.getElementById("subject"),

    message: document.getElementById("message")

};


const errorElements = {

    name: document.getElementById("name-error"),

    email: document.getElementById("email-error"),

    subject: document.getElementById("subject-error"),

    message: document.getElementById("message-error")

};


function showError(fieldName, message) {

    errorElements[fieldName].textContent = message;

    formFields[fieldName].classList.add("input-error");
    formFields[fieldName].setAttribute("aria-invalid", "true");

}


function clearError(fieldName) {

    errorElements[fieldName].textContent = "";

    formFields[fieldName].classList.remove("input-error");
    formFields[fieldName].setAttribute("aria-invalid", "false");

}


function validateName() {

    const name = formFields.name.value.trim();

    if (name.length < 2) {

        showError("name", "Please enter your name.");

        return false;

    }

    clearError("name");

    return true;

}


function validateEmail() {

    const email = formFields.email.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        showError("email", "Please enter a valid email address.");

        return false;

    }

    clearError("email");

    return true;

}


function validateSubject() {

    const subject = formFields.subject.value.trim();

    if (subject.length < 3) {

        showError("subject", "Please enter a subject.");

        return false;

    }

    clearError("subject");

    return true;

}


function validateMessage() {

    const message = formFields.message.value.trim();

    if (message.length < 10) {

        showError("message", "Message must contain at least 10 characters.");

        return false;

    }

    clearError("message");

    return true;

}


// Validate individual fields when the visitor leaves them.

formFields.name.addEventListener("blur", validateName);

formFields.email.addEventListener("blur", validateEmail);

formFields.subject.addEventListener("blur", validateSubject);

formFields.message.addEventListener("blur", validateMessage);


// Clear an error when the visitor starts correcting a field.

Object.keys(formFields).forEach((fieldName) => {

    formFields[fieldName].addEventListener("input", () => {

        clearError(fieldName);

        formStatus.textContent =
            "Your message will be sent to Ahmad when you submit the form.";

        formStatus.className = "form-status";

    });

});


// Validate the complete form when the visitor submits it.

contactForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const isNameValid = validateName();

    const isEmailValid = validateEmail();

    const isSubjectValid = validateSubject();

    const isMessageValid = validateMessage();


    const isFormValid =
        isNameValid &&
        isEmailValid &&
        isSubjectValid &&
        isMessageValid;


    if (isFormValid) {

        if (window.location.protocol === "file:") {
            formStatus.textContent =
                "This local file preview cannot send the form. Open the published HTTPS portfolio to send your message.";
            formStatus.className = "form-status error";
            return;
        }

        contactReplyTo.value = formFields.email.value.trim();
        formStatus.textContent = "Sending your message…";
        formStatus.className = "form-status success";
        submitButton.disabled = true;
        submitButton.textContent = "Sending…";

        const controller = new AbortController();
        // FormSubmit can be slow to answer; allow enough time before reporting a timeout.
        const timeoutId = window.setTimeout(() => controller.abort(), 60000);

        try {
            const formData = Object.fromEntries(new FormData(contactForm).entries());
            const response = await fetch("https://formsubmit.co/ajax/ahmadkhan295ak@gmail.com", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(formData),
                signal: controller.signal
            });

            let result;
            try {
                result = await response.json();
            } catch {
                throw new Error(`Email service returned an unreadable response (HTTP ${response.status}).`);
            }

            if (!response.ok || result.success === false || result.success === "false") {
                throw new Error(result.message || `Email service rejected the message (HTTP ${response.status}).`);
            }

            contactForm.reset();
            formStatus.textContent = "Message sent. Thank you for reaching out!";
            formStatus.className = "form-status success";
        } catch (error) {
            let reason = error.message;
            if (error.name === "AbortError") {
                reason = "The email service took too long to respond. Please try again in a moment.";
            } else if (error instanceof TypeError) {
                reason = "The browser could not connect to the email service. Check your connection or try disabling a network blocker.";
            }

            const activationRequired = reason.toLowerCase().includes("activation");
            formStatus.textContent = activationRequired
                ? `${reason} Check ahmadkhan295ak@gmail.com for FormSubmit’s “Activate Form” email, then try again.`
                : `Your message was not sent: ${reason} You can also email ahmadkhan295ak@gmail.com directly.`;
            formStatus.className = "form-status error";
            console.error("Portfolio contact form submission failed:", error);
        } finally {
            window.clearTimeout(timeoutId);
            submitButton.disabled = false;
            submitButton.innerHTML = submitButtonLabel;
        }

    } else {

        formStatus.textContent =
            "Please correct the highlighted fields and try again.";

        formStatus.className = "form-status error";

    }

});



/* =========================================
   7. AUTOMATIC FOOTER YEAR
========================================= */

const currentYear = document.getElementById("current-year");

currentYear.textContent = new Date().getFullYear();
