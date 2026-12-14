const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => navLinks.classList.toggle("show"));
  navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => navLinks.classList.remove("show")));
}

// Reveal sections as they enter the screen.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

// Animate the homepage statistics.
const counters = document.querySelectorAll(".counter");
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.target);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 45));
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current + "+";
      if (current >= target) clearInterval(timer);
    }, 28);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });
counters.forEach(counter => counterObserver.observe(counter));

// Front-end-only contact form demo. It does not send or save email.
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    document.getElementById("formStatus").textContent =
      "Thank you! Your message passed validation. (Demo only — not sent.)";
    contactForm.reset();
  });
}

// Demo chat pop-up.
const chatBtn = document.getElementById("chatBtn");
const chatPop = document.getElementById("chatPop");
const closeChat = document.getElementById("closeChat");
if (chatBtn && chatPop) chatBtn.addEventListener("click", () => chatPop.classList.toggle("open"));
if (closeChat && chatPop) closeChat.addEventListener("click", () => chatPop.classList.remove("open"));


// Dark / Light theme toggle. The selected theme is remembered in this browser.
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("nexatech-theme") || "dark";
document.body.dataset.theme = savedTheme;

function updateThemeButton() {
  if (!themeToggle) return;
  const isLight = document.body.dataset.theme === "light";
  themeToggle.textContent = isLight ? "☾ Dark" : "☀ Light";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
}
updateThemeButton();

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
    document.body.dataset.theme = nextTheme;
    localStorage.setItem("nexatech-theme", nextTheme);
    updateThemeButton();
  });
}
<script src="script.js"></script>
