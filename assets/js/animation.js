// Efek animasi muncul halus dari bawah
document.addEventListener("DOMContentLoaded", () => {
  const card = document.querySelector(".login-card");
  setTimeout(() => {
    card.classList.add("show");
  }, 300);
});
