// Sidebar toggle for mobile
const sidebarToggle = document.getElementById("sidebarToggle");
const sidebar = document.querySelector(".sidebar");

if (sidebarToggle) {
  sidebarToggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });
}

// Close sidebar if you click outside on mobile
document.addEventListener("click", (e) => {
  const clickInsideSidebar = sidebar.contains(e.target);
  const clickOnToggle = sidebarToggle.contains(e.target);

  const isMobile = window.matchMedia("(max-width: 780px)").matches;

  if (!isMobile) return;

  if (!clickInsideSidebar && !clickOnToggle) {
    sidebar.classList.remove("open");
  }
});

// Auto year in footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// (Optional) later: you can render a real chart inside #chartCanvas using Chart.js or similar.
