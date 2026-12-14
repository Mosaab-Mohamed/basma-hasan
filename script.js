const dialog = document.querySelector("dialog");
const content = dialog.querySelector(".popup-content");

for (const button of document.querySelectorAll("[data-panel]")) {
  button.addEventListener("click", () => {
    const template = document.querySelector(`template[data-content="${button.dataset.panel}"]`);
    content.replaceChildren(template.content.cloneNode(true));
    content.querySelector("h2").id = "heading";
    dialog.showModal();
    content.scrollTop = 0;
  });
}

dialog.addEventListener("click", event => {
  if (event.target === dialog || event.target.closest(".close, a")) {
    dialog.close();
  }
});

const quotes = document.querySelector(".quotes");
const slides = quotes.querySelectorAll("figure");
const dots = document.querySelectorAll(".quote-dot");
let current = 0;

function showSlide(index) {
  current = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    slide.hidden = i !== current;
    dots[i].setAttribute("aria-pressed", String(i === current));
  });
}

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => showSlide(index));
});

for (const button of document.querySelectorAll("[data-step]")) {
  button.addEventListener("click", () => showSlide(current + Number(button.dataset.step)));
}

let startX;
quotes.addEventListener("touchstart", event => {
  startX = event.touches[0].clientX;
}, { passive: true });

quotes.addEventListener("touchend", event => {
  const distance = event.changedTouches[0].clientX - startX;
  if (Math.abs(distance) > 50) showSlide(current + (distance < 0 ? 1 : -1));
});
