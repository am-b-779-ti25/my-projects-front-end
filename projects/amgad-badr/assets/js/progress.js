/* ========================================
   SCROLL PROGRESS
======================================== */

function initProgress(){

    const progressBar = document.getElementById("progress-bar");

    if(!progressBar) return;

    updateProgress();

    window.addEventListener(

        "scroll",

        throttle(updateProgress,10)

    );

}

function updateProgress(){

    const scrollTop =
        window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress =
        (scrollTop / documentHeight) * 100;

    document.getElementById(
        "progress-bar"
    ).style.width = `${progress}%`;

}