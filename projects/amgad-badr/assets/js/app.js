/* ========================================
   APP
======================================== */

document.addEventListener("DOMContentLoaded", async () => {

    try {

        if (typeof initLoader === "function") {

            initLoader();

        }

        if (typeof initCursor === "function") {

            initCursor();

        }

        if (typeof initProgress === "function") {

            initProgress();

        }

        if (typeof initNavbar === "function") {

            initNavbar();

        }

        if (typeof initTyping === "function") {

            initTyping();

        }

        if (typeof initReveal === "function") {

            initReveal();

        }

        if (typeof initTilt === "function") {

            initTilt();

        }

        if (typeof initParallax === "function") {

            initParallax();

        }

        if (typeof initCounters === "function") {

            initCounters();

        }

        if (typeof initSettings === "function") {

            initSettings();

        }

        if (typeof initTheme === "function") {

            initTheme();

        }

        if (typeof initLanguage === "function") {

            await initLanguage();

        }

        if (typeof initEffects === "function") {

            initEffects();

        }

    }

    catch (error) {

        console.error(error);

    }

});

/* ========================================
   HELPERS
======================================== */

const $ = selector => document.querySelector(selector);

const $$ = selector => document.querySelectorAll(selector);

/* ========================================
   STORAGE
======================================== */

function save(key, value) {

    localStorage.setItem(

        key,

        JSON.stringify(value)

    );

}

function load(key) {

    const value = localStorage.getItem(key);

    if (!value) return null;

    try {

        return JSON.parse(value);

    }

    catch {

        return value;

    }

}

/* ========================================
   SCROLL TOP
======================================== */

function scrollTopPage() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

/* ========================================
   THROTTLE
======================================== */

function throttle(callback, delay = 16) {

    let last = 0;

    return (...args) => {

        const now = Date.now();

        if (now - last >= delay) {

            last = now;

            callback(...args);

        }

    };

}

/* ========================================
   DEBOUNCE
======================================== */

function debounce(callback, delay = 250) {

    let timer;

    return (...args) => {

        clearTimeout(timer);

        timer = setTimeout(() => {

            callback(...args);

        }, delay);

    };

}