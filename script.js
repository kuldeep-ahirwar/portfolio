// =========================================
// KULDEEP PORTFOLIO - JAVASCRIPT
// =========================================

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const navLinks = document.querySelectorAll(".nav-link");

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

// Highlight the current navigation section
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

// Reveal elements when they enter the screen
const revealItems = document.querySelectorAll(
  ".skill-card, .project-card, .service-item, .process-card, .blog-card, .about-copy"
);

revealItems.forEach(function (item) {
  item.classList.add("reveal");
});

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
  revealObserver.observe(item);
});

// Contact form: opens the visitor's email app with the form details.
// Replace this email address with your own email address.
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
const yourEmail = "your.email@example.com";

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();

  // Your WhatsApp Number
            const whatsappNumber = "917583093883";

            if (!name || !email || !message) {
                alert("Please fill in all required fields.");
                return;
            }

            const whatsappMessage =
                "Hello! I have a new website inquiry.%0A%0A" +
                "Name: " + encodeURIComponent(name) + "%0A" +
                "Email: " + encodeURIComponent(email) + "%0A" +
                "Service: " + encodeURIComponent(subject || "Not specified") + "%0A" +
                "Project Details: " + encodeURIComponent(message);

            const whatsappURL =
                "https://wa.me/" + whatsappNumber +
                "?text=" + whatsappMessage;

            window.open(whatsappURL, "_blank");

            contactForm.reset();
});
