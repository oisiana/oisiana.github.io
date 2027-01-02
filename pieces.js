// THE PIECES: change "count" when you add cut-out photos
const series = [
  { name: "Creatures", link: "creatures.html", file: "creatures", count: 5 },
  { name: "Monstres", link: "monstre-lampe.html", file: "monstre-lampe", count: 2 },
  { name: "Pied vivant", link: "pied.html", file: "pied", count: 1 },
  { name: "Coraux des Abysses", link: "corailnoir.html", file: "corailnoir", count: 2 },
  { name: "Bougeoir", link: "bougeoir.html", file: "bougeoir", count: 1 },
];

// A random number between two limits
function between(min, max) {
  return min + Math.random() * (max - min);
}

// Make one link for each piece
const pieces = [];
for (const s of series) {
  for (let i = 1; i <= s.count; i++) {
    const number = String(i).padStart(2, "0");
    const piece = document.createElement("a");
    piece.href = s.link;
    piece.innerHTML = `<img src="../images/cutouts/${s.file}-${number}.png" alt=""><span>${s.name}</span>`;
    piece.style.width = `${between(55, 110)}%`;
    piece.style.translate = `${between(-12, 12)}% ${between(-15, 15)}%`;
    pieces.push({ piece, order: Math.random() });
  }
}

// Put them on the page in a random order
pieces.sort((a, b) => a.order - b.order);
document.querySelector(".pieces").append(...pieces.map((p) => p.piece));