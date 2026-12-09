// Anjitha's portfolio interactions - beginner-friendly Vanilla JavaScript

// 1. Mobile navigation toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "×" : "☰";
});

// Close the mobile menu after selecting a navigation link
navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// 2. Typing animation in the hero section
const typingText = document.getElementById("typingText");
const roles = ["BCA student", "curious learner", "beginner developer"];
let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeRole() {
  const currentRole = roles[roleIndex];

  if (deleting) {
    characterIndex--;
  } else {
    characterIndex++;
  }

  typingText.textContent = currentRole.substring(0, characterIndex);

  let delay = deleting ? 55 : 95;

  if (!deleting && characterIndex === currentRole.length) {
    deleting = true;
    delay = 1300;
  } else if (deleting && characterIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 350;
  }

  window.setTimeout(typeRole, delay);
}
typeRole();

// 3. Scroll reveal animation (respects reduced-motion preference)
const revealElements = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}

// 4. Highlight the navigation link for the section currently in view
const pageSections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((link) => link.classList.remove("active"));
      const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (activeLink) activeLink.classList.add("active");
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });

pageSections.forEach((section) => sectionObserver.observe(section));

// 5. Dark / light theme toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const lightModeOn = document.body.classList.contains("light-theme");
  themeToggle.setAttribute("aria-label", lightModeOn ? "Toggle dark mode" : "Toggle light mode");
  themeToggle.textContent = lightModeOn ? "☾" : "☼";
});

// 6. Back-to-top button
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 450);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 7. Certificate preview dialog
const certDialog = document.getElementById("certDialog");
const dialogTitle = document.getElementById("dialogTitle");
const dialogDescription = document.getElementById("dialogDescription");
const dialogClose = document.getElementById("dialogClose");

document.querySelectorAll(".cert-preview").forEach((button) => {
  button.addEventListener("click", () => {
    const certificateCard = button.closest(".cert-card");
    dialogTitle.textContent = certificateCard.querySelector("h3").textContent;
    dialogDescription.textContent = button.dataset.cert;
    certDialog.showModal();
  });
});

dialogClose.addEventListener("click", () => certDialog.close());
certDialog.addEventListener("click", (event) => {
  // Clicking outside the dialog content closes the preview
  if (event.target === certDialog) certDialog.close();
});

// 8. Contact form validation (local demo only; no server/email sending)
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const requiredFields = ["contactName", "contactEmail", "contactSubject", "contactMessage"];

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  let isValid = true;

  requiredFields.forEach((fieldId) => {
    const field = document.getElementById(fieldId);
    const isEmpty = field.value.trim() === "";
    field.classList.toggle("invalid", isEmpty);
    if (isEmpty) isValid = false;
  });

  const emailField = document.getElementById("contactEmail");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(emailField.value.trim())) {
    emailField.classList.add("invalid");
    isValid = false;
  }

  if (isValid) {
    formMessage.textContent = "Your fields look valid. This demo does not send the message; connect a backend to enable sending.";
    formMessage.className = "form-note success";
  } else {
    formMessage.textContent = "Please fill in every field and enter a valid email address.";
    formMessage.className = "form-note error";
  }
});

// Remove invalid styling as the user edits a field
requiredFields.forEach((fieldId) => {
  document.getElementById(fieldId).addEventListener("input", (event) => {
    event.target.classList.remove("invalid");
  });
});

// 9. Set the footer year automatically
document.getElementById("currentYear").textContent = new Date().getFullYear();
