// All the photos inside <div class="gallery">
const photos = [...document.querySelectorAll(".gallery img")];
let current = 0;

// Build the close-up once. It stays hidden until you click a photo.
const closeup = document.createElement("dialog");
closeup.className = "closeup";
closeup.setAttribute("aria-label", "Photo close-up");
closeup.innerHTML = `
  <button class="previous" aria-label="Previous photo">←</button>
  <img alt="">
  <button class="next" aria-label="Next photo">→</button>
`;
document.body.append(closeup);
const bigPhoto = closeup.querySelector("img");

// Show photo number n. After the last photo comes the first one again.
function show(n) {
  current = (n + photos.length) % photos.length;
  bigPhoto.src = photos[current].src;
  bigPhoto.alt = photos[current].alt;
}

// Put each photo of the grid in a button that opens the close-up
photos.forEach((photo, n) => {
  const button = document.createElement("button");
  photo.replaceWith(button);
  button.append(photo);
  button.addEventListener("click", () => {
    show(n);
    closeup.showModal();
  });
});

// Mouse: arrows and photo change the photo, anywhere else closes
closeup.addEventListener("click", (event) => {
  if (event.target.className === "previous") {
    show(current - 1);
  } else if (event.target.className === "next" || event.target === bigPhoto) {
    show(current + 1);
  } else {
    closeup.close();
  }
});

// Keyboard: left and right arrows (Escape closes by itself)
closeup.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") show(current - 1);
  if (event.key === "ArrowRight") show(current + 1);
});
