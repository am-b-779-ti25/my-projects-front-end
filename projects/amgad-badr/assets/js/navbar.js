/* ========================================
   NAVBAR
======================================== */

function initNavbar() {

    const header = document.getElementById("header");
    const menuBtn = document.getElementById("menu-btn");
    const navLinks = document.querySelector(".nav-links");
    const links = document.querySelectorAll(".nav-links a");
    const sections = document.querySelectorAll("section[id]");

    if (!header) return;

    /* ==========================
       HEADER
    ========================== */

    function handleHeader() {

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    handleHeader();

    window.addEventListener("scroll", handleHeader);

    /* ==========================
       MOBILE MENU
    ========================== */

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", () => {

            navLinks.classList.toggle("active");

            document.body.classList.toggle("menu-open");

            menuBtn.classList.toggle("active");

        });

    }

    /* ==========================
       CLOSE MENU
    ========================== */

    links.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            document.body.classList.remove("menu-open");

            menuBtn.classList.remove("active");

        });

    });

    /* ==========================
       ACTIVE LINK
    ========================== */

    function updateActiveLink() {

        const scroll = window.scrollY + 150;

        sections.forEach(section => {

            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute("id");

            if (scroll >= top && scroll < top + height) {

                links.forEach(link => {

                    link.classList.remove("active");

                });

                const active = document.querySelector(
                    `.nav-links a[href="#${id}"]`
                );

                if (active) {

                    active.classList.add("active");

                }

            }

        });

    }

    updateActiveLink();

    window.addEventListener("scroll", updateActiveLink);

    /* ==========================
       RESIZE
    ========================== */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 992) {

            navLinks.classList.remove("active");

            document.body.classList.remove("menu-open");

            menuBtn.classList.remove("active");

        }

    });

}