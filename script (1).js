/* =========================================================
   PRATIK SUNAR — PORTFOLIO SCRIPT
   Small, beginner-friendly JavaScript for:
   1. Toggling the mobile navigation menu
   2. Handling the contact form (no backend — just a
      friendly confirmation message)
   3. Auto-updating the footer year
   ========================================================= */

// ---------- 1. MOBILE MENU TOGGLE ----------
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close the mobile menu automatically when a link is clicked
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// ---------- 2. CONTACT FORM HANDLING ----------
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (event) => {
  // Stop the page from reloading (default form behavior)
  event.preventDefault();

  // In a real project, you'd send this data to a server or
  // a service like Formspree/EmailJS. For now, we just show
  // a friendly thank-you message.
  formStatus.textContent = "Thanks for reaching out! I'll get back to you soon. 💌";

  // Clear the form fields
  contactForm.reset();

  // Clear the message after a few seconds
  setTimeout(() => {
    formStatus.textContent = "";
  }, 5000);
});

// ---------- 3. FOOTER YEAR ----------
document.getElementById("year").textContent = new Date().getFullYear();
