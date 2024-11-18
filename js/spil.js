window.addEventListener("load", sidenVises);

let points;
let life;

function myRand(max) {
  return Math.floor(Math.random() * max) + 1;
}
const potatoElement = document.querySelector("#potato1_container");
const potato2Element = document.querySelector("#potato2_container");
const potato3Element = document.querySelector("#potato3_container");
const alienElement = document.querySelector("#alien1_container");
const alien2Element = document.querySelector("#alien2_container");
const alien3Element = document.querySelector("#alien3_container");

function sidenVises() {
  console.log("siden vises");
  startSpil();
  //skjul de andre skjermene
}

function startSpil() {
  console.log("start spil", this);
  potatoElement.classList.add("falling");
  potato2Element.classList.add("falling");
  potato3Element.classList.add("falling");
  potatoElement.addEventListener("mousedown", clickPotato);
  potato2Element.addEventListener("mousedown", clickPotato);
  potato3Element.addEventListener("mousedown", clickPotato);
  alienElement.classList.add("falling");
  alien2Element.classList.add("falling");
  alien3Element.classList.add("falling");
  alienElement.addEventListener("mousedown", clickAlien);
  alien2Element.addEventListener("mousedown", clickAlien);
  alien3Element.addEventListener("mousedown", clickAlien);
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
  potato2Element.classList.add("pos" + myRand(6), "falling", "delay" + myRand(4), "speed" + myRand(3));
  potato3Element.classList.add("pos" + myRand(6), "falling", "delay" + myRand(4), "speed" + myRand(3));
  alienElement.classList.add("pos" + myRand(6), "falling", "delay" + myRand(4), "speed" + myRand(3));
  alien2Element.classList.add("pos" + myRand(6), "falling", "delay" + myRand(4), "speed" + myRand(3));
  alien3Element.classList.add("pos" + myRand(6), "falling", "delay" + myRand(4), "speed" + myRand(3));
}

function clickPotato() {
  console.log("click potato", this);

  this.removeEventListener("mousedown", clickPotato);
  this.firstElementChild.classList.add("fade_out");
  this.classList.add("frys");
  this.addEventListener("animationend", potatoReset);
  //få 1 poeng
  points++;
  document.querySelector("#score_board_sprite").innerHTML = points;
  if (points >= 5) {
    stopSpillet();
  }
  //avspill lyd
}

function potatoReset() {
  console.log("potato reset", this);
  this.firstElementChild.classList = "";
  this.classList = "";

  this.firstElementChild.offsetLeft;
  this.offsetLeft;
  this.classList.add("falling");
  this.classList.add("pos" + myRand(6), "falling", "delay" + myRand(4), "speed" + myRand(3));

  this.addEventListener("mousedown", clickPotato);
}

function clickAlien() {
  console.log("click alien", this);
  this.removeEventListener("mousedown", clickAlien);
  this.classList.add("frys");
  this.firstElementChild.classList.add("zoom_out");
  this.addEventListener("animationend", alienReset);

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
  console.log("alien reset", this);
  this.firstElementChild.classList = "";
  this.classList = "";

  this.firstElementChild.offsetLeft;
  this.offsetLeft;

  this.classList.add("falling");
  this.classList.add("pos" + myRand(6), "falling", "delay" + myRand(4), "speed" + myRand(3));
  this.addEventListener("mousedown", clickAlien);
}

function stopSpillet() {
  console.log("stopp spillet");
  //fjern alle animasjoner
  document.querySelector("#time_sprite").classList.remove("tid");
  //fjern alle eventsListners
  potatoElement.firstElementChild.classList = "";
  potato2Element.firstElementChild.classList = "";
  potato3Element.firstElementChild.classList = "";
  potatoElement.classList = "";
  potato2Element.classList = "";
  potato3Element.classList = "";

  potatoElement.firstElementChild.offsetLeft;
  potato2Element.firstElementChild.offsetLeft;
  potato3Element.firstElementChild.offsetLeft;
  alienElement.firstElementChild.classList = "";
  alien2Element.firstElementChild.classList = "";
  alien3Element.firstElementChild.classList = "";
  alienElement.classList = "";
  alien2Element.classList = "";
  alien3Element.classList = "";

  alienElement.firstElementChild.offsetLeft;
  alien2Element.firstElementChild.offsetLeft;
  alien3Element.firstElementChild.offsetLeft;
  alienElement.offsetLeft;
  alien2Element.offsetLeft;
  alien3Element.offsetLeft;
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
