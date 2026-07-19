/* ==========================================================
   ANIMATION.JS
   Divyanshu Ventures
   Premium Animation Engine
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // Enable JavaScript mode
    document.documentElement.classList.add("js");

    /* ======================================================
       REVEAL ON SCROLL
    ====================================================== */

    const revealElements = document.querySelectorAll(".reveal");

    // Fallback for older browsers
    if (!("IntersectionObserver" in window)) {

        revealElements.forEach(el => {
            el.classList.add("active");
        });

        return;
    }

    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const element = entry.target;

            // Optional delay
            const delay = element.dataset.delay;

            if (delay) {
                element.style.transitionDelay = delay + "ms";
            }

            element.classList.add("active");

            observer.unobserve(element);

        });

    }, {

        threshold: 0.15,
        rootMargin: "0px 0px -80px 0px"

    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    /* ======================================================
       COUNTER ANIMATION
    ====================================================== */

    const counters = document.querySelectorAll("[data-counter]");

    if (counters.length) {

        const counterObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const counter = entry.target;

                const target = parseInt(counter.dataset.counter);

                animateCounter(counter, target);

                observer.unobserve(counter);

            });

        }, {

            threshold: 0.5

        });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });

    }

    function animateCounter(element, target) {

        let current = 0;

        const duration = 1800;

        const increment = Math.max(1, Math.ceil(target / (duration / 16)));

        function update() {

            current += increment;

            if (current >= target) {

                element.textContent = target;

                return;

            }

            element.textContent = current;

            requestAnimationFrame(update);

        }

        update();

    }

    /* ======================================================
       FLOATING ELEMENTS
    ====================================================== */

    document.querySelectorAll(".float").forEach((element, index) => {

        element.style.animationDelay = `${index * 0.3}s`;

    });

    /* ======================================================
       PULSE ELEMENTS
    ====================================================== */

    document.querySelectorAll(".pulse").forEach((element, index) => {

        element.style.animationDelay = `${index * 0.2}s`;

    });

    /* ======================================================
       IMAGE HOVER EFFECT
    ====================================================== */

    document.querySelectorAll(".image-hover img").forEach(image => {

        image.addEventListener("mouseenter", () => {

            image.style.transform = "scale(1.05)";

        });

        image.addEventListener("mouseleave", () => {

            image.style.transform = "scale(1)";

        });

    });

    /* ======================================================
       CARD HOVER ELEVATION
    ====================================================== */

    const cards = document.querySelectorAll(
        ".business-card, .value-card, .industry-card, .card"
    );

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-10px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0)";

        });

    });

    /* ======================================================
       BUTTON RIPPLE (Mouse Position)
    ====================================================== */

    document.querySelectorAll(".btn-primary, .btn-secondary").forEach(button => {

        button.addEventListener("mousemove", function(e) {

            const rect = this.getBoundingClientRect();

            const x = e.clientX - rect.left;

            const y = e.clientY - rect.top;

            this.style.setProperty("--x", `${x}px`);
            this.style.setProperty("--y", `${y}px`);

        });

    });

});