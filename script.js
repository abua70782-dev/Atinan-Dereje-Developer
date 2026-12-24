// =========================================================
// 1. MOBILE NAVIGATION DRAWER TOGGLE
// =========================================================
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const navMenu = document.getElementById("nav-menu");

mobileMenuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

// Close mobile menu when a navigation link is clicked
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const resourceCards = document.querySelectorAll(".resource-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Remove active class from all buttons and add to clicked one
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const selectedCategory = button.getAttribute("data-filter");

      // Show or hide cards based on selected category
      resourceCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");

        if (selectedCategory === "all" || selectedCategory === cardCategory) {
          card.classList.remove("hide");
        } else {
          card.classList.add("hide");
        }
      });
    });
  });
});

// =========================================================
// 2. DARK MODE TOGGLE WITH LOCALSTORAGE MEMORY
// =========================================================
const themeBtn = document.getElementById("theme-toggle");

// Apply saved theme preference on page load
if (localStorage.getItem("portfolio-theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");

  themeBtn.innerHTML = isDark
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';

  localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
});

// =========================================================
// 3. PROJECT CATEGORY FILTER (All / Frontend / Full-Stack / JS)
// =========================================================
const filterButtons = document.querySelectorAll(".filter-btn");
const projectGrid = document.getElementById("project-grid");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Update active button state
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const selectedCategory = btn.getAttribute("data-filter");
    const allCards = projectGrid.querySelectorAll(".project-card");

    allCards.forEach((card) => {
      const cardCategory = card.getAttribute("data-category");
      if (selectedCategory === "all" || cardCategory === selectedCategory) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// =========================================================
// 4. LIVE DOM PROJECT PUBLISHER (With Black Image Box)
// =========================================================
const addProjBtn = document.getElementById("add-proj-btn");

addProjBtn.addEventListener("click", () => {
  const titleInput = document.getElementById("proj-title");
  const categoryInput = document.getElementById("proj-category");
  const techInput = document.getElementById("proj-tech");
  const descInput = document.getElementById("proj-desc");

  const title = titleInput.value.trim();
  const category = categoryInput.value;
  const techRaw = techInput.value.trim();
  const desc = descInput.value.trim();

  if (!title || !desc) {
    return;
  }

  const labelMap = {
    frontend: "Frontend",
    fullstack: "Full-Stack",
    javascript: "JavaScript DOM"
  };

  const techBadges = (techRaw || "HTML, CSS, JS")
    .split(",")
    .map((item) => `<span>${item.trim()}</span>`)
    .join("");

  // Create new project card element
  const article = document.createElement("article");
  article.className = "card project-card";
  article.setAttribute("data-category", category);

  article.innerHTML = `
    <div class="project-top">
      <span class="project-badge">${labelMap[category]}</span>
      <div class="project-links">
        <a href="#" title="Source Code"><i class="fa-brands fa-github"></i></a>
        <a href="#" title="Live Demo"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>
      </div>
    </div>
    <div class="project-black-box">PROJECT IMAGE</div>
    <h3>${title}</h3>
    <p>${desc}</p>
    <div class="project-tech">${techBadges}</div>
  `;

  projectGrid.appendChild(article);

  // Clear form inputs
  titleInput.value = "";
  techInput.value = "";
  descInput.value = "";
});

// =========================================================
// 5. DOWNLOAD / PRINT RESUME (CV) BUTTON
// =========================================================
const downloadCvBtn = document.getElementById("download-cv-btn");

downloadCvBtn.addEventListener("click", () => {
  window.print();
});

// =========================================================
// 6. CONTACT FORM SUBMISSION HANDLER
// =========================================================
const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("sender-name").value.trim();
  feedback.innerHTML = `<i class="fa-solid fa-circle-check"></i> Galatoomi, ${name}! Your message to Atinan Dereje has been sent.`;
  contactForm.reset();
});
