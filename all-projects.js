
// Infinite Scroll Functionality

document.addEventListener("DOMContentLoaded", () => {

  const projectGrid = document.getElementById("all-projects-grid");
  const loader = document.getElementById("projects-loader");
  const endMessage = document.getElementById("projects-end");
  const sentinel = document.getElementById("scroll-sentinel");

  if (!projectGrid || !loader || !endMessage || !sentinel) return;

  let loadedProjects = 0;
  let isLoading = false;

  const projectsPerLoad = 4;

  let observer;


  // Generate Project Card

  function createProjectCard(project) {

    const card = document.createElement("article");

    card.className = "all-project-card";

    card.innerHTML = `
      <a href="${project.link}" class="all-project-image">
        <img
          src="${project.image}"
          alt="${project.title} website preview"
          loading="lazy"
        >
      </a>

      <div class="all-project-info">

        <div>
          <h3>
            <a href="${project.link}">
              ${project.title}
            </a>
          </h3>

          <p>${project.description}</p>
        </div>

        <a href="${project.link}"
           class="all-project-arrow"
           aria-label="View ${project.title} case study">
          ↗
        </a>

      </div>

      <div class="all-project-tags">
        ${project.tags.map(tag => `<span>${tag}</span>`).join("")}
      </div>
    `;

    return card;

  }


  // Load More Projects

  function loadProjects() {

    if (isLoading) return;

    if (loadedProjects >= projects.length) {
      endMessage.hidden = false;
      observer?.disconnect();
      return;
    }

    isLoading = true;

    loader.classList.add("active");

    const nextProjects = projects.slice(
      loadedProjects,
      loadedProjects + projectsPerLoad
    );

    nextProjects.forEach(project => {
      projectGrid.appendChild(
        createProjectCard(project)
      );
    });

    loadedProjects += nextProjects.length;

    loader.classList.remove("active");

    isLoading = false;

    if (loadedProjects >= projects.length) {
      endMessage.hidden = false;
      observer?.disconnect();
    }

  }


  // Detect Scrolling

  observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {
        loadProjects();
      }

    });

  }, {
    root: null,
    rootMargin: "200px",
    threshold: 0
  });


  // Initial Projects

  loadProjects();

  if (loadedProjects < projects.length) {
    observer.observe(sentinel);
  }

});
