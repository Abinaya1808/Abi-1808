// Certificates Popup
document.querySelectorAll(".cert-card").forEach(card => {
  card.addEventListener("click", () => {
    certPopup.style.display = "flex";
    certPopup.querySelector("p").innerText = card.innerText + " - Full Details Coming Soon!";
  });
});

// Close popup (works for all popups now)
document.querySelectorAll(".close").forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.target.closest(".popup").style.display = "none";
  });
});

// Close popup when clicking outside content
window.addEventListener("click", (e) => {
  if (e.target.classList.contains("popup")) {
    e.target.style.display = "none";
  }
});

// Project Popups
function openPopup(id) {
  document.getElementById(id).style.display = "flex";
}
