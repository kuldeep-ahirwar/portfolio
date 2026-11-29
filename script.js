
// =========================================
// KULDEEP PORTFOLIO - JAVASCRIPT
// =========================================

document.addEventListener("DOMContentLoaded", function () {

  // Mobile Navigation
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", isOpen);
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Highlight Current Navigation Section
  const sections = document.querySelectorAll("main section[id]");

  function updateActiveLink() {
    let currentSection = "home";

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 140;

      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === "#" + currentSection
      );
    });
  }

  window.addEventListener("scroll", updateActiveLink);
  updateActiveLink();

  // Scroll Reveal Animation
  const revealItems = document.querySelectorAll(
    ".section, .skill-card, .project-card, .service-item, .process-card, .blog-card, .about-copy"
  );

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach(function (item) {
      item.classList.add("reveal");
      revealObserver.observe(item);
    });
  }

  // WhatsApp Contact Form
  const contactForm = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = document.getElementById("name")?.value.trim() || "";
      const email = document.getElementById("email")?.value.trim() || "";
      const service = document.getElementById("service")?.value || "";
      const message = document.getElementById("message")?.value.trim() || "";

      if (!name || !email || !service || !message) {
        if (formNote) {
          formNote.textContent = "Please fill in all fields before sending.";
        } else {
          alert("Please fill in all fields before sending.");
        }
        return;
      }

      // WhatsApp Number
      const whatsappNumber = "917583093883";

      const whatsappMessage =
        "Hello! I have a new portfolio inquiry.\n\n" +
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Service: " + service + "\n\n" +
        "Project Details:\n" + message;

      const whatsappURL =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(whatsappMessage);

      if (formNote) {
        formNote.textContent = "Opening WhatsApp. Please send your inquiry.";
      }

      window.open(whatsappURL, "_blank");

      contactForm.reset();
    });
  }

});
