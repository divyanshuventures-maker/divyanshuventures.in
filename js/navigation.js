/* ==========================================================
   NAVIGATION.JS
   Divyanshu Ventures
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");
    const header = document.getElementById("header");
    const navLinks = document.querySelectorAll(".nav-menu a");



    /* ==========================================
       Mobile Menu Toggle
    ========================================== */

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

            navMenu.classList.toggle("active");

            const icon = menuToggle.querySelector("i");

            if (navMenu.classList.contains("active")) {

                icon.classList.remove("fa-bars");
                icon.classList.add("fa-times");

            } else {

                icon.classList.remove("fa-times");
                icon.classList.add("fa-bars");

            }

        });

    }



    /* ==========================================
       Close Menu After Clicking Link
    ========================================== */

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");

            const icon = menuToggle.querySelector("i");

            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");

        });

    });



    /* ==========================================
       Sticky Header on Scroll
    ========================================== */

    window.addEventListener("scroll", () => {

        if (window.scrollY > 80) {

            header.style.background = "rgba(255,255,255,.98)";
            header.style.boxShadow = "0 8px 25px rgba(0,0,0,.08)";
            header.style.transition = ".3s";

        } else {

            header.style.background = "rgba(255,255,255,.92)";
            header.style.boxShadow = "0 2px 20px rgba(0,0,0,.05)";

        }

    });



    /* ==========================================
       Active Navigation Highlight
    ========================================== */

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    navLinks.forEach(link => {

        const href = link.getAttribute("href");

        if (href === currentPage) {

            link.classList.add("active");

        } else {

            link.classList.remove("active");

        }

    });



    /* ==========================================
       Close Mobile Menu on Resize
    ========================================== */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {

            navMenu.classList.remove("active");

            const icon = menuToggle.querySelector("i");

            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");

        }

    });

});