/* ========================================
   COUNTERS
======================================== */

function initCounters(){

    const counters = document.querySelectorAll(".stat-number");

    if(!counters.length) return;

    const observer = new IntersectionObserver(

        entries=>{

            entries.forEach(entry=>{

                if(entry.isIntersecting){

                    animateCounter(entry.target);

                    observer.unobserve(entry.target);

                }

            });

        },

        {

            threshold:.4

        }

    );

    counters.forEach(counter=>{

        observer.observe(counter);

    });

}

function animateCounter(counter){

    const target = Number(counter.dataset.target) || 0;

    const duration = 2000;

    const startTime = performance.now();

    function update(currentTime){

        const progress = Math.min(

            (currentTime - startTime) / duration,

            1

        );

        const value = Math.floor(

            progress * target

        );

        counter.textContent = value;

        if(progress < 1){

            requestAnimationFrame(update);

        }else{

            counter.textContent = target;

        }

    }

    requestAnimationFrame(update);

}