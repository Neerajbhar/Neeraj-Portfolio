/* =========================
   MOBILE NAVIGATION
========================= */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn?.addEventListener("click", () => {
    // Opens/closes the mobile navigation menu.
    navLinks?.classList.toggle("active");
    const isOpen = navLinks?.classList.contains("active");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        // Close the menu after a mobile navigation link is selected.
        navLinks?.classList.remove("active");
        menuBtn?.setAttribute("aria-expanded", "false");
    });
});

/* =========================
   DARK / LIGHT THEME
========================= */
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

function applyTheme(theme) {
    // Changes the page theme and remembers the user's choice.
    root.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);

    if (themeToggle) {
        themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
        themeToggle.setAttribute(
            "aria-label",
            theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
        );
        themeToggle.title = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
    }
}

const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
applyTheme(savedTheme);

themeToggle?.addEventListener("click", () => {
    // Toggles between dark and light mode.
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
});

/* =========================
   TYPING EFFECT
========================= */
const typingElement = document.getElementById("typing-text");
const typingTexts = [
    "Full Stack Developer",
    "Java Developer",
    "MERN Stack Developer",
    "Flutter Developer",
    "Cybersecurity Enthusiast"
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    // Creates the rotating typing animation in the hero section.
    if (!typingElement) return;

    const currentText = typingTexts[textIndex];
    charIndex += isDeleting ? -1 : 1;
    typingElement.textContent = currentText.substring(0, charIndex);

    let speed = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        speed = 1500;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % typingTexts.length;
        speed = 350;
    }

    setTimeout(typeEffect, speed);
}
typeEffect();

/* =========================
   ACTIVE NAVIGATION
========================= */
const sections = document.querySelectorAll("main section");
const navItems = document.querySelectorAll(".nav-links a");

function updateActiveNav() {
    // Highlights the navigation item for the section currently on screen.
    let current = "home";

    sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 180) {
            current = section.id;
        }
    });

    navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
}
window.addEventListener("scroll", updateActiveNav, { passive: true });
updateActiveNav();

/* =========================
   NAVBAR SCROLL EFFECT
========================= */
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
    // Adds a stronger navbar background after the user starts scrolling.
    if (!navbar) return;
    navbar.style.background = window.scrollY > 40
        ? "color-mix(in srgb, var(--bg) 96%, transparent)"
        : "color-mix(in srgb, var(--bg) 84%, transparent)";
}, { passive: true });

/* =========================
   SMOOTH SCROLL
========================= */
document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        // Smoothly scrolls to an internal section instead of jumping.
        const target = document.querySelector(link.getAttribute("href"));
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
});

/* =========================
   CURRENT YEAR
========================= */
const yearElement = document.getElementById("currentYear");
if (yearElement) {
    // Keeps the footer year automatically up to date.
    yearElement.textContent = new Date().getFullYear();
}


/* =========================
   EMAILJS CONTACT FORM
========================= */
// Replace these three values with the IDs from your EmailJS dashboard.
const EMAILJS_PUBLIC_KEY = "vj-1UyI2wWm3GDIhi";
const EMAILJS_SERVICE_ID = "service_2z0xuo3";
const EMAILJS_TEMPLATE_ID = "template_f2m7u3d";

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const messageTime = document.getElementById("messageTime");

// Initializes EmailJS once the browser SDK is loaded.
if (typeof emailjs !== "undefined") {
    emailjs.init({
        publicKey: EMAILJS_PUBLIC_KEY,
        // Helps reduce accidental repeated submissions.
        limitRate: { id: "portfolio-contact", throttle: 10000 }
    });
}

contactForm?.addEventListener("submit", async (event) => {
    // Stops the browser from refreshing the page and sends the form through EmailJS.
    event.preventDefault();

    // Ignore obvious bot submissions caught by the hidden honeypot field.
    const honeypot = contactForm.querySelector('input[name="website"]');
    if (honeypot?.value) return;

    const submitButton = contactForm.querySelector(".send-btn");
    const originalButtonText = submitButton?.innerHTML;

    // Adds the current date/time to the email template.
    if (messageTime) {
        messageTime.value = new Date().toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short"
        });
    }

    if (EMAILJS_PUBLIC_KEY === "YOUR_PUBLIC_KEY" ||
        EMAILJS_SERVICE_ID === "YOUR_SERVICE_ID" ||
        EMAILJS_TEMPLATE_ID === "YOUR_TEMPLATE_ID") {
        if (formStatus) {
            formStatus.textContent = "EmailJS is not configured yet. Add your Public Key, Service ID and Template ID in js/script.js.";
        }
        return;
    }

    if (submitButton) {
        submitButton.disabled = true;
        submitButton.innerHTML = "Sending…";
    }
    if (formStatus) formStatus.textContent = "Sending your message…";

    try {
        await emailjs.sendForm(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            contactForm
        );

        // Clears the form after EmailJS confirms successful delivery.
        contactForm.reset();
        if (formStatus) {
            formStatus.textContent = "Message sent successfully! I'll get back to you soon.";
        }
    } catch (error) {
        // Shows a useful message instead of silently failing.
        console.error("EmailJS error:", error);
        if (formStatus) {
            formStatus.textContent = "Sorry, your message could not be sent. Please try again or email me directly.";
        }
    } finally {
        if (submitButton) {
            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonText || "Send Message ➤";
        }
    }
});
