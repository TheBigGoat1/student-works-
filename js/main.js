/* =========================================================
   StageFitness - main script (EXTERNAL JAVASCRIPT)
   Every page loads this file with:
   <script src="js/main.js"></script>
   ========================================================= */

// ---------- 1. Put the current year in the footer ----------
const yearSpan = document.getElementById("year");

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// ---------- 2. Hamburger menu on small screens ----------
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");   // add or remove "open"
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });
}

// ---------- 3. Membership form: show a thank-you message (Membership page) ----------
const joinForm = document.getElementById("join-form");

if (joinForm) {
  joinForm.addEventListener("submit", function (event) {
    // The browser has already checked the "required", "type" and "pattern" rules.
    event.preventDefault();   // stop the page from reloading (we have no server yet)

    const name = document.getElementById("fullname").value.trim();
    const plan = joinForm.querySelector('input[name="plan"]:checked').value;
    const interests = Array.from(joinForm.querySelectorAll('input[name="interests"]:checked'))
      .map(function (box) { return box.value; });
    const formMessage = document.getElementById("form-message");

    let text = "Thank you, " + name + "! Your " + plan + " membership request has been received.";
    if (interests.length > 0) {
      text += " We have noted your interest in " + interests.join(", ") + ".";
    }
    text += " Visit the front desk with your ID to activate it.";

    formMessage.textContent = text;
    formMessage.hidden = false;   // make the message visible
    formMessage.scrollIntoView({ behavior: "smooth", block: "center" });

    joinForm.reset();             // empty the form
  });
}
