
// Project Gallery Lightbox
document.addEventListener("DOMContentLoaded", () => {

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const galleryItems = Array.from(
    document.querySelectorAll("[data-lightbox]")
  );

  // Prevent errors if no gallery exists
  if (!lightbox || !lightboxImg || !galleryItems.length) return;

  const closeBtn = lightbox.querySelector(".lightbox-close");
  const prevBtn = lightbox.querySelector(".lightbox-prev");
  const nextBtn = lightbox.querySelector(".lightbox-next");

  let currentIndex = 0;

  // Open and display image
  function showImage(index) {
    currentIndex =
      (index + galleryItems.length) % galleryItems.length;

    const selectedImage = galleryItems[currentIndex];

    lightboxImg.src = selectedImage.href;
    lightboxImg.alt =
      selectedImage.querySelector("img")?.alt || "Project screenshot";

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  // Close lightbox
  function closeLightbox() {
    lightbox.classList.remove("active");
    lightboxImg.removeAttribute("src");
    document.body.style.overflow = "";
  }

  // Open image on click
  galleryItems.forEach((item, index) => {
    item.addEventListener("click", (event) => {
      event.preventDefault();
      showImage(index);
    });
  });

  // Close button
  closeBtn?.addEventListener("click", closeLightbox);

  // Previous image
  prevBtn?.addEventListener("click", () => {
    showImage(currentIndex - 1);
  });

  // Next image
  nextBtn?.addEventListener("click", () => {
    showImage(currentIndex + 1);
  });

  // Close when clicking outside the image
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
      closeLightbox();
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showImage(currentIndex - 1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      showImage(currentIndex + 1);
    }

  });

});


// =================================
// LIGHTBOX ZOOM & PAN
// =================================

