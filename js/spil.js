window.addEventListener("load", sidenVises);

let points;
let life;

function myRand(max) {
  return Math.floor(Math.random() * max) + 1;
}
const potatoElement = document.querySelector("#potato1_container");
const alienElement = document.querySelector("#alien1_container");

function sidenVises() {
  console.log("siden vises");
  startSpil();
  //skjul de andre skjermene
}

function startSpil() {
  console.log("start spil");
  potatoElement.classList.add("falling");
  document.querySelector("#potato1_sprite").addEventListener("mousedown", clickPotato);
  alienElement.classList.add("falling");
  document.querySelector("#alien1_sprite").addEventListener("mousedown", clickAlien);
  //skjul de andre skjermene
  //nullstill points og life

  points = 0;
  console.log(points);
  document.querySelector("#score_board_sprite").innerHTML = points;
  life = 3;

  console.log(life);
  document.querySelector("#life_board_sprite").innerHTML = life;
  //start timer animasjon
  //random posisjon og random delay
  potatoElement.classList.add("pos" + myRand(6), "falling", "delay" + myRand(4), "speed" + myRand(3));
  alienElement.classList.add("pos" + myRand(6), "falling", "delay" + myRand(4), "speed" + myRand(3));
}

function clickPotato() {
  console.log("click potato");
  document.querySelector("#potato1_sprite").removeEventListener("mousedown", clickPotato);
  document.querySelector("#potato1_sprite").classList.add("fade_out");
  potatoElement.classList.add("frys");
  document.querySelector("#potato1_sprite").addEventListener("animationend", potatoReset);
  //få 1 poeng
  points++;
  document.querySelector("#score_board_sprite").innerHTML = points;
  //avspill lyd
}

function potatoReset() {
  console.log("potato reset");
  document.querySelector("#potato1_sprite").classList = "";
  potatoElement.classList = "";

  document.querySelector("#potato1_sprite").offsetLeft;
  potatoElement.offsetLeft;
  potatoElement.classList.add("falling");
  potatoElement.classList.add("pos" + myRand(6), "falling", "delay" + myRand(4), "speed" + myRand(3));

  document.querySelector("#potato1_sprite").addEventListener("mousedown", clickPotato);
}

function clickAlien() {
  console.log("click alien");
  document.querySelector("#alien1_sprite").removeEventListener("mousedown", clickAlien);
  alienElement.classList.add("frys");
  document.querySelector("#alien1_sprite").classList.add("zoom_out");
  document.querySelector("#alien1_sprite").addEventListener("animationend", alienReset);

  //mist 1 life
  life--;
  console.log("Lives remaining: ", life);
  document.querySelector("#life_board_sprite").innerHTML = life;

  //avspill lyd
}

function alienReset() {
  console.log("alien reset");
  document.querySelector("#alien1_sprite").classList = "";
  alienElement.classList = "";

  document.querySelector("#alien1_sprite").offsetLeft;
  alienElement.offsetLeft;
  alienElement.classList.add("falling");
  alienElement.classList.add("pos" + myRand(6), "falling", "delay" + myRand(4), "speed" + myRand(3));
  document.querySelector("#alien1_sprite").addEventListener("mousedown", clickAlien);
}

function stopSpillet() {
  //fjern alle animasjoner
  //fjern alle eventsListners
}

function gameOver() {
  //vis game over skjermen
}

function levelComplete() {
  //vis level complete skjerm
}
