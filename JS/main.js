const theme = "theme";
const dataTheme = "data-theme";
const themeTab = ".theme-tab";
const switcherBtn = ".switcher-btn";
const dark = "dark";
const light = "light";
const open = "open";
const active = "active";

const modalOpen = "[data-open]";
const modalClose = "[data-close]";
const isVisible = "is-visible";

const dataFilter = "[data-filter]";
const portfolioData = "[data-item]";

const root = document.documentElement;

/* Theme */
const toggleTheme = document.querySelector(themeTab);
const switcher = document.querySelectorAll(switcherBtn);
const currentTheme = localStorage.getItem(theme);

/* Portfolio Data */
const portfolioDataList = [
  {
    category: "web",
    title: "Food Website",
    img: "./assets/images/week-8-image-assets/portfolio-1.jpg",
    label: "Web Development",
  },
  {
    category: "ui",
    title: "Skate Website",
    img: "./assets/images/week-8-image-assets/portfolio-2.jpg",
    label: "UI Design",
  },
  {
    category: "web",
    title: "Eating Website",
    img: "./assets/images/week-8-image-assets/portfolio-3.jpg",
    label: "Web Development",
  },
  {
    category: "ui",
    title: "Cool Design",
    img: "./assets/images/week-8-image-assets/portfolio-4.jpg",
    label: "UI Design",
  },
  {
    category: "app",
    title: "Game App",
    img: "./assets/images/week-8-image-assets/portfolio-5.jpg",
    label: "App Development",
  },
  {
    category: "app",
    title: "Gambling App",
    img: "./assets/images/week-8-image-assets/portfolio-6.jpg",
    label: "App Development",
  },
  {
    category: "app",
    title: "Money Website",
    img: "./assets/images/week-8-image-assets/portfolio-7.jpg",
    label: "App Development",
  },
  {
    category: "ui",
    title: "Fantastic Design",
    img: "./assets/images/week-8-image-assets/portfolio-8.jpg",
    label: "UI Design",
  },
];

const portfolioProjects = [
  {
    id: "web-1",
    category: "web",
    label: "Web Development",
    title: "Food Website",
    img: "./assets/images/week-8-image-assets/portfolio-1.jpg",
    description: [
      "My first awesome website.",
      "It’s simply dummy text of the printing and typesetting industry.",
      "Lorem Ipsum has been the industry's standard dummy text.",
    ],
  },
  {
    id: "web-2",
    category: "ui",
    label: "UI Design",
    title: "Skate Website",
    img: "./assets/images/week-8-image-assets/portfolio-2.jpg",
    description: [
      "Skate website UI design concept.",
      "Lorem Ipsum has been the industry’s standard dummy text.",
      "Built with HTML, CSS, and design best practices.",
    ],
  },
  {
    id: "web-3",
    category: "web",
    label: "Web Development",
    title: "Eating Website",
    img: "./assets/images/week-8-image-assets/portfolio-3.jpg",
    description: [
      "A restaurant landing page design.",
      "Simple, responsive, and fast.",
      "Created using modern front-end techniques.",
    ],
  },
  {
    id: "ui-1",
    category: "ui",
    label: "UI Design",
    title: "Cool Design",
    img: "./assets/images/week-8-image-assets/portfolio-4.jpg",
    description: [
      "A modern UI concept with a unique color palette.",
      "Demonstrates layout and typography skills.",
      "Developed using Figma and implemented with CSS Grid.",
    ],
  },
  {
    id: "app-1",
    category: "app",
    label: "App Development",
    title: "Game App",
    img: "./assets/images/week-8-image-assets/portfolio-5.jpg",
    description: [
      "Mobile game app concept.",
      "Built with JavaScript and minimal framework dependencies.",
      "Optimized for both Android and iOS.",
    ],
  },
  {
    id: "app-2",
    category: "app",
    label: "App Development",
    title: "Gambling App",
    img: "./assets/images/week-8-image-assets/portfolio-6.jpg",
    description: [
      "Casino app prototype design.",
      "Emphasizes clean layout and user flow.",
      "Shows off responsive UI for all screen sizes.",
    ],
  },
  {
    id: "app-3",
    category: "app",
    label: "App Development",
    title: "Money Website",
    img: "./assets/images/week-8-image-assets/portfolio-7.jpg",
    description: [
      "Finance management platform UI.",
      "Integrates charts and transaction visualizations.",
      "Designed for both desktop and mobile views.",
    ],
  },
  {
    id: "ui-2",
    category: "ui",
    label: "UI Design",
    title: "Fantastic Design",
    img: "./assets/images/week-8-image-assets/portfolio-8.jpg",
    description: [
      "Creative portfolio layout.",
      "Explores animation and micro-interaction design.",
      "Built as part of a design challenge.",
    ],
  },
];

const portfolioGridContainer = document.querySelector(".portfolio-grid");
const modalsContainer = document.getElementById("modals-container");

/* Build Portfolio Cards Dynamically */
portfolioGridContainer.innerHTML = "";

