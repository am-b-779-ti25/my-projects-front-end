/* ========================================
   CUSTOM CURSOR
======================================== */

function initCursor(){

    const dot = document.querySelector(".cursor-dot");

    const outline = document.querySelector(".cursor-outline");

    if(!dot || !outline) return;

    let mouseX = 0;
    let mouseY = 0;

    let outlineX = 0;
    let outlineY = 0;

    document.addEventListener("mousemove",(e)=>{

        mouseX = e.clientX;
        mouseY = e.clientY;

        dot.style.left = mouseX + "px";
        dot.style.top = mouseY + "px";

    });

    function animate(){

        outlineX += (mouseX - outlineX) * 0.15;
        outlineY += (mouseY - outlineY) * 0.15;

        outline.style.left = outlineX + "px";
        outline.style.top = outlineY + "px";

        requestAnimationFrame(animate);

    }

    animate();

    document.querySelectorAll("a,button").forEach(item=>{

        item.addEventListener("mouseenter",()=>{

            dot.classList.add("hover");
            outline.classList.add("hover");

        });

        item.addEventListener("mouseleave",()=>{

            dot.classList.remove("hover");
            outline.classList.remove("hover");

        });

    });

    document.addEventListener("mousedown",()=>{

        dot.classList.add("click");
        outline.classList.add("click");

    });

    document.addEventListener("mouseup",()=>{

        dot.classList.remove("click");
        outline.classList.remove("click");

    });

    document.addEventListener("mouseleave",()=>{

        dot.classList.add("cursor-hidden");
        outline.classList.add("cursor-hidden");

    });

    document.addEventListener("mouseenter",()=>{

        dot.classList.remove("cursor-hidden");
        outline.classList.remove("cursor-hidden");

    });

}