/* ========================================
   THEME MANAGER
======================================== */

function initTheme() {

    const html = document.documentElement;

    const cards = document.querySelectorAll(".theme-card");

    let currentTheme = localStorage.getItem("theme");

    if (!currentTheme) {

        currentTheme = "light";

    }

    applyTheme(currentTheme);

    cards.forEach(card => {

        if (card.dataset.theme === currentTheme) {

            card.classList.add("active");

        }

        card.addEventListener("click", () => {

            const theme = card.dataset.theme;

            applyTheme(theme);

        });

    });

}

/* ========================================
   APPLY
======================================== */

function applyTheme(theme) {

    document.documentElement.setAttribute(

        "data-theme",

        theme

    );

    localStorage.setItem(

        "theme",

        theme

    );

    document.querySelectorAll(".theme-card").forEach(card => {

        card.classList.remove("active");

        if (card.dataset.theme === theme) {

            card.classList.add("active");

        }

    });

}

/* ========================================
   GET
======================================== */

function getCurrentTheme() {

    return document.documentElement.getAttribute(

        "data-theme"

    );

}