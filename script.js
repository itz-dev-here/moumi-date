const inviteCard = document.getElementById("inviteCard");
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const success = document.getElementById("success");

yesButton.addEventListener("click", () => {
  inviteCard.hidden = true;
  success.hidden = false;
  document.title = "It's a date!";
});

function moveNoButton() {
  if (window.matchMedia("(max-width: 420px)").matches) {
    noButton.textContent = noButton.textContent === "Maybe not" ? "Are you sure?" : "Maybe not";
    return;
  }

  noButton.classList.add("is-escaping");
  const rect = noButton.getBoundingClientRect();
  const padding = 16;
  const maxLeft = window.innerWidth - rect.width - padding;
  const maxTop = window.innerHeight - rect.height - padding;
  const left = padding + Math.random() * Math.max(0, maxLeft - padding);
  const top = padding + Math.random() * Math.max(0, maxTop - padding);

  noButton.style.left = `${left}px`;
  noButton.style.top = `${top}px`;
}

noButton.addEventListener("mouseenter", moveNoButton);
noButton.addEventListener("touchstart", (event) => {
  event.preventDefault();
  moveNoButton();
});
