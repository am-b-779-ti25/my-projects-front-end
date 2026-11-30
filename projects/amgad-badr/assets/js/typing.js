/* ========================================
   TYPING EFFECT
======================================== */

function initTyping(){

    const element = document.getElementById("typing-text");

    if(!element) return;

    const words = [

        "Software Engineer",

        "Full Stack Developer",

        "Frontend Developer",

        "Backend Developer",

        "Django Developer",

        "Python Developer"

    ];

    let wordIndex = 0;

    let charIndex = 0;

    let deleting = false;

    function type(){

        const word = words[wordIndex];

        if(!deleting){

            element.textContent = word.substring(

                0,

                charIndex++

            );

            if(charIndex > word.length){

                deleting = true;

                setTimeout(type,1800);

                return;

            }

        }else{

            element.textContent = word.substring(

                0,

                charIndex--

            );

            if(charIndex < 0){

                deleting = false;

                wordIndex++;

                if(wordIndex >= words.length){

                    wordIndex = 0;

                }

            }

        }

        setTimeout(

            type,

            deleting ? 45 : 90

        );

    }

    type();

}