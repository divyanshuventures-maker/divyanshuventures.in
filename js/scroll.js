/* ==========================================================
   SCROLL.JS
   Divyanshu Ventures
========================================================== */

'use strict';

/* ==========================================
   BACK TO TOP BUTTON
========================================== */

const backToTop = document.querySelector('.back-to-top');

function toggleBackToTop() {

    if (!backToTop) return;

    if (window.scrollY > 500) {

        backToTop.classList.add('show');

    } else {

        backToTop.classList.remove('show');

    }

}

window.addEventListener('scroll', toggleBackToTop);

if (backToTop) {

    backToTop.addEventListener('click', () => {

        window.scrollTo({

            top: 0,

            behavior: 'smooth'

        });

    });

}

/* ==========================================
   ACTIVE SECTION HIGHLIGHT
========================================== */

const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-menu a[href^="#"]');

function highlightActiveSection() {

    let currentSection = '';

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (

            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight

        ) {

            currentSection = section.getAttribute('id');

        }

    });

    navItems.forEach(link => {

        link.classList.remove('active');

        if (

            link.getAttribute('href') === `#${currentSection}`

        ) {

            link.classList.add('active');

        }

    });

}

window.addEventListener('scroll', highlightActiveSection);

/* ==========================================
   HEADER SHADOW
========================================== */

const siteHeader = document.querySelector('.header');

function updateHeader() {

    if (!siteHeader) return;

    if (window.scrollY > 20) {

        siteHeader.classList.add('scrolled');

    } else {

        siteHeader.classList.remove('scrolled');

    }

}

window.addEventListener('scroll', updateHeader);

/* ==========================================
   SCROLL PROGRESS BAR (OPTIONAL)
========================================== */

const progressBar = document.querySelector('.scroll-progress');

function updateScrollProgress() {

    if (!progressBar) return;

    const totalHeight =

        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =

        (window.scrollY / totalHeight) * 100;

    progressBar.style.width = `${progress}%`;

}

window.addEventListener('scroll', updateScrollProgress);

/* ==========================================
   INITIALIZE
========================================== */

toggleBackToTop();
highlightActiveSection();
updateHeader();
updateScrollProgress();

/* ==========================================
   END
========================================== */