const noBtn = document.getElementById("noBtn");
const yesBtn = document.querySelector(".yes");

noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 50);
  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});

const yesBtn = document.querySelector(".yes");

yesBtn.addEventListener("click", () => {
  window.location.href = "yes.html";
});
