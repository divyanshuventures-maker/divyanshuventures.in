/* ==========================================================
   SLIDER.JS
   Divyanshu Ventures
========================================================== */

'use strict';

class Slider {

    constructor(selector, options = {}) {

        this.slider = document.querySelector(selector);

        if (!this.slider) return;

        this.track = this.slider.querySelector('.slider-track');

        this.slides = [...this.slider.querySelectorAll('.slide')];

        this.prevBtn = this.slider.querySelector('.slider-prev');

        this.nextBtn = this.slider.querySelector('.slider-next');

        this.dotsContainer = this.slider.querySelector('.slider-dots');

        this.current = 0;

        this.total = this.slides.length;

        this.autoPlay = options.autoPlay ?? true;

        this.interval = options.interval ?? 5000;

        this.timer = null;

        this.touchStart = 0;
        this.touchEnd = 0;

        if (this.total === 0) return;

        this.createDots();

        this.bindEvents();

        this.update();

        if (this.autoPlay) {

            this.start();

        }

    }

    update() {

        this.track.style.transform = `translateX(-${this.current * 100}%)`;

        if (this.dotsContainer) {

            [...this.dotsContainer.children].forEach((dot, index) => {

                dot.classList.toggle('active', index === this.current);

            });

        }

    }

    next() {

        this.current = (this.current + 1) % this.total;

        this.update();

    }

    prev() {

        this.current = (this.current - 1 + this.total) % this.total;

        this.update();

    }

    go(index) {

        this.current = index;

        this.update();

    }

    start() {

        this.stop();

        this.timer = setInterval(() => {

            this.next();

        }, this.interval);

    }

    stop() {

        if (this.timer) {

            clearInterval(this.timer);

        }

    }

    createDots() {

        if (!this.dotsContainer) return;

        this.slides.forEach((_, index) => {

            const dot = document.createElement('button');

            dot.className = 'slider-dot';

            dot.addEventListener('click', () => {

                this.go(index);

                this.start();

            });

            this.dotsContainer.appendChild(dot);

        });

    }

    bindEvents() {

        this.nextBtn?.addEventListener('click', () => {

            this.next();

            this.start();

        });

        this.prevBtn?.addEventListener('click', () => {

            this.prev();

            this.start();

        });

        this.slider.addEventListener('mouseenter', () => {

            this.stop();

        });

        this.slider.addEventListener('mouseleave', () => {

            if (this.autoPlay) {

                this.start();

            }

        });

        this.slider.addEventListener('touchstart', e => {

            this.touchStart = e.changedTouches[0].clientX;

        });

        this.slider.addEventListener('touchend', e => {

            this.touchEnd = e.changedTouches[0].clientX;

            if (this.touchStart - this.touchEnd > 50) {

                this.next();

            }

            if (this.touchEnd - this.touchStart > 50) {

                this.prev();

            }

        });

        document.addEventListener('keydown', e => {

            if (e.key === 'ArrowRight') {

                this.next();

            }

            if (e.key === 'ArrowLeft') {

                this.prev();

            }

        });

    }

}

/* ==========================================
   INITIALIZE
========================================== */

document.addEventListener('DOMContentLoaded', () => {

    new Slider('.slider', {

        autoPlay: true,

        interval: 5000

    });

});