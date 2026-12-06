// Create a card for each portfolio project
function cardHTML(p) {
  const detailLink = p.id <= 2 ? "detail.html" : p.image;
  const linkText = p.id <= 2 ? "View Case Study" : "View Design";

  return `
    <div class="col-12 md:col-6 lg:col-4">
      <article class="card h-100">
        <img src="${p.image}" alt="${p.alt}">

        <div class="card-body d-flex flex-column">
          <p class="number">${p.id}</p>

          <h3 class="card-title">${p.title}</h3>

          <p>${p.course} · ${p.category}</p>

          <p>${p.description}</p>
           <a class="card-link" href="detail.html">Details</a>
          <button type="button"
            class="btn-solid theme-primary mt-auto save-btn"
            data-id="${p.id}"
            aria-pressed="false">
            Save
          </button>
        </div>
      </article>
    </div>`;
}

// Display all project cards
const projectList = document.querySelector("#projectList");

if (projectList) {
  projectList.innerHTML = projects.map(cardHTML).join("");
}

// Switch between light and dark mode
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";
  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", goDark);
});

// Store saved project IDs and update the counter
const savedIds = [];
const savedCount = document.querySelector("#savedCount");

if (projectList) {
  projectList.addEventListener("click", event => {
    const btn = event.target.closest(".save-btn");
    if (!btn) return;

    const id = Number(btn.dataset.id);
    const isSaved = btn.classList.toggle("is-saved");

    btn.textContent = isSaved ? "Saved" : "Save";
    btn.setAttribute("aria-pressed", isSaved);

    if (isSaved) {
      savedIds.push(id);
    } else {
      savedIds.splice(savedIds.indexOf(id), 1);
    }

    savedCount.textContent = savedIds.length;
  });
}

// Show or hide the additional reflection text
const moreText = document.querySelector("#moreText");
const readMoreBtn = document.querySelector("#readMoreBtn");

if (readMoreBtn && moreText) {
  readMoreBtn.addEventListener("click", () => {
    const isHidden = moreText.classList.toggle("d-none");
    readMoreBtn.textContent = isHidden ? "Read More" : "Show Less";
    readMoreBtn.setAttribute("aria-expanded", !isHidden);
  });
}

// Update the message character counter
const message = document.querySelector("#message");
const charCount = document.querySelector("#charCount");

if (message && charCount) {
  message.addEventListener("input", () => {
    charCount.textContent = `${message.value.length} / 500 characters`;
  });
}

// Handle contact form submission
const contactForm = document.querySelector("#contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const firstName = document.querySelector("#firstName");
    const confirmBox = document.querySelector("#confirmBox");

    confirmBox.textContent = `Thanks, ${firstName.value}! Your form has been completed successfully.`;
    confirmBox.classList.remove("d-none");

    contactForm.reset();
    charCount.textContent = "0 / 500 characters";
  });
}
