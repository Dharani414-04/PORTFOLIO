// Mobile navigation menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
}

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeMenu();
});

// Highlight the nav link for the section in view
const links = document.querySelectorAll('.nav-links a[href^="#"]');
const sections = [...links]
    .map(l => document.querySelector(l.getAttribute("href")))
    .filter(Boolean);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            links.forEach(l => l.classList.toggle(
                "current", l.getAttribute("href") === "#" + entry.target.id));
        });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(s => observer.observe(s));
}

// Copyright year
document.getElementById("year").textContent = new Date().getFullYear();
