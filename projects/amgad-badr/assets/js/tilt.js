/* ========================================
   3D TILT
======================================== */

function initTilt(){

    const cards = document.querySelectorAll(

        ".card, .service-card, .skill-card, .stat-card, .info-card"

    );

    if(!cards.length) return;

    cards.forEach(card=>{

        card.addEventListener("mousemove",(e)=>{

            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;

            const y = e.clientY - rect.top;

            const rotateY = ((x / rect.width) - .5) * 16;

            const rotateX = ((rect.height / 2 - y) / rect.height) * 16;

            card.style.transform = `
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-8px)
                scale(1.02)
            `;

        });

        card.addEventListener("mouseleave",()=>{

            card.style.transform = "";

            card.style.transition = "transform .35s ease";

        });

        card.addEventListener("mouseenter",()=>{

            card.style.transition = "none";

        });

    });

}