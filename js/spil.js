window.addEventListener("load", sidenVises);

function sidenVises() {
  console.log("siden vises");
  startSpil();
  //skjul de andre skjermene
}

function startSpil() {
  console.log("start spil");
  document.querySelector("#potato1_container").classList.add("falling");
  document.querySelector("#potato1_sprite").addEventListener("mousedown", clickPotato);
  document.querySelector("#alien1_container").classList.add("falling");
  document.querySelector("#alien1_sprite").addEventListener("mousedown", clickAlien);
  //skjul de andre skjermene
  //nullstill points og liv
  //start timer animasjon
  //random posisjon og random delay
}
// Get the first element by ID
var element2 = document.getElementById("alien1_container");
// Get the second element by ID
var element1 = document.getElementById("potato1_container");

function clickPotato() {
  console.log("click potato");
  document.querySelector("#potato1_sprite").classList.add("fade_out");
  element1.style.animationPlayState = "paused";
  document.querySelector("#potato1_sprite").addEventListener("animationend", potatoReset);
  //få 1 poeng
  //avspill lyd
}

function potatoReset() {
  console.log("potato reset");
  document.querySelector("#potato1_sprite").classList.remove("fade_out");
  document.querySelector("#potato1_container").classList.remove("falling");
  document.querySelector("#potato1_sprite").removeEventListener("mousedown", potatoReset);
  document.querySelector("#potato1_sprite").offset;
  document.querySelector("#potato1_container").offset;
  document.querySelector("#potato1_container").classList.add("falling");
  element1.style.animationPlayState = "running";
}

function clickAlien() {
  console.log("click alien");
  element2.style.animationPlayState = "paused";
  document.querySelector("#alien1_sprite").classList.add("zoom_out");
  document.querySelector("#alien1_sprite").addEventListener("animationend", alienReset);
  //få 1 poeng
  //avspill lyd
}

function alienReset() {
  console.log("alien reset");
  document.querySelector("#alien1_sprite").classList.remove("zoom_out");
  document.querySelector("#alien1_container").classList.remove("falling");
  document.querySelector("#alien1_sprite").removeEventListener("mousedown", alienReset);
  document.querySelector("#alien1_sprite").offset;
  document.querySelector("#alien1_container").offset;
  document.querySelector("#alien1_container").classList.add("falling");
  element2.style.animationPlayState = "running";
}
