const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const menu = document.querySelector("[data-menu]");
const courseButtons = document.querySelectorAll("[data-course-filter]");
const courseCards = document.querySelectorAll("[data-course]");
const priceButtons = document.querySelectorAll("[data-price-filter]");
const priceRows = document.querySelectorAll("[data-price]");
const dialog = document.querySelector("[data-dialog]");
const dialogImage = document.querySelector("[data-dialog-image]");

function setHeaderState() {
  header.classList.toggle("is-scrolled", window.scrollY > 20);
}

function closeMenu() {
  menu.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

menuToggle.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

courseButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.courseFilter;
    courseButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    courseCards.forEach((card) => {
      card.classList.toggle("is-hidden", filter !== "all" && card.dataset.course !== filter);
    });
  });
});

priceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.priceFilter;
    priceButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    priceRows.forEach((row) => {
      const values = row.dataset.price.split(" ");
      row.classList.toggle("is-hidden", !values.includes(filter));
    });
  });
});

document.querySelectorAll("[data-gallery]").forEach((button) => {
  button.addEventListener("click", () => {
    dialogImage.src = button.dataset.gallery;
    dialogImage.alt = button.querySelector("img").alt;
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
      document.body.classList.add("no-scroll");
    }
  });
});

document.querySelector("[data-dialog-close]").addEventListener("click", () => {
  dialog.close();
});

dialog.addEventListener("close", () => {
  document.body.classList.remove("no-scroll");
});

dialog.addEventListener("click", (event) => {
  const rect = dialog.getBoundingClientRect();
  const clickedOutside =
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom;

  if (clickedOutside) {
    dialog.close();
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
