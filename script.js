
document.addEventListener("DOMContentLoaded", function () {

    // Mobile Navigation
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("active");
            menuToggle.classList.toggle("active");
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
                menuToggle.classList.remove("active");
            });
        });
    }

    // Current Year
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll(
        ".section, .project-card, .service-card, .skill-card"
    );

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15
        });

        revealElements.forEach(function (element) {
            element.classList.add("reveal");
            observer.observe(element);
        });
    }

    // WhatsApp Contact Form
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const subject = document.getElementById("subject").value.trim();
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
    }

});
