// Create a card for each portfolio project
function cardHTML(p) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <article class="card h-100">
        <img src="${p.image}" alt="${p.alt}">

        <div class="card-body d-flex flex-column">
          <p class="number">${p.id}</p>

          <h3 class="card-title">${p.title}</h3>

          <p>${p.course} · ${p.category}</p>

          <p>${p.description}</p>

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

projectList.innerHTML = projects.map(cardHTML).join("");
