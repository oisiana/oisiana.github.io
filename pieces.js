// THE PIECES: in "photos", write the numbers of the cut-outs you want to show
const series = [
  { name: "Creatures", link: "creatures.html", file: "creatures", photos: ["01", "02", "03", "09", "11"] },
  { name: "Monstres", link: "monstre-lampe.html", file: "monstre-lampe", photos: ["01", "03"] },
  { name: "Bougeoir", link: "bougeoir.html", file: "monstre-lampe", photos: ["06"] },
  { name: "Pied vivant", link: "pied.html", file: "pied", photos: ["03"] },
  { name: "Coraux des Abysses", link: "corailnoir.html", file: "corailnoir", photos: ["01", "03"] },
];

const cloud = document.querySelector(".cloud");

// A random number between two limits
function between(min, max) {
  return min + Math.random() * (max - min);
}

// Make one link for each piece
const pieces = [];
for (const s of series) {
  for (const number of s.photos) {
    const link = document.createElement("a");
    link.href = s.link;
    link.innerHTML = `<img src="../images/cutouts/${s.file}-${number}.png" alt=""><span>${s.name}</span>`;
    link.style.animationDelay = `${between(-8, 0)}s`;
    pieces.push({ link, img: link.querySelector("img") });
  }
}

// How much of piece a is covered by piece b (0 = nothing, 1 = everything)
function overlap(a, b) {
  const x = Math.min(a.left + a.width, b.left + b.width) - Math.max(a.left, b.left);
  const y = Math.min(a.top + a.height, b.top + b.height) - Math.max(a.top, b.top);
  return x > 0 && y > 0 ? (x * y) / (a.width * a.height) : 0;
}

// Try 400 random places for a piece and keep the best one:
// close to the middle, but not on top of the others
function findPlace(piece, placed, W, H) {
  let best;
  for (let i = 0; i < 400; i++) {
    const place = {
      left: between(0, W - piece.width),
      top: between(0, H - piece.height),
      width: piece.width,
      height: piece.height,
    };
    const x = (place.left + place.width / 2) / W - 0.5;
    const y = (place.top + place.height / 2) / H - 0.5;
    place.score = Math.hypot(x, y);
    for (const other of placed) place.score += 5 * (overlap(place, other) + overlap(other, place));
    if (!best || place.score < best.score) best = place;
  }
  return best;
}

// Build the cloud
function buildCloud() {
  const W = cloud.clientWidth;
  const H = cloud.clientHeight;
  const placed = [];

  // A random size for each piece
  for (const piece of pieces) {
    const ratio = piece.img.naturalWidth / piece.img.naturalHeight || 1;
    const size = Math.sqrt((W * H * 0.55) / pieces.length) * between(0.65, 1.3);
    piece.width = Math.min(size * Math.sqrt(ratio), W);
    piece.height = piece.width / ratio;
  }

  // A random order, then a place for each piece
  pieces.sort(() => Math.random() - 0.5);
  for (const piece of pieces) {
    const place = findPlace(piece, placed, W, H);
    placed.push(place);
    piece.link.style.left = `${(place.left / W) * 100}%`;
    piece.link.style.top = `${(place.top / H) * 100}%`;
    piece.link.style.width = `${(place.width / W) * 100}%`;
    cloud.append(piece.link);
  }
}

// Wait until all the images are loaded, because we need their proportions
Promise.allSettled(pieces.map((piece) => piece.img.decode())).then(buildCloud);