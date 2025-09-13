const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav-1");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});