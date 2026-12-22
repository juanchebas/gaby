
const openLetter = document.querySelector("#openLetter");
const letterContent = document.querySelector("#letterContent");
const sendLove = document.querySelector("#sendLove");
const loveFeedback = document.querySelector("#loveFeedback");

// Abrir y cerrar la carta
openLetter.addEventListener("click", () => {
  letterContent.hidden = !letterContent.hidden;

  openLetter.textContent = letterContent.hidden
    ? "💌 Abrir mi carta"
    : "Cerrar mi carta ♡";
});

// Crear corazones animados
function createHeart() {
  const heart = document.createElement("span");

  heart.textContent = "♥";

  heart.style.position = "fixed";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.bottom = "0";
  heart.style.color = "#c77e91";
  heart.style.fontSize = "25px";
  heart.style.pointerEvents = "none";

  document.body.appendChild(heart);

  heart.animate(
    [
      { transform: "translateY(0)", opacity: 1 },
      { transform: "translateY(-80vh)", opacity: 0 }
    ],
    {
      duration: 2500,
      easing: "ease-out"
    }
  );

  setTimeout(() => heart.remove(), 2500);
}

// Enviar cariño
sendLove.addEventListener("click", () => {
  loveFeedback.textContent =
    "Un abrazo enorme para ti, Gaby. ♡";

  for (let i = 0; i < 15; i++) {
    setTimeout(createHeart, i * 120);
  }
});