(() => {

  const lightbox = document.getElementById("lightbox");
  const image = document.getElementById("lightbox-img");

  if (!lightbox || !image) return;


  // =================================
  // ZOOM SETTINGS
  // =================================

  const MIN_ZOOM = 1;
  const MAX_ZOOM = 5;
  const CLICK_ZOOM = 2;
  const ZOOM_SPEED = 0.15;

  let scale = 1;

  let translateX = 0;
  let translateY = 0;

  let startX = 0;
  let startY = 0;

  let initialX = 0;
  let initialY = 0;

  let isPointerDown = false;
  let hasDragged = false;
  let activePointer = null;

  let wheelTimer;


  // =================================
  // LIMIT IMAGE MOVEMENT
  // =================================

  function constrainPosition() {

    const maxX = Math.max(
      0,
      (image.offsetWidth * scale -
        lightbox.clientWidth) / 2
    );

    const maxY = Math.max(
      0,
      (image.offsetHeight * scale -
        lightbox.clientHeight) / 2
    );

    translateX = Math.max(
      -maxX,
      Math.min(maxX, translateX)
    );

    translateY = Math.max(
      -maxY,
      Math.min(maxY, translateY)
    );

  }


  // =================================
  // APPLY TRANSFORMATION
  // =================================

  function updateTransform() {

    constrainPosition();

    image.style.transform = `
      translate(${translateX}px, ${translateY}px)
      scale(${scale})
    `;

    image.classList.toggle(
      "is-zoomed",
      scale > 1
    );

  }


  // =================================
  // RESET ZOOM
  // =================================

  function resetZoom() {

    scale = 1;

    translateX = 0;
    translateY = 0;

    isPointerDown = false;
    hasDragged = false;
    activePointer = null;

    image.classList.remove(
      "is-panning",
      "is-wheel-zooming"
    );

    updateTransform();

  }


  // =================================
  // ZOOM TOWARDS CURSOR
  // =================================

  function zoomAtPoint(newScale, clientX, clientY) {

    newScale = Math.max(
      MIN_ZOOM,
      Math.min(MAX_ZOOM, newScale)
    );

    if (newScale === scale) return;

    const rect = image.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const offsetX = clientX - centerX;
    const offsetY = clientY - centerY;

    const ratio = newScale / scale;

    translateX += offsetX * (1 - ratio);
    translateY += offsetY * (1 - ratio);

    scale = newScale;

    if (scale === 1) {

      translateX = 0;
      translateY = 0;

    }

    updateTransform();

  }


  // =================================
  // MOUSE WHEEL ZOOM
  // =================================

  lightbox.addEventListener("wheel", event => {

    event.preventDefault();

    image.classList.add("is-wheel-zooming");

    clearTimeout(wheelTimer);

    const direction = event.deltaY < 0 ? 1 : -1;

    const newScale =
      scale + direction * ZOOM_SPEED;

    zoomAtPoint(
      newScale,
      event.clientX,
      event.clientY
    );

    wheelTimer = setTimeout(() => {

      image.classList.remove("is-wheel-zooming");

    }, 150);

  }, { passive: false });


  // =================================
  // POINTER DOWN
  // =================================

  image.addEventListener("pointerdown", event => {

    if (!event.isPrimary || event.button !== 0) return;

    event.preventDefault();

    isPointerDown = true;
    hasDragged = false;

    activePointer = event.pointerId;

    startX = event.clientX;
    startY = event.clientY;

    initialX = translateX;
    initialY = translateY;

    image.setPointerCapture(event.pointerId);

  });


  // =================================
  // DRAG ZOOMED IMAGE
  // =================================

  image.addEventListener("pointermove", event => {

    if (
      !isPointerDown ||
      event.pointerId !== activePointer
    ) return;

    const distanceX = event.clientX - startX;
    const distanceY = event.clientY - startY;

    if (
      Math.abs(distanceX) > 5 ||
      Math.abs(distanceY) > 5
    ) {

      hasDragged = true;

    }

    if (scale <= 1 || !hasDragged) return;

    image.classList.add("is-panning");

    translateX = initialX + distanceX;
    translateY = initialY + distanceY;

    updateTransform();

  });


  // =================================
  // POINTER UP / CLICK TO ZOOM
  // =================================

  image.addEventListener("pointerup", event => {

    if (
      !isPointerDown ||
      event.pointerId !== activePointer
    ) return;

    isPointerDown = false;
    activePointer = null;

    image.classList.remove("is-panning");

    if (image.hasPointerCapture(event.pointerId)) {

      image.releasePointerCapture(event.pointerId);

    }

    // Only zoom when the image was clicked,
    // not when it was dragged.

    if (!hasDragged) {

      if (scale > 1) {

        resetZoom();

      } else {

        zoomAtPoint(
          CLICK_ZOOM,
          event.clientX,
          event.clientY
        );

      }

    }

  });


  // =================================
  // CANCEL POINTER INTERACTION
  // =================================

  image.addEventListener("pointercancel", () => {

    isPointerDown = false;
    hasDragged = false;
    activePointer = null;

    image.classList.remove("is-panning");

  });


  // Prevent native image dragging

  image.addEventListener("dragstart", event => {

    event.preventDefault();

  });


  // Prevent image clicks from closing lightbox

  image.addEventListener("click", event => {

    event.stopPropagation();

  });


  // =================================
  // RESET WHEN IMAGE CHANGES
  // =================================

  const imageObserver = new MutationObserver(() => {

    resetZoom();

  });

  imageObserver.observe(image, {

    attributes: true,
    attributeFilter: ["src"]

  });


  image.addEventListener("load", resetZoom);


  // =================================
  // RESET WHEN LIGHTBOX CLOSES
  // =================================

  const lightboxObserver = new MutationObserver(() => {

    resetZoom();

  });

  lightboxObserver.observe(lightbox, {

    attributes: true,
    attributeFilter: ["class", "style", "hidden"]

  });


  // =================================
  // WINDOW RESIZE
  // =================================

  window.addEventListener("resize", () => {

    updateTransform();

  });

})();
