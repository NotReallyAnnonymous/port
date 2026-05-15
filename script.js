const placeholderImage = "images/project-placeholder.jpg";

const projects = [
  {
    title: "FTC Robot",
    grade: "Grade 9",
    category: "engineering",
    image: "images/a.jpg",
    summary: "This is what i contribute for my team in FTC cometition (ALLSTAR 33902).",
    about: "This is what i controbute for my team in FTC competition (ALLSTAR 33902).",
    link: "https://drive.google.com/drive/folders/1RXtWX9TJ0Qp9Zj7ruVg4-kBcg8kQpNWz?usp=sharing",
  },
  {
    title: "Selling stuff",
    grade: "Grade 8",
    category: "entrepreneurship",
    image: "images/n.jpg",
    summary: "in 8th grade i once made a small company with one of my friends and we sell stickers.",
    about: "in 8th grade i once made a small company with one of my friends and we sell stickers.",
    link: "https://drive.google.com/drive/folders/1ND_3K-WGxBZysQZ2bTQtDdXrvrl2ivOW?usp=sharing",
  },
  {
    title: "Money design",
    grade: "Grade 7",
    category: "arts",
    image: "images/photo_2026-05-15 23.09.55.jpeg",
    summary: "Making money design for 79th independence day.",
    about: "Making money design for 79th independence day.",
    link: "https://drive.google.com/drive/folders/1V_EPXeGolwzY_4D0MzuVUMeGf3TvMGES?usp=share_link",
  },
  {
    title: "Renewable energy",
    grade: "Grade 9",
    category: "science",
    image: "images/images.jpeg",
    summary: "My research on renewable energy",
    about: "My research on renewable energy, this is my favorite one because its the most interesting form on it and yes before solarpanel",
    link: "https://drive.google.com/file/d/1xPkpnVC7wB_Jf4WVfmgO9t82MV5AVzbK/view?usp=share_link",
  },
  {
    title: "NOVEL",
    grade: "Grade 9",
    category: "writing",
    image: "images/Screenshot 2026-05-15 at 23.24.22.png",
    summary: "A novel",
    about: "A Novel",
    link: "https://drive.google.com/file/d/1LK8cs3Bi4RpStQWIY1iuJnWVFFjk3UpW/view?usp=sharing",
  },
  {
    title: "Personal project",
    grade: "Grade 9",
    category: "personal",
    image: "images/Screenshot 2026-04-01 at 20.16.42.png",
    summary: "Making my own programing language and OS based of that programing language.",
    about: "im making my own OS with my own programming language called mambo programing language.",
    link: "https://drive.google.com/drive/folders/1Ybgvqe0Up1s8YAbYl1sIgECB_pIMJKav?usp=share_link",
  },
   {
    title: "Chicken.",
    grade: "Grade 8",
    category: "engineering",
    image: "images/r.png",
    summary: "designing a 3d model for the team chickembryo.",
    about: "Design.",
    link: "https://drive.google.com/file/d/1m_F4F4UbvqzCo8cdpl-j-lULsFB9LufS/view?usp=share_link",
  },
];

const filterTabs = document.querySelectorAll(".filter-tab");
const projectGrid = document.querySelector("#projectGrid");
const modalOverlay = document.querySelector("#projectModal");
const modal = modalOverlay.querySelector(".modal");
const modalClose = modalOverlay.querySelector(".modal-close");
const modalImage = modalOverlay.querySelector(".modal-image");
const modalGrade = modalOverlay.querySelector(".modal-grade");
const modalTitle = modalOverlay.querySelector("#modalTitle");
const modalAbout = modalOverlay.querySelector(".modal-about");
const modalLink = modalOverlay.querySelector(".modal-link");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
let projectCards = [];

function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-card reveal";
  card.tabIndex = 0;
  card.dataset.category = project.category;
  card.dataset.title = project.title;
  card.dataset.grade = project.grade;
  card.dataset.image = project.image;
  card.dataset.about = project.about;
  card.dataset.link = project.link;

  const image = document.createElement("img");
  image.src = project.image;
  image.alt = `${project.title} project`;
  image.loading = "lazy";
  image.addEventListener("error", () => {
    image.src = placeholderImage;
  });

  const body = document.createElement("div");
  body.className = "card-body";

  const grade = document.createElement("span");
  grade.className = "grade-label";
  grade.textContent = project.grade;

  const title = document.createElement("h3");
  title.textContent = project.title;

  const summary = document.createElement("p");
  summary.textContent = project.summary;

  body.append(grade, title, summary);
  card.append(image, body);

  card.addEventListener("click", () => openModal(card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openModal(card);
    }
  });

  return card;
}

function renderProjects() {
  projectGrid.innerHTML = "";
  projects.forEach((project) => {
    projectGrid.append(createProjectCard(project));
  });
  projectCards = document.querySelectorAll(".project-card");
}

function filterProjects(filter) {
  projectCards.forEach((card) => {
    const shouldShow = filter === "all" || card.dataset.category === filter;

    card.classList.add("is-hiding");

    setTimeout(() => {
      card.classList.toggle("hidden", !shouldShow);

      requestAnimationFrame(() => {
        if (shouldShow) {
          card.classList.remove("is-hiding");
        }
      });
    }, 170);
  });
}

function openModal(card) {
  const image = card.dataset.image;
  const imageAlt = card.querySelector("img").alt;

  modalImage.src = image;
  modalImage.alt = imageAlt;
  modalGrade.textContent = card.dataset.grade;
  modalTitle.textContent = card.dataset.title;
  modalAbout.textContent = card.dataset.about;
  modalLink.href = card.dataset.link;

  modalOverlay.classList.add("open");
  modalOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeModal() {
  modalOverlay.classList.remove("open");
  modalOverlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

renderProjects();

filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const filter = tab.dataset.filter;

    filterTabs.forEach((button) => button.classList.remove("active"));
    tab.classList.add("active");
    filterProjects(filter);
  });
});

modalClose.addEventListener("click", closeModal);

modalOverlay.addEventListener("click", (event) => {
  if (!modal.contains(event.target)) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modalOverlay.classList.contains("open")) {
    closeModal();
  }
});

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
