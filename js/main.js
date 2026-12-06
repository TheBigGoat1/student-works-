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

// ---------- 2. Mobile menu: show/hide the links ----------
const menuButton = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
}

if (menuButton && navLinks) {
  menuButton.addEventListener("click", function () {
    setMenu(!navLinks.classList.contains("open"));
  });

  // Close the menu after choosing a link, or when Escape is pressed
  navLinks.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
      setMenu(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
      setMenu(false);
      menuButton.focus();
    }
  });
}

// ---------- 3. Greeting that depends on the time of day (Home page) ----------
const greeting = document.getElementById("greeting");

if (greeting) {
  const hour = new Date().getHours();   // 0 to 23
  let message;
  let swahili;

  if (hour < 12) {
    message = "Good morning";
    swahili = "Habari za asubuhi";
  } else if (hour < 17) {
    message = "Good afternoon";
    swahili = "Habari za mchana";
  } else {
    message = "Good evening";
    swahili = "Habari za jioni";
  }

  greeting.textContent = message + ", Comrade! Ready to train?";

  // Extension: a second greeting line in Kiswahili
  const greetingSw = document.getElementById("greeting-sw");
  if (greetingSw) {
    greetingSw.textContent = swahili + ", Comrade!";
  }
}

// ---------- 5. Dark mode (all pages) ----------
const themeButton = document.getElementById("theme-toggle");

function showTheme(isDark) {
  themeButton.setAttribute("aria-pressed", isDark);
  themeButton.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeButton.innerHTML = isDark ? "&#9728;" : "&#9790;";   // sun or moon
}

if (themeButton) {
  showTheme(document.documentElement.classList.contains("dark"));

  themeButton.addEventListener("click", function () {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    showTheme(isDark);
  });
}

// ---------- 4. Membership form: show a thank-you message (Membership page) ----------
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
