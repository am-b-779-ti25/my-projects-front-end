/* ========================================
   SETTINGS
======================================== */

function initSettings() {

    const panel = document.getElementById("settings-panel");

    if (!panel) return;

    panel.innerHTML = `
        <div class="settings-header">

            <h2>Settings</h2>

            <button class="settings-close">&times;</button>

        </div>

        <div class="settings-group">

            <h3>Theme</h3>

            <div class="theme-options">

                <div class="theme-card" data-theme="light">
                    ☀️<br>Light
                </div>

                <div class="theme-card" data-theme="dark">
                    🌙<br>Dark
                </div>

                <div class="theme-card" data-theme="cyber">
                    ⚡<br>Cyber
                </div>

            </div>

        </div>

        <div class="settings-group">

            <h3>Language</h3>

            <div class="language-options">

                <button class="language-btn" data-lang="en">
                    English
                </button>

                <button class="language-btn" data-lang="ar">
                    العربية
                </button>

            </div>

        </div>

        <button class="btn settings-reset">
            Reset Settings
        </button>
    `;

    const toggle = document.getElementById("settings-toggle");
    const closeBtn = panel.querySelector(".settings-close");
    const resetBtn = panel.querySelector(".settings-reset");

    if (toggle) {

        toggle.addEventListener("click", () => {

            panel.classList.toggle("active");

        });

    }

    closeBtn.addEventListener("click", () => {

        panel.classList.remove("active");

    });

    resetBtn.addEventListener("click", () => {

        localStorage.clear();

        location.reload();

    });

    document.addEventListener("keydown", (e) => {

        if (e.key === "Escape") {

            panel.classList.remove("active");

        }

    });

    const currentTheme = load("theme") || "light";

    document.querySelectorAll(".theme-card").forEach(card => {

        if (card.dataset.theme === currentTheme) {

            card.classList.add("active");

        }

        card.addEventListener("click", () => {

            document.querySelectorAll(".theme-card").forEach(c => {

                c.classList.remove("active");

            });

            card.classList.add("active");

            applyTheme(card.dataset.theme);

        });

    });

    const currentLang = load("language") || "en";

    document.querySelectorAll(".language-btn").forEach(btn => {

        if (btn.dataset.lang === currentLang) {

            btn.classList.add("active");

        }

        btn.addEventListener("click", () => {

            document.querySelectorAll(".language-btn").forEach(b => {

                b.classList.remove("active");

            });

            btn.classList.add("active");

            applyLanguage(btn.dataset.lang);

        });

    });

}