portfolioDataList.forEach((item, index) => {
  const card = document.createElement("div");
  card.classList.add("portfolio-card");
  card.dataset.item = item.category;

  card.innerHTML = `
    <div class="card-body">
      <img src="${item.img}" alt="${item.title}" />
      <a href="#" class="card-popup-box" data-open="${portfolioProjects[index].id}">
        <div>${item.label}</div>
        <h3>${item.title}</h3>
      </a>
    </div>
  `;

  portfolioGridContainer.appendChild(card);
});

/* Theme Functions */
const setActive = (elm, selector) => {
  if (document.querySelector(`${selector}.${active}`) !== null) {
    document.querySelector(`${selector}.${active}`).classList.remove(active);
  }
  elm.classList.add(active);
};

const setTheme = (val) => {
  if (val === dark) {
    root.setAttribute(dataTheme, dark);
    localStorage.setItem(theme, dark);
  } else {
    root.setAttribute(dataTheme, light);
    localStorage.setItem(theme, light);
  }
};

if (currentTheme) {
  root.setAttribute(dataTheme, currentTheme);
  switcher.forEach((btn) => btn.classList.remove(active));
  if (currentTheme === dark) switcher[1].classList.add(active);
  else switcher[0].classList.add(active);
}

toggleTheme.addEventListener("click", function () {
  const tab = this.parentElement.parentElement;
  tab.classList.toggle(open);
});

switcher.forEach((elm) => {
  elm.addEventListener("click", function () {
    const toggle = this.dataset.toggle;
    setActive(elm, switcherBtn);
    setTheme(toggle);
  });
});

/* Search & Filter */
const searchBox = document.querySelector("#search");
const portfolioItems = document.querySelectorAll(".portfolio-card");

searchBox.addEventListener("keyup", (e) => {
  const searchInput = e.target.value.toLowerCase().trim();
  portfolioItems.forEach((card) => {
    if (card.dataset.item.includes(searchInput)) card.style.display = "block";
    else card.style.display = "none";
  });
});

const filterLink = document.querySelectorAll(dataFilter);

filterLink.forEach((link) => {
  link.addEventListener("click", function () {
    setActive(link, ".filter-link");
    const filter = this.dataset.filter;
    portfolioItems.forEach((card) => {
      card.style.display =
        filter === "all" || card.dataset.item === filter ? "block" : "none";
    });
  });
});

/* Modal Handling */
const openModal = (id) => {
  if (!document.getElementById(id)) {
    // Build modal dynamically
    const project = portfolioProjects.find((p) => p.id === id);
    const modal = document.createElement("div");
    modal.classList.add("modal");
    modal.id = project.id;
    modal.dataset.animation = "slideInOutTop";

    modal.innerHTML = `
      <div class="modal-dialog">
        <header class="modal-header">
          <h3>${project.title}</h3>
          <i class="fas fa-times" data-close></i>
        </header>
        <div class="modal-body">
          <div class="img-wrapper">
            <img src="${project.img}" alt="portfolio image" />
          </div>
          <div class="text-wrapper">
            ${project.description.map((desc) => `<p>${desc}</p>`).join("")}
          </div>
        </div>
      </div>
    `;
    modalsContainer.appendChild(modal);

    // Add close functionality
    modal.querySelector("[data-close]").addEventListener("click", () => {
      modal.classList.remove(isVisible);
      document.body.classList.remove("modal-open");
    });
  }

  document.getElementById(id).classList.add(isVisible);
  document.body.classList.add("modal-open");
};

/* Open Card Modals */
document.querySelectorAll(".card-popup-box").forEach((elm) => {
  elm.addEventListener("click", (e) => {
    e.preventDefault();
    const modalId = elm.dataset.open;
    openModal(modalId);
  });
});

/* Handle "About Me" and "Contact" navigation links */
/* Handle "About Me" and "Contact" navigation links */
document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", (e) => {
    const modalId = button.dataset.open;
    const modal = document.getElementById(modalId);

    if (modal) {
      modal.classList.add(isVisible);
      // ✅ Only lock scroll for small modals (portfolio popups)
      // if (!modal.classList.contains("full-site-modal")) {
      document.body.classList.add("modal-open");
      // }
    }
  });
});

/* Handle closing for full-site modals */
document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => {
    const targetModal = button.closest(".full-site-modal, .modal");
    if (targetModal) targetModal.classList.remove("is-visible");
    document.body.classList.remove("modal-open");
  });
});

/* Close by click outside or Escape */
document.addEventListener("click", (e) => {
  if (
    e.target.classList.contains("modal") &&
    e.target.classList.contains(isVisible)
  ) {
    e.target.classList.remove(isVisible);
  }
});

document.addEventListener("keyup", (e) => {
  if (e.key === "Escape") {
    document
      .querySelectorAll(".modal.is-visible, .full-site-modal.is-visible")
      .forEach((m) => m.classList.remove(isVisible));
  }
});

const elmsDisplayed = getComputedStyle(root).getPropertyValue(
  "--marquee-elms-displayed"
);
const marqueeContent = document.querySelector("ul.marquee-content");
root.style.setProperty("--marquee-elms", marqueeContent.children.length);

for (let i = 0; i < elmsDisplayed; i += 1) {
  marqueeContent.appendChild(marqueeContent.children[i].cloneNode(true));
}
