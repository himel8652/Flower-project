const galleryCards = document.querySelectorAll(".gallery-card");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxTitle = lightbox.querySelector("h3");
const lightboxDescription = lightbox.querySelector("p");
const lightboxClose = lightbox.querySelector(".lightbox-close");
const lightboxBackdrop = lightbox.querySelector(".lightbox-backdrop");

function openLightbox(card) {
  const imageSrc = card.dataset.img;
  const title = card.dataset.title;
  const description = card.dataset.description;

  lightboxImage.src = imageSrc;
  lightboxImage.alt = title;
  lightboxTitle.textContent = title;
  lightboxDescription.textContent = description;
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
  lightboxTitle.textContent = "";
  lightboxDescription.textContent = "";
  document.body.style.overflow = "";
}

function handleCardClick(event) {
  const card = event.currentTarget;
  openLightbox(card);
}

function handleKeydown(event) {
  if (
    event.key === "Escape" &&
    lightbox.getAttribute("aria-hidden") === "false"
  ) {
    closeLightbox();
  }
}

galleryCards.forEach((card) => {
  card.addEventListener("click", handleCardClick);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(card);
    }
  });
  card.setAttribute("tabindex", "0");
});

lightboxClose.addEventListener("click", closeLightbox);
lightboxBackdrop.addEventListener("click", closeLightbox);
document.addEventListener("keydown", handleKeydown);

window.addEventListener("scroll", () => {
  const header = document.querySelector(".site-header");
  if (window.scrollY > 30) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});
