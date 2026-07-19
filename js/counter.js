/* ==========================================================
   COUNTER.JS
   Divyanshu Ventures
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const counters = document.querySelectorAll(".counter");

    if (!counters.length) return;

    const animateCounter = (counter) => {

        const target = parseInt(counter.dataset.target, 10);

        if (isNaN(target)) return;

        const hasPlus = counter.textContent.includes("+");
        const hasPercent = counter.textContent.includes("%");

        let current = 0;

        const duration = 1800;
        const stepTime = Math.max(15, Math.floor(duration / target));

        const timer = setInterval(() => {

            current++;

            if (current >= target) {

                current = target;

                clearInterval(timer);

            }

            let value = current.toString();

            if (hasPlus) {

                value += "+";

            }

            if (hasPercent) {

                value += "%";

            }

            counter.textContent = value;

        }, stepTime);

    };



    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                animateCounter(entry.target);

                observer.unobserve(entry.target);

            }

        });

    }, {

        threshold: 0.5

    });



    counters.forEach(counter => {

        observer.observe(counter);

    });

});