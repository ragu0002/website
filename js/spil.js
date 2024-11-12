window.addEventListener("load", sidenVises);

function sidenVises() {
  console.log("siden vises");
  startSpil();
  //skjul de andre skjermene
}
let points;
let liv;
function startSpil() {
  console.log("start spil");
  document.querySelector("#potato1_container").classList.add("falling");
  document.querySelector("#potato1_sprite").addEventListener("mousedown", clickPotato);
  document.querySelector("#alien1_container").classList.add("falling");
  document.querySelector("#alien1_sprite").addEventListener("mousedown", clickAlien);
  //skjul de andre skjermene
  //nullstill points og liv

  points = 0;
  points++;
  document.querySelector("#score_board_sprite").textContent = points;
  liv = 3;
  liv--;
  document.querySelector("#liv").textContent = liv;
  //start timer animasjon
  //random posisjon og random delay
}

function clickPotato() {
  console.log("click potato");
  document.querySelector("#potato1_sprite").classList.add("fade_out");
  document.querySelector("#potato1_container").classList.add("frys");
  document.querySelector("#potato1_sprite").addEventListener("animationend", potatoReset);
  //få 1 poeng
  //avspill lyd
}

function potatoReset() {
  console.log("potato reset");
  document.querySelector("#potato1_sprite").classList = "";
  document.querySelector("#potato1_container").classList = "";

  document.querySelector("#potato1_sprite").removeEventListener("mousedown", potatoReset);
  document.querySelector("#potato1_sprite").offsetLeft;
  document.querySelector("#potato1_container").offsetLeft;
  document.querySelector("#potato1_container").classList.add("falling");
}

function clickAlien() {
  console.log("click alien");
  document.querySelector("#alien1_container").classList.add("frys");
  document.querySelector("#alien1_sprite").classList.add("zoom_out");
  document.querySelector("#alien1_sprite").addEventListener("animationend", alienReset);
  //få 1 poeng
  //avspill lyd
}

function alienReset() {
  console.log("alien reset");
  document.querySelector("#alien1_sprite").classList = "";
  document.querySelector("#alien1_container").classList = "";
  document.querySelector("#alien1_sprite").removeEventListener("mousedown", alienReset);
  document.querySelector("#alien1_sprite").offsetLeft;
  document.querySelector("#alien1_container").offsetLeft;
  document.querySelector("#alien1_container").classList.add("falling");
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
