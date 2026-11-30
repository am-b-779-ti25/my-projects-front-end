/* ========================================
   LANGUAGE MANAGER
======================================== */

async function initLanguage() {

    let currentLanguage = localStorage.getItem("language");

    if (!currentLanguage) {

        currentLanguage = "en";

    }

    await applyLanguage(currentLanguage);

    const buttons = document.querySelectorAll(".language-btn");

    buttons.forEach(button => {

        if (button.dataset.lang === currentLanguage) {

            button.classList.add("active");

        }

        button.addEventListener("click", async () => {

            const lang = button.dataset.lang;

            await applyLanguage(lang);

        });

    });

}

/* ========================================
   APPLY
======================================== */

async function applyLanguage(lang) {

    document.documentElement.lang = lang;

    document.documentElement.dir =

        lang === "ar"

        ? "rtl"

        : "ltr";

    localStorage.setItem(

        "language",

        lang

    );

    document.querySelectorAll(".language-btn").forEach(btn => {

        btn.classList.remove("active");

        if (btn.dataset.lang === lang) {

            btn.classList.add("active");

        }

    });

    try {

        const response = await fetch(

            "data/translations.json"

        );

        const data = await response.json();

        if (!data[lang]) return;

        document.querySelectorAll("[data-lang]").forEach(element => {

            const key = element.dataset.lang;

            if (data[lang][key]) {

                element.textContent = data[lang][key];

            }

        });

    }

    catch (error) {

        console.error(

            "Translation Error:",

            error

        );

    }

}