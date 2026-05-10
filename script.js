const heartBtn = document.getElementById("heartBtn");
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const tapText = document.getElementById("tapText");
const pujaBg = document.getElementById("pujaBg");

heartBtn.addEventListener("click", () => {
  envelope.classList.add("hide");
  letter.classList.add("show");
  tapText.classList.add("hide");
});

function createPujaName() {
  const name = document.createElement("div");
  name.classList.add("puja-name");
  name.textContent = "Puja";

  name.style.left = Math.random() * 100 + "vw";
  name.style.fontSize = Math.random() * 22 + 20 + "px";
  name.style.animationDuration = Math.random() * 5 + 6 + "s";
  name.style.opacity = Math.random() * 0.4 + 0.25;

  pujaBg.appendChild(name);

  setTimeout(() => {
    name.remove();
  }, 12000);
}

setInterval(createPujaName, 350);