/* ========================================
   EFFECTS
======================================== */

function initEffects() {

    initMouseGlow();

    initRipple();

    initSkillBars();

}

/* ========================================
   MOUSE GLOW
======================================== */

function initMouseGlow() {

    const glow = document.querySelector(".mouse-glow");

    if (!glow) return;

    document.addEventListener("mousemove", (e) => {

        glow.style.left = `${e.clientX - glow.offsetWidth / 2}px`;

        glow.style.top = `${e.clientY - glow.offsetHeight / 2}px`;

    });

}

/* ========================================
   RIPPLE BUTTON
======================================== */

function initRipple() {

    document.querySelectorAll(".btn").forEach(button => {

        button.style.position = "relative";

        button.style.overflow = "hidden";

        button.addEventListener("click", function (e) {

            const ripple = document.createElement("span");

            const rect = this.getBoundingClientRect();

            const size = Math.max(rect.width, rect.height);

            ripple.style.width = `${size}px`;

            ripple.style.height = `${size}px`;

            ripple.style.position = "absolute";

            ripple.style.borderRadius = "50%";

            ripple.style.left = `${e.clientX - rect.left - size / 2}px`;

            ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

            ripple.style.background = "rgba(255,255,255,.4)";

            ripple.style.transform = "scale(0)";

            ripple.style.pointerEvents = "none";

            ripple.style.animation = "ripple .6s linear";

            this.appendChild(ripple);

            ripple.addEventListener("animationend", () => {

                ripple.remove();

            });

        });

    });

}

/* ========================================
   SKILL BARS
======================================== */

function initSkillBars() {

    const bars = document.querySelectorAll(".skill-progress");

    if (!bars.length) return;

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const bar = entry.target;

            bar.style.width = bar.dataset.width;

            observer.unobserve(bar);

        });

    }, {

        threshold: .3

    });

    bars.forEach(bar => {

        observer.observe(bar);

    });

}

/* ========================================
   RIPPLE STYLE
======================================== */

const rippleStyle = document.createElement("style");

rippleStyle.innerHTML = `

@keyframes ripple{

    from{

        transform:scale(0);

        opacity:.8;

    }

    to{

        transform:scale(4);

        opacity:0;

    }

}

`;

document.head.appendChild(rippleStyle);