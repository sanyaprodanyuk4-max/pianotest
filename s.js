let bt1 = document.getElementById("bt1");
let bt2 = document.getElementById("bt2");
let bt3 = document.getElementById("bt3");
let bt4 = document.getElementById("bt4");
let bt5 = document.getElementById("bt5");

let bt6 = document.getElementById("bt6");
let bt7 = document.getElementById("bt7");
let bt8 = document.getElementById("bt8");
let bt9 = document.getElementById("bt9");
let bt10 = document.getElementById("bt10");
let bt11 = document.getElementById("bt11");
let bt12 = document.getElementById("bt12");
let bt13 = document.getElementById("bt13");
let bt14 = document.getElementById("bt14");
let bt15 = document.getElementById("bt15");
let bt16 = document.getElementById("bt16");

document.addEventListener("keydown", function (make1) {
  if (make1.key === "q" || make1.key === "Q") {
    bt1.style.backgroundColor = "green";
    setTimeout(function () {
      bt1.style.backgroundColor = "";
    }, 250);

    const play1 = new Audio("sound/c-note-sound.mp3");
    play1.play();
  }
});
document.addEventListener("keydown", function (make2) {
  if (make2.key === "w" || make2.key === "W") {
    bt2.style.backgroundColor = "red";
    setTimeout(function () {
      bt2.style.backgroundColor = "";
    }, 250);

    const play2 = new Audio("sound/fa-note-sound.mp3");
    play2.play();
  }
});
document.addEventListener("keydown", function (make3) {
  if (make3.key === "e" || make3.key === "E") {
    bt3.style.backgroundColor = "purple";
    setTimeout(function () {
      bt3.style.backgroundColor = "";
    }, 250);

    const play3 = new Audio("sound/re-note-sound.mp3");
    play3.play();
  }
});
document.addEventListener("keydown", function (make4) {
  if (make4.key === "r" || make4.key === "R") {
    bt4.style.backgroundColor = "orange";
    setTimeout(function () {
      bt4.style.backgroundColor = "";
    }, 250);

    const play4 = new Audio("sound/salt-note-sound.mp3");
    play4.play();
  }
});
document.addEventListener("keydown", function (make5) {
  if (make5.key === "t" || make5.key === "T") {
    bt5.style.backgroundColor = "pink";
    setTimeout(function () {
      bt5.style.backgroundColor = "";
    }, 250);

    const play5 = new Audio("sound/sound-note-c-stretched.mp3");
    play5.play();
  }
});

document.addEventListener("keydown", function (make6) {
  if (make6.key === "z" || make6.key === "Z") {
    bt6.style.backgroundColor = "yellow";
    setTimeout(function () {
      bt6.style.backgroundColor = "";
    }, 250);

    const play6 = new Audio("sound/the-sound-of-the-note-a-is-stretched.mp3");
    play6.play();
  }
});

document.addEventListener("keydown", function (make7) {
  if (make7.key === "x" || make7.key === "X") {
    bt7.style.backgroundColor = "grey";
    setTimeout(function () {
      bt7.style.backgroundColor = "";
    }, 250);

    const play7 = new Audio("sound/the-sound-of-the-note-c-is-stretched.mp3");
    play7.play();
  }
});

document.addEventListener("keydown", function (make8) {
  if (make8.key === "c" || make8.key === "C") {
    bt8.style.backgroundColor = "rgb(97, 17, 100)";
    setTimeout(function () {
      bt8.style.backgroundColor = "";
    }, 250);

    const play8 = new Audio("sound/the-sound-of-the-note-d-is-stretched.mp3");
    play8.play();
  }
});
document.addEventListener("keydown", function (make9) {
  if (make9.key === "a" || make9.key === "A") {
    bt9.style.backgroundColor = "rgb(206, 124, 18)";
    setTimeout(function () {
      bt9.style.backgroundColor = "";
    }, 250);

    const play9 = new Audio(
      "sound/the-sound-of-the-note-do-in-the-second-octave-is-stretched.mp3"
    );
    play9.play();
  }
});

document.addEventListener("keydown", function (make10) {
  if (make10.key === "s" || make10.key === "S") {
    bt10.style.backgroundColor = "rgba(40, 39, 114, 1)";
    setTimeout(function () {
      bt10.style.backgroundColor = "";
    }, 250);

    const play10 = new Audio(
      "sound/the-sound-of-the-note-do-in-the-second-octave.mp3"
    );
    play10.play();
  }
});

document.addEventListener("keydown", function (make11) {
  if (make11.key === "d" || make11.key === "D") {
    bt11.style.backgroundColor = "rgba(18, 206, 118, 1)";
    setTimeout(function () {
      bt11.style.backgroundColor = "";
    }, 250);

    const play11 = new Audio("sound/the-sound-of-the-note-do.mp3");
    play11.play();
  }
});

document.addEventListener("keydown", function (make12) {
  if (make12.key === "f" || make12.key === "F") {
    bt12.style.backgroundColor = "rgba(124, 13, 106, 1)";
    setTimeout(function () {
      bt12.style.backgroundColor = "";
    }, 250);

    const play12 = new Audio(
      "sound/the-sound-of-the-note-do-in-the-second-octave-is-stretched.mp3"
    );
    play12.play();
  }
});
document.addEventListener("keydown", function (make13) {
  if (make13.key === "g" || make13.key === "G") {
    bt13.style.backgroundColor = "rgba(27, 175, 64, 1)";
    setTimeout(function () {
      bt13.style.backgroundColor = "";
    }, 250);

    const play13 = new Audio(
      "sound/the-sound-of-the-note-do-in-the-second-octave-is-stretched.mp3"
    );
    play13.play();
  }
});
document.addEventListener("keydown", function (make14) {
  if (make14.key === "h" || make14.key === "H") {
    bt14.style.backgroundColor = "rgba(5, 46, 80, 1)";
    setTimeout(function () {
      bt14.style.backgroundColor = "";
    }, 250);

    const play14 = new Audio("sound/the-sound-of-the-note-sol-extended.mp3");
    play14.play();
  }
});

document.addEventListener("keydown", function (make15) {
  if (make15.key === "j" || make15.key === "J") {
    bt15.style.backgroundColor = "rgba(54, 52, 82, 1)";
    setTimeout(function () {
      bt15.style.backgroundColor = "";
    }, 250);

    const play15 = new Audio("sound/the-sound-of-the-note-mi.mp3");
    play15.play();
  }
});

document.addEventListener("keydown", function (make16) {
  if (make16.key === "k" || make16.key === "K") {
    bt16.style.backgroundColor = "rgba(66, 10, 10, 1)";
    setTimeout(function () {
      bt16.style.backgroundColor = "";
    }, 250);

    const play16 = new Audio("sound/the-sound-of-the-note-fa-is-stretched.mp3");
    play16.play();
  }
});
