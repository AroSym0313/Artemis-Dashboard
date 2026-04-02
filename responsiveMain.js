const navLinks = document.querySelectorAll(".site-nav a");
const cards = document.querySelectorAll(".info-card");

// nav hover effect
navLinks.forEach(link => {
  link.addEventListener("mouseenter", () => {
    link.style.transform = "scale(1.05)";
  });

  link.addEventListener("mouseleave", () => {
    link.style.transform = "scale(1)";
  });
});

// card click expand
cards.forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("active");
  });
});