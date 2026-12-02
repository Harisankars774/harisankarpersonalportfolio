
document.addEventListener("DOMContentLoaded", function () {

  // Update the copyright year automatically.
  document.getElementById("year").textContent = new Date().getFullYear();


  // Simple typing effect in the hero section.
  const typingText = document.getElementById("typingText");

  const words = [
    "Developer",
    "Problem Solver",
    "Lifelong Learner"
  ];

  let wordIndex = 0;
  let charIndex = words[0].length;
  let deleting = false;

  function typeEffect() {

    const currentWord = words[wordIndex];

    if (deleting) {
      charIndex--;
      typingText.textContent = currentWord.substring(0, charIndex);
    }
    else {
      charIndex++;
      typingText.textContent = currentWord.substring(0, charIndex);
    }

    let delay = deleting ? 55 : 100;

    if (!deleting && charIndex === currentWord.length) {
      deleting = true;
      delay = 1200;
    }
    else if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 300;
    }

    setTimeout(typeEffect, delay);
  }

  if (typingText) {
    setTimeout(typeEffect, 1500);
  }


  // Reveal elements as they enter the viewport.
  const revealObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }

    });

  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(function (element) {
    revealObserver.observe(element);
  });


  // Fill the certificate modal with the selected certificate.
  const certificateModal = document.getElementById("certificateModal");

  if (certificateModal) {

    certificateModal.addEventListener("show.bs.modal", function (event) {

      const button = event.relatedTarget;

      document.getElementById("certificateModalImage").src =
        button.getAttribute("data-certificate");

      document.getElementById("certificateModalTitle").textContent =
        button.getAttribute("data-title");

    });

  }


  // Close the mobile navigation after selecting a section.
  document.querySelectorAll(".navbar-nav .nav-link").forEach(function (link) {

    link.addEventListener("click", function () {

      const nav = document.getElementById("mainNav");

      if (nav && nav.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }

    });

  });


  // Highlight the navigation link for the section currently in view.
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link[href^='#']");

  function updateActiveLink() {

    let currentSection = "home";

    sections.forEach(function (section) {

      if (window.scrollY >= section.offsetTop - 150) {
        currentSection = section.id;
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

});
