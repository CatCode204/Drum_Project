document.querySelector(".w.drum").addEventListener("click",drumWOnEventHandler);
document.querySelector(".a.drum").addEventListener("click",drumAOnEventHandler);
document.querySelector(".s.drum").addEventListener("click",drumSOnEventHandler);
document.querySelector(".d.drum").addEventListener("click",drumDOnEventHandler);
document.querySelector(".j.drum").addEventListener("click",drumJOnEventHandler);
document.querySelector(".k.drum").addEventListener("click",drumKOnEventHandler);
document.querySelector(".l.drum").addEventListener("click",drumLOnEventHandler);

document.querySelector(".l.drum").classList

document.addEventListener("keydown",drumWOnEventHandler);
document.addEventListener("keydown",drumAOnEventHandler);
document.addEventListener("keydown",drumSOnEventHandler);
document.addEventListener("keydown",drumDOnEventHandler);
document.addEventListener("keydown",drumJOnEventHandler);
document.addEventListener("keydown",drumKOnEventHandler);
document.addEventListener("keydown",drumLOnEventHandler);

function drumWOnEventHandler(event) {
    if (event.type !== "click" && event.key !== "w") return;
    new Audio("sounds/tom-1.mp3").play();
    document.querySelector(".w").classList.add("pressed");
    setTimeout(function() {document.querySelector(".w").classList.remove("pressed");},1500);
}

function drumAOnEventHandler(event) {
    if (event.type !== "click" && event.key !== "a") return;
    new Audio("sounds/tom-2.mp3").play();
    document.querySelector(".a").classList.add("pressed");
    setTimeout(function() {document.querySelector(".a").classList.remove("pressed");},1500);
}

function drumSOnEventHandler(event) {
    if (event.type !== "click" && event.key !== "s") return;
    new Audio("sounds/tom-3.mp3").play();
    document.querySelector(".s").classList.add("pressed");
    setTimeout(function() {document.querySelector(".s").classList.remove("pressed");},1500);
}

function drumDOnEventHandler(event) {
    if (event.type !== "click" && event.key !== "d") return;
    new Audio("sounds/tom-4.mp3").play();
    document.querySelector(".d").classList.add("pressed");
    setTimeout(function() {document.querySelector(".d").classList.remove("pressed");},1500);
}

function drumJOnEventHandler(event) {
    if (event.type !== "click" && event.key !== "j") return;
    new Audio("sounds/crash.mp3").play();
    document.querySelector(".j").classList.add("pressed");
    setTimeout(function() {document.querySelector(".j").classList.remove("pressed");},1500);
}

function drumKOnEventHandler(event) {
    if (event.type !== "click" && event.key !== "k") return;
    new Audio("sounds/snare.mp3").play();
    document.querySelector(".k").classList.add("pressed");
    setTimeout(function() {document.querySelector(".k").classList.remove("pressed");},1500);
}

function drumLOnEventHandler(event) {
    console.log("Here");
    if (event.type !== "click" && event.key !== "l") return;
    new Audio("sounds/kick-bass.mp3").play();
    document.querySelector(".l").classList.add("pressed");
    setTimeout(function() {document.querySelector(".l").classList.remove("pressed");},1500);
}