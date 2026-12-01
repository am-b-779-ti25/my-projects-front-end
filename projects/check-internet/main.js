let title = document.querySelector(".title");
let ul = document.querySelector("ul")
let reload = document.querySelector(".reload");



window.onload = function(){
    if(window.navigator.onLine){
        onLine();
    }
    else{
        offline();
    }
}


window.addEventListener("online", function(){
    onLine();
});

window.addEventListener("offline", function(){
    offLine();
});


function onLine(){
    title.innerHTML = "ONLINE NOW";
    title.style.color = "green";
    ul.classList.add("hide");
    reload.classList.add("hide");

};

function offLine(){
    title.innerHTML = "ONLINE NOW";
    title.style.color = "red";
    ul.classList.remove("hide");
    reload.classList.remove("hide");
};


reload.onclick = () => {
    window.location.reload();
}