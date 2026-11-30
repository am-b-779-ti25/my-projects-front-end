/* ========================================
   PARALLAX EFFECT
======================================== */

function initParallax(){

    const background = document.querySelector(".background-effect");

    const glow = document.querySelector(".mouse-glow");

    if(!background || !glow) return;

    /* Mouse Parallax */

    document.addEventListener("mousemove",(e)=>{

        const x = (e.clientX / window.innerWidth - 0.5) * 40;

        const y = (e.clientY / window.innerHeight - 0.5) * 40;

        background.style.transform = `
            translate(${x}px, ${y}px)
        `;

        glow.style.left = `${e.clientX - 160}px`;

        glow.style.top = `${e.clientY - 160}px`;

    });

    /* Scroll Parallax */

    function parallaxScroll(){

        const scroll = window.scrollY;

        background.style.backgroundPositionY =
            `${scroll * 0.4}px`;

    }

    parallaxScroll();

    window.addEventListener(

        "scroll",

        throttle(parallaxScroll,10)

    );

}