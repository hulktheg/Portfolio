// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const navList = document.querySelector(".nav-list");

navToggle.addEventListener("click", () => {
  navList.classList.toggle("open");

  // Animate burger icon into X
  navToggle.classList.toggle("active");

  const bars = navToggle.querySelectorAll(".bar");
  if (navToggle.classList.contains("active")) {
    bars[0].style.transform = "translateY(7px) rotate(45deg)";
    bars[1].style.opacity = "0";
    bars[2].style.transform = "translateY(-7px) rotate(-45deg)";
  } else {
    bars[0].style.transform = "";
    bars[1].style.opacity = "1";
    bars[2].style.transform = "";
  }
});

// Close nav after clicking a link (mobile)
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navList.classList.remove("open");
    navToggle.classList.remove("active");

    const bars = navToggle.querySelectorAll(".bar");
    bars[0].style.transform = "";
    bars[1].style.opacity = "1";
    bars[2].style.transform = "";
  });
});

// Smooth active state on scroll (section highlighting)
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function onScroll() {
  const scrollPos = window.scrollY + window.innerHeight * 0.3;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");

    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach((l) => l.classList.remove("active"));
      const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (activeLink) activeLink.classList.add("active");
    }
  });
}
window.addEventListener("scroll", onScroll);

// Auto-set footer year
const yearEl = document.getElementById("year");
yearEl.textContent = new Date().getFullYear();
