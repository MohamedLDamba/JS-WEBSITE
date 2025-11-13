const slides = document.querySelectorAll(".review-item");
const buttons = document.querySelectorAll(".slide-ctrl-container button");

let current = Math.floor(Math.random() * slides.length);
let next = current < slides.length - 1 ? current + 1 : 0;
let prev = current > 0 ? current - 1 : slides.length - 1;

const update = () => {
  slides.forEach((slide, index) => {
    slide.classList.remove("active", "prev", "next");

    if (index === current) slide.classList.add("active");
    if (index === next) slide.classList.add("next");
    if (index === prev) slide.classList.add("prev");
  });
};

const goToNum = (number) => {
  current = number;
  next = current < slides.length - 1 ? current + 1 : 0;
  prev = current > 0 ? current - 1 : slides.length - 1;
  update();
};

const goToNext = () =>
  current < slides.length - 1 ? goToNum(current + 1) : goToNum(0);

const goToPrev = () =>
  current > 0 ? goToNum(current - 1) : goToNum(slides.length - 1);

buttons.forEach((btn, i) => {
  btn.addEventListener("click", () => (i === 0 ? goToPrev() : goToNext()));
});

update(); // initialize
