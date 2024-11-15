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
  potatoElement.firstElementChild.addEventListener("mousedown", clickPotato);
  alienElement.classList.add("falling");
  alienElement.firstElementChild.addEventListener("mousedown", clickAlien);
  //skjul de andre skjermene
  //nullstill points og life

  points = 0;
  console.log(points);
  document.querySelector("#score_board_sprite").innerHTML = points;
  life = 3;
  console.log(life);
  document.querySelector("#life_board_sprite").innerHTML = life;
  document.querySelector("#heart0").classList.remove("hide");
  document.querySelector("#heart1").classList.remove("hide");
  document.querySelector("#heart2").classList.remove("hide");
  document.querySelector("#life_board_sprite").classList.add("hide");

  //start timer animasjon
  document.querySelector("#time_sprite").classList.add("tid");
  document.querySelector("#time_container").addEventListener("animationend", stopSpillet);
  //random posisjon og random delay
  potatoElement.classList.add("pos" + myRand(6), "falling", "delay" + myRand(4), "speed" + myRand(3));
  alienElement.classList.add("pos" + myRand(6), "falling", "delay" + myRand(4), "speed" + myRand(3));
}

function clickPotato() {
  console.log("click potato");
  potatoElement.firstElementChild.removeEventListener("mousedown", clickPotato);
  potatoElement.firstElementChild.classList.add("fade_out");
  potatoElement.classList.add("frys");
  potatoElement.firstElementChild.addEventListener("animationend", potatoReset);
  //få 1 poeng
  points++;
  document.querySelector("#score_board_sprite").innerHTML = points;
  if (points >= 5) {
    stopSpillet();
  }
  //avspill lyd
}

function potatoReset() {
  console.log("potato reset");
  potatoElement.firstElementChild.classList = "";
  potatoElement.classList = "";

  potatoElement.firstElementChild.offsetLeft;
  potatoElement.offsetLeft;
  potatoElement.classList.add("falling");
  potatoElement.classList.add("pos" + myRand(6), "falling", "delay" + myRand(4), "speed" + myRand(3));

  document.querySelector("#potato1_sprite").addEventListener("mousedown", clickPotato);
}

function clickAlien() {
  console.log("click alien");
  alienElement.firstElementChild.removeEventListener("mousedown", clickAlien);
  alienElement.classList.add("frys");
  alienElement.firstElementChild.classList.add("zoom_out");
  alienElement.firstElementChild.addEventListener("animationend", alienReset);

  //mist 1 life
  life--;
  console.log("Lives remaining: ", life);

  document.querySelector("#heart" + life).classList.add("hide");

  if (life <= 0) {
    stopSpillet();
  }
}

//avspill lyd

function alienReset() {
  console.log("alien reset");
  alienElement.firstElementChild.classList = "";
  alienElement.classList = "";

  alienElement.firstElementChild.offsetLeft;
  alienElement.offsetLeft;
  alienElement.classList.add("falling");
  alienElement.classList.add("pos" + myRand(6), "falling", "delay" + myRand(4), "speed" + myRand(3));
  alienElement.firstElementChild.addEventListener("mousedown", clickAlien);
}

function stopSpillet() {
  console.log("stopp spillet");
  //fjern alle animasjoner
  document.querySelector("#time_sprite").classList.remove("tid");
  //fjern alle eventsListners
  potatoElement.firstElementChild.classList = "";
  potatoElement.classList = "";

  potatoElement.firstElementChild.offsetLeft;
  alienElement.firstElementChild.classList = "";
  alienElement.classList = "";

  alienElement.firstElementChild.offsetLeft;
  alienElement.offsetLeft;
  if (life <= 0) {
    gameOver();
    console.log("du har tapt");
  } else if (points >= 5) {
    levelComplete();
    console.log("du har vunnet");
  } else {
    gameOver();
    console.log("du har virkelig tapt");
  }
}

function gameOver() {
  //vis game over skjermen
}

function levelComplete() {
  //vis level complete skjerm
}
