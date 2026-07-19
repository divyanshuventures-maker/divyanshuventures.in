/* ==========================================================
   MAIN.JS
   Divyanshu Ventures
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       Smooth Scroll for Anchor Links
    ========================================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth",
                block: "start"

            });

        });

    });



    /* ==========================================
       Scroll Reveal
    ========================================== */

    const revealElements = document.querySelectorAll(

        ".business-card, .service-card, .highlight-card, .why-card, .process-box, .about-wrapper, .industry-grid"

    );

    const revealObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                revealObserver.unobserve(entry.target);

            }

        });

    }, {

        threshold: 0.15

    });

    revealElements.forEach(el => {

        el.classList.add("reveal");

        revealObserver.observe(el);

    });



    /* ==========================================
       Back To Top Button
    ========================================== */

    const topBtn = document.createElement("button");

    topBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';

    topBtn.className = "back-to-top";

    document.body.appendChild(topBtn);



    Object.assign(topBtn.style, {

        position: "fixed",

        right: "25px",

        bottom: "25px",

        width: "50px",

        height: "50px",

        borderRadius: "50%",

        border: "none",

        background: "#0B2343",

        color: "#ffffff",

        fontSize: "18px",

        cursor: "pointer",

        display: "none",

        zIndex: "9999",

        boxShadow: "0 10px 25px rgba(0,0,0,.15)",

        transition: "all .3s ease"

    });



    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            topBtn.style.display = "block";

        } else {

            topBtn.style.display = "none";

        }

    });



    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });



    /* ==========================================
       Image Fade-In
    ========================================== */

    document.querySelectorAll("img").forEach(img => {

        img.style.opacity = "0";

        img.style.transition = "opacity .6s ease";



        if (img.complete) {

            img.style.opacity = "1";

        } else {

            img.onload = () => {

                img.style.opacity = "1";

            };

        }

    });



    /* ==========================================
       Current Year
    ========================================== */

    const yearElement = document.querySelector(".current-year");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }

});