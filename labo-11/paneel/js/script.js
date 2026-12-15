// js/script.js - oefening 1: het paneel en de teller
// Lees de opgave. index.html en css/stijl.css wijzig je niet.

const knop = document.querySelector(".bestel");
const teller = document.querySelector(".teller");
const paneelknop = document.querySelector(".paneelknop");
const paneel = document.querySelector("paneel");
let aantal = 0;

function tellerBestelling(){
    aantal++;
    teller.textContent = `${aantal}koffies besteld`;
    teller.classList.toggle(`druk`,aantal >= 5);
}

knop.addEventListener("click",tellerBestelling);

function paneelOpen(){
    paneel.classList.toggle()
    
}
paneelknop.addEventListener("click",paneelOpen);