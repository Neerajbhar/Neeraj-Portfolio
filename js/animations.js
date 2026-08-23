/* =========================================
   SCROLL REVEAL ANIMATIONS
========================================= */

/*
    Uses the browser's native IntersectionObserver
    instead of an external animation dependency.
*/

const animatedElements = document.querySelectorAll(
    ".section-label, .section-title, .about-text, " +
    ".skill-panel, .project-card, .timeline-item, " +
    ".certificate-card, .contact-info, .contact-form"
);

const prefersReducedMotion =
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


/* Add a hidden/reveal class only when animations are allowed. */
if (!prefersReducedMotion) {

    animatedElements.forEach((element) => {

        element.classList.add("reveal-on-scroll");

    });


    const observer =
        new IntersectionObserver(
            (entries, observerInstance) => {

                entries.forEach((entry) => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "is-visible"
                        );

                        observerInstance.unobserve(
                            entry.target
                        );
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -50px 0px"
            }
        );


    animatedElements.forEach((element) => {

        observer.observe(element);

    });


    /* Stagger cards for a more polished reveal. */
    document
        .querySelectorAll(
            ".skills-grid, .projects-grid, " +
            ".certifications-grid, .contact-layout"
        )
        .forEach((grid) => {

            [...grid.children]
                .forEach((child, index) => {

                    child.style.setProperty(
                        "--delay",
                        `${index * 80}ms`
                    );
                });
        });
}

/* =========================================
   SCROLL PROGRESS BAR
========================================= */
const scrollProgress = document.getElementById("scrollProgress");

function updateScrollProgress() {
    // Fills the top progress bar based on how far the page has scrolled.
    if (!scrollProgress) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${percent}%`;
}
window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

/* =========================================
   CURSOR SPOTLIGHT
========================================= */
const cursorGlow = document.getElementById("cursorGlow");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (cursorGlow && finePointer && !prefersReducedMotion) {
    window.addEventListener("mousemove", (event) => {
        // Moves the ambient glow to follow the cursor.
        cursorGlow.style.setProperty("--mx", `${event.clientX}px`);
        cursorGlow.style.setProperty("--my", `${event.clientY}px`);
    }, { passive: true });
}

/* =========================================
   3D CARD TILT (project + certificate cards)
========================================= */
if (finePointer && !prefersReducedMotion) {
    document.querySelectorAll(".project-card, .certificate-card").forEach((card) => {

        card.addEventListener("mousemove", (event) => {
            // Tilts the card toward the cursor for a subtle 3D feel.
            const rect = card.getBoundingClientRect();
            const relX = (event.clientX - rect.left) / rect.width - 0.5;
            const relY = (event.clientY - rect.top) / rect.height - 0.5;
            const rotateX = (relY * -8).toFixed(2);
            const rotateY = (relX * 10).toFixed(2);
            card.style.transform =
                `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-9px)`;
        });

        card.addEventListener("mouseleave", () => {
            // Returns the card to its resting position.
            card.style.transform = "";
        });
    });

    /* =========================================
       MAGNETIC BUTTONS
    ========================================= */
    document.querySelectorAll(".btn, .send-btn").forEach((btn) => {

        btn.addEventListener("mousemove", (event) => {
            // Nudges the button slightly toward the cursor.
            const rect = btn.getBoundingClientRect();
            const x = (event.clientX - rect.left - rect.width / 2) * 0.22;
            const y = (event.clientY - rect.top - rect.height / 2) * 0.35;
            btn.style.transform = `translate(${x}px, ${y}px)`;
        });

        btn.addEventListener("mouseleave", () => {
            // Springs the button back to place.
            btn.style.transform = "";
        });
    });
}

/* =========================================
   PROFILE CARD PARALLAX TILT
========================================= */
const profileCard = document.querySelector(".profile-card");
const heroVisual = document.querySelector(".hero-visual");

if (profileCard && heroVisual && window.matchMedia("(hover: hover) and (pointer: fine)").matches && !prefersReducedMotion) {
    heroVisual.addEventListener("mousemove", (event) => {
        // Tilts the whole card toward the cursor for a subtle depth effect.
        const rect = heroVisual.getBoundingClientRect();
        const relX = (event.clientX - rect.left) / rect.width - 0.5;
        const relY = (event.clientY - rect.top) / rect.height - 0.5;

        profileCard.style.transform =
            `perspective(1000px) rotateX(${(relY * -6).toFixed(2)}deg) rotateY(${(relX * 8).toFixed(2)}deg)`;
    });

    heroVisual.addEventListener("mouseleave", () => {
        // Resets the card to its resting position.
        profileCard.style.transform = "";
    });
}
