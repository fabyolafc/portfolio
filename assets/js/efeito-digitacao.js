const texts = [
  "Desenvolvedora Front-end",
  "Desenvolvedora Full Stack",
  "Apaixonada por Tecnologia"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

function typeLoop() {
  if (count === texts.length) {
    count = 0;
  }

  currentText = texts[count];
  letter = currentText.slice(0, ++index);

  document.getElementById("typing").textContent = letter;

  if (letter.length === currentText.length) {
    setTimeout(() => {
      eraseText();
    }, 1500);
  } else {
    setTimeout(typeLoop, 100);
  }
}

function eraseText() {
  letter = currentText.slice(0, --index);
  document.getElementById("typing").textContent = letter;

  if (index === 0) {
    count++;
    setTimeout(typeLoop, 500);
  } else {
    setTimeout(eraseText, 50);
  }
}

typeLoop();