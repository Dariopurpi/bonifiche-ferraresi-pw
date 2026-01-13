/**
 * ------------------------------------------------------------
 *  Project:   Sustainability Report – Bonifiche Ferraresi
 *  Author:    Dario Purpi
 *  Course:    Informatics for Digital Enterprises (L-31)
 *  University: Università Telematica Pegaso
 *  Academic Year: 2025 / 2026
 * ------------------------------------------------------------
 *  Description:
 *  This script manages the interactive and animated behavior
 *  of the static website dedicated to the Sustainability Report
 *  of Bonifiche Ferraresi S.p.A.
 *
 *  Main functionalities:
 *   1. Smooth scrolling between sections.
 *   2. Fade-in animations when elements enter the viewport.
 *   3. Automatic highlighting of the active navigation link.
 * ------------------------------------------------------------
 */

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Fade-in animation when scrolling into view
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

document
  .querySelectorAll(
    ".content-block, .pillar-card, .report-card, .innovation-card, .stat-card"
  )
  .forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });

// Highlight the active navigation link while scrolling
window.addEventListener("scroll", function () {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    if (window.pageYOffset >= sectionTop - 100) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});
