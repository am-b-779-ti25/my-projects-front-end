/* ========================================
   LOADER
======================================== */

function initLoader(){

    const loader = document.getElementById("loader");

    if(!loader) return;

    loader.innerHTML = `
        <div class="loader">

            <span></span>

            <span></span>

            <span></span>

            <div class="center"></div>

            <div class="loader-text">
                LOADING
            </div>

        </div>
    `;

    window.addEventListener("load",()=>{

        setTimeout(()=>{

            loader.classList.add("hide");

            setTimeout(()=>{

                loader.remove();

            },800);

        },1200);

    });

}