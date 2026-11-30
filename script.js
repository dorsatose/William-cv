// Tell the CSS that JavaScript works, so the scroll animations can be used.
document.documentElement.classList.add("js");

// 1. The light follows the mouse: give CSS the mouse position.
document.addEventListener("mousemove", function (event) {
  document.body.style.setProperty("--x", event.clientX + "px");
  document.body.style.setProperty("--y", event.clientY + "px");
});

// 2. Sections and jobs fade up when they come into view.
var items = document.querySelectorAll("section, .job");
var revealer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealer.unobserve(entry.target);   // only animate once
    }
  });
}, { threshold: 0.15 });
items.forEach(function (item) {
  item.classList.add("reveal");
  revealer.observe(item);
});

// 3. The menu shows which section you are reading.
var menuLinks = document.querySelectorAll("nav a");
var spy = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      menuLinks.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
      });
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });   // "reading" = the middle of the screen
document.querySelectorAll("section").forEach(function (section) { spy.observe(section); });

// 4. The words after "Technical Lead &" type and erase themselves.
var words = ["Software Engineer", "AI Builder", "Product Maker", "Problem Solver"];
var typed = document.getElementById("typed");
var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var wordIndex = 0;
var letters = words[0].length;
var erasing = true;

function typeStep() {
  var word = words[wordIndex];
  typed.textContent = word.slice(0, letters);

  if (erasing) {
    letters--;
    if (letters < 0) {                       // word is gone: go to the next one
      erasing = false;
      wordIndex = (wordIndex + 1) % words.length;
      letters = 0;
    }
    setTimeout(typeStep, 45);
  } else {
    letters++;
    if (letters > words[wordIndex].length) { // word is complete: wait, then erase
      erasing = true;
      letters = words[wordIndex].length;
      setTimeout(typeStep, 2200);
      return;
    }
    setTimeout(typeStep, 90);
  }
}
if (!calm) setTimeout(typeStep, 2500);
