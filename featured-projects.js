
// =================================
// FEATURED PROJECT GALLERY
// =================================

(() => {

  function initializeFeaturedProjects() {

    const track = document.getElementById(
      "featured-projects"
    );

    if (!track || typeof projects === "undefined") {
      return;
    }

    const previousButton = document.getElementById(
      "gallery-prev"
    );

    const nextButton = document.getElementById(
      "gallery-next"
    );

    const progressBar = document.getElementById(
      "gallery-progress"
    );


    // =================================
    // GET FEATURED PROJECTS
    // =================================

    const featuredProjects = projects
      .filter(project => project.featured)
      .slice(0, 4);

    const totalProjects = featuredProjects.length;


    // =================================
    // GENERATE PROJECT CARDS
    // =================================

    track.innerHTML = featuredProjects.map(
      (project, index) => `

        <a href="${project.link}"
           class="gallery-project-card"
           draggable="false">

          <div class="gallery-project-image">

            <img src="${project.image}"
                 alt="${project.title}"
                 loading="lazy"
                 draggable="false">

            <div class="gallery-project-overlay"
                 aria-hidden="true">

              <span>&#8599;</span>

            </div>

          </div>


          <div class="gallery-project-info">

            <span class="gallery-project-number">

              ${String(index + 1).padStart(2, "0")}
              /
              ${String(totalProjects).padStart(2, "0")}

            </span>


            <div class="gallery-project-title-row">

              <h3>${project.title}</h3>

              <span class="gallery-project-arrow"
                    aria-hidden="true">

                &#8599;

              </span>

            </div>


            <p class="gallery-project-description-text">

              ${project.description}

            </p>


            <div class="gallery-project-tags">

              ${(project.tags || []).map(tag => `

                <span>${tag}</span>

              `).join("")}

            </div>

          </div>

        </a>

      `
    ).join("");


    // =================================
    // SCROLL DISTANCE
    // =================================

    function getScrollDistance() {

      const card = track.querySelector(
        ".gallery-project-card"
      );

      if (!card) return track.clientWidth;

      const styles = window.getComputedStyle(track);

      const gap = parseFloat(styles.columnGap) || 0;

      return card.getBoundingClientRect().width + gap;

    }


    function getScrollBehavior() {

      return window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ? "auto" : "smooth";

    }


    // =================================
    // NAVIGATION ARROWS
    // =================================

    previousButton?.addEventListener("click", () => {

      track.scrollBy({

        left: -getScrollDistance(),
        behavior: getScrollBehavior()

      });

    });


    nextButton?.addEventListener("click", () => {

      track.scrollBy({

        left: getScrollDistance(),
        behavior: getScrollBehavior()

      });

    });


    // =================================
    // UPDATE PROGRESS BAR
    // =================================

    function updateGallery() {

      const scrollWidth = track.scrollWidth;

      const visibleWidth = track.clientWidth;

      const maxScroll = scrollWidth - visibleWidth;

      const scrollLeft = Math.max(
        0,
        Math.min(track.scrollLeft, maxScroll)
      );

      const hasOverflow = maxScroll > 2;


      // Update Progress Indicator

      if (progressBar) {

        const visibleRatio = scrollWidth > 0
          ? Math.min(visibleWidth / scrollWidth, 1)
          : 1;

        const progress = hasOverflow
          ? scrollLeft / maxScroll
          : 0;

        const barWidth = visibleRatio * 100;

        const offset = visibleRatio > 0
          ? progress * (1 - visibleRatio)
            / visibleRatio * 100
          : 0;

        progressBar.style.width = `${barWidth}%`;

        progressBar.style.transform =
          `translateX(${offset}%)`;

      }


      // Enable / Disable Navigation Buttons

      if (previousButton) {

        previousButton.disabled =
          !hasOverflow || scrollLeft <= 2;

      }

      if (nextButton) {

        nextButton.disabled =
          !hasOverflow ||
          scrollLeft >= maxScroll - 2;

      }

    }


    track.addEventListener(
      "scroll",
      updateGallery,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      updateGallery
    );

    if ("ResizeObserver" in window) {

      const observer = new ResizeObserver(
        updateGallery
      );

      observer.observe(track);

    }


    // =================================
    // DESKTOP MOUSE DRAGGING
    // =================================

    let pointerDown = false;
    let isDragging = false;
    let startX = 0;
    let startScroll = 0;
    let preventClick = false;
    let activePointer = null;


    track.addEventListener("pointerdown", event => {

      // Native touch scrolling remains enabled.

      if (
        event.pointerType !== "mouse" ||
        event.button !== 0
      ) return;

      pointerDown = true;
      isDragging = false;
      preventClick = false;

      activePointer = event.pointerId;

      startX = event.clientX;
      startScroll = track.scrollLeft;

    });


    window.addEventListener("pointermove", event => {

      if (
        !pointerDown ||
        event.pointerId !== activePointer
      ) return;

      const distance = event.clientX - startX;


      // Prevent normal clicks from becoming drags.

      if (!isDragging && Math.abs(distance) > 7) {

        isDragging = true;
        preventClick = true;

        track.classList.add("is-dragging");

        track.setPointerCapture(event.pointerId);

        window.getSelection()?.removeAllRanges();

      }


      if (!isDragging) return;

      event.preventDefault();

      track.scrollLeft = startScroll - distance;

    }, { passive: false });


    function stopDragging(event) {

      if (
        !pointerDown ||
        event.pointerId !== activePointer
      ) return;

      pointerDown = false;

      if (track.hasPointerCapture(event.pointerId)) {

        track.releasePointerCapture(event.pointerId);

      }

      track.classList.remove("is-dragging");

      isDragging = false;
      activePointer = null;

    }


    window.addEventListener(
      "pointerup",
      stopDragging
    );

    window.addEventListener(
      "pointercancel",
      stopDragging
    );


    // Prevent opening a project after dragging.

    track.addEventListener("click", event => {

      if (preventClick && event.detail !== 0) {

        event.preventDefault();
        event.stopPropagation();

        preventClick = false;

      }

    }, true);


    // Prevent native image / link dragging.

    track.addEventListener("dragstart", event => {

      event.preventDefault();

    });


    // =================================
    // KEYBOARD NAVIGATION
    // =================================

    track.addEventListener("keydown", event => {

      if (event.target !== track) return;

      if (event.key === "ArrowRight") {

        event.preventDefault();

        track.scrollBy({

          left: getScrollDistance(),
          behavior: getScrollBehavior()

        });

      }

      if (event.key === "ArrowLeft") {

        event.preventDefault();

        track.scrollBy({

          left: -getScrollDistance(),
          behavior: getScrollBehavior()

        });

      }

    });


    // Mobile Drag Hint

    const dragHint = document.querySelector(
      ".gallery-drag-hint span"
    );

    function updateDragHint() {

      if (!dragHint) return;

      dragHint.textContent = window.matchMedia(
        "(pointer: coarse)"
      ).matches
        ? "Swipe to explore"
        : "Drag to explore";

    }

    updateDragHint();

    window.addEventListener(
      "resize",
      updateDragHint
    );


    // Initial Gallery State

    updateGallery();

  }


  // =================================
  // INITIALISE ON PAGE LOAD
  // =================================

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initializeFeaturedProjects
    );

  } else {

    initializeFeaturedProjects();

  }

})();
