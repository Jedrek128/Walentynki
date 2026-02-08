const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const question = document.getElementById("question");
const buttons = document.getElementById("buttons");
const message = document.getElementById("message");
const finalImage = document.getElementById("finalImage");

let yesScale = 1;

// NAJECHANIE NA "NIE"
// - "NIE" UCIEKA (ALE ZOSTAJE NA EKRANIE)
// - "TAK" SIĘ POWIĘKSZA
noBtn.addEventListener("mouseenter", () => {
    const padding = 30;

    const maxX = window.innerWidth - noBtn.offsetWidth - padding;
    const maxY = window.innerHeight - noBtn.offsetHeight - padding;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    yesScale += 0.05;
    yesBtn.style.transform = `scale(${yesScale})`;
});

// KLIK "TAK"
yesBtn.addEventListener("click", () => {
    question.style.display = "none";
    buttons.style.display = "none";
    message.style.display = "block";
    finalImage.style.display = "block";

    startHearts();
});

// SPADAJĄCE SERCA Z GÓRY
function startHearts() {
    setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerText = "💗";

        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.animationDuration = (3 + Math.random() * 3) + "s";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);
    }, 300);
}
