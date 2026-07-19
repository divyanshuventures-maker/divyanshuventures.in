/* ==========================================================
   APP.JS
   Divyanshu Ventures
========================================================== */

'use strict';

/* ==========================================
   DOM READY
========================================== */

document.addEventListener('DOMContentLoaded', () => {

    initializeWebsite();

});

/* ==========================================
   INITIALIZER
========================================== */

function initializeWebsite() {

    initializePreloader();

    initializeCurrentYear();

}

/* ==========================================
   PRELOADER
========================================== */

function initializePreloader() {

    const preloader = document.querySelector('.preloader');

    if (!preloader) return;

    window.addEventListener('load', () => {

        preloader.classList.add('fade-out');

        setTimeout(() => {

            preloader.remove();

        }, 500);

    });

}

/* ==========================================
   CURRENT YEAR
========================================== */

function initializeCurrentYear() {

    const year = document.getElementById('currentYear');

    if (!year) return;

    year.textContent = new Date().getFullYear();

}

/* ==========================================
   UTILITIES
========================================== */

const Utils = {

    select(selector) {

        return document.querySelector(selector);

    },

    selectAll(selector) {

        return document.querySelectorAll(selector);

    },

    on(element, event, handler) {

        if (element) {

            element.addEventListener(event, handler);

        }

    }

};

/* ==========================================
   END
========================================== */