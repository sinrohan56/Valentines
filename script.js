const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const toDateBtn = document.getElementById("toDateBtn");
const finalBtn = document.getElementById("finalBtn");

const pageAsk = document.getElementById("pageAsk");
const pageThanks = document.getElementById("pageThanks");
const pageDate = document.getElementById("pageDate");
const pageFinal = document.getElementById("pageFinal");

const dateInput = document.getElementById("dateInput");
const chosenDate = document.getElementById("chosenDate");

/* NO BUTTON ESCAPES */
noBtn.addEventListener("mouseenter", () => {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 150 - 75;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

/* YES → THANK YOU PAGE */
yesBtn.addEventListener("click", () => {
  pageAsk.style.display = "none";
  pageThanks.style.display = "flex";
  startHeartShower();
});

/* THANK YOU → DATE PAGE */
toDateBtn.addEventListener("click", () => {
  pageThanks.style.display = "none";
  pageDate.style.display = "flex";
});

/* DATE → FINAL PAGE */
finalBtn.addEventListener("click", () => {
  if (!dateInput.value) {
    alert("Please choose a date 💖");
    return;
  }

  pageDate.style.display = "none";
  pageFinal.style.display = "flex";
  chosenDate.innerText = `📅 Our date is on: ${dateInput.value}`;
});

/* HEART SHOWER */
function startHeartShower() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = "💖";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 3 + 2 + "s";

    pageThanks.appendChild(heart);

    setTimeout(() => heart.remove(), 5000);
  }, 300);
}
