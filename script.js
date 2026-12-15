// Tells the CSS that JavaScript is running (used for fade-in animations)
document.documentElement.classList.add("js");

var navToggle = document.getElementById("nav-toggle");
var navLinks = document.getElementById("nav-links");
var links = document.querySelectorAll(".nav-links a");
var toTop = document.getElementById("to-top");
var themeToggle = document.getElementById("theme-toggle");

// Restore the saved color theme and let visitors switch between light and dark.
var savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
}
function updateThemeToggle() {
  var isDark = document.documentElement.getAttribute("data-theme") === "dark";
  themeToggle.textContent = isDark ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.setAttribute("aria-pressed", isDark);
  themeToggle.title = isDark ? "Switch to light mode" : "Switch to dark mode";
}
updateThemeToggle();
themeToggle.addEventListener("click", function () {
  var isDark = document.documentElement.getAttribute("data-theme") !== "dark";
  if (isDark) {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("portfolio-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("portfolio-theme", "light");
  }
  updateThemeToggle();
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Show initials if the profile photo is missing
var photo = document.getElementById("profile-img");
var frame = document.getElementById("photo-frame");
function checkPhoto() {
  if (!photo.complete || photo.naturalWidth === 0) {
    frame.classList.add("no-photo");
  }
}
photo.addEventListener("error", function () {
  frame.classList.add("no-photo");
});
if (photo.complete) {
  checkPhoto();
}

// Mobile menu
function closeMenu() {
  navLinks.classList.remove("open");
  navToggle.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
}
navToggle.addEventListener("click", function () {
  var isOpen = navLinks.classList.toggle("open");
  navToggle.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", isOpen);
});
for (var i = 0; i < links.length; i++) {
  links[i].addEventListener("click", closeMenu);
}

// Fade-in when sections enter the screen
var revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach(function (el) {
  revealObserver.observe(el);
});

// Highlight the nav link of the section currently on screen
var sections = document.querySelectorAll("main section[id]");
var activeObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      links.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
      });
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
sections.forEach(function (section) {
  activeObserver.observe(section);
});

// Back-to-top button
window.addEventListener("scroll", function () {
  toTop.classList.toggle("show", window.scrollY > 500);
});
toTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
