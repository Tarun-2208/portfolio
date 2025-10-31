const navToggle = document.querySelector(".nav__toggle");
const navLinks = document.querySelector(".nav__links");
const yearSpan = document.getElementById("year");
const toTop = document.querySelector(".to-top");

if (navToggle && navLinks) {
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("is-open");
    navToggle.setAttribute(
      "aria-expanded",
      navLinks.classList.contains("is-open")
    );
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

window.addEventListener("scroll", () => {
  if (toTop) {
    if (window.scrollY > 240) {
      toTop.classList.add("is-visible");
    } else {
      toTop.classList.remove("is-visible");
    }
  }
});
