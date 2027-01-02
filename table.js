// THE SERIES: change this when you add a series or photos
const series = [
  { name: "Wonderland", link: "wonderland.html", photo: "wonderland/wonderland-", first: 1, last: 10, missing: [2] },
  { name: "Garden", link: "garden.html", photo: "garden/garden-", first: 1, last: 45, missing: [2, 3, 7, 10, 11, 13, 14, 15, 18, 19, 21, 22, 27, 29, 33, 35, 36, 39, 40, 41, 44] },
    { name: "Bacchanales", link: "commissions.html#bacchanales", photo: "bacchanales/bacchanales-", first: 1, last: 8, missing: [2] },
  { name: "FIFDH 2016", link: "commissions.html#fifdh-2016", photo: "fifdh-2016/fifdh-", first: 1, last: 17, missing: [2, 4] },
  { name: "Les Scènes", link: "scenes.html", photo: "scenes/scenes-", first: 1, last: 12, digits: 1 },
  { name: "Maison", link: "maison.html", photo: "maison/maison-", first: 1, last: 8, tall: true },
  { name: "Enquête", link: "californie.html", photo: "californie2013/californie-", first: 1, last: 17 },
  { name: "Raumsammlung", link: "futur.html", photo: "futur/futur-", first: 50, last: 98 },

  // Commissions
  { name: "Électron 2016", link: "commissions.html#electron-2016", photo: "electron-2016/electron-2016-", first: 1, last: 15 },
  { name: "Électron 2015", link: "commissions.html#electron-2015", photo: "electron-2015/electron-2015-", first: 1, last: 5 },
  { name: "Bacchanales", link: "commissions.html#bacchanales", photo: "bacchanales/bacchanales-", first: 1, last: 8, missing: [1] },
  { name: "FIFDH 2016", link: "commissions.html#fifdh-2016", photo: "fifdh-2016/fifdh-", first: 1, last: 17 },
  { name: "Mauvaise herbe", link: "commissions.html#mauvaise-herbe", photo: "mauvaiseherbe/mauvaiseherbe-", first: 1, last: 10 },
  { name: "La Comète", link: "commissions.html#comete", photo: "comete/onex-", first: 1, last: 11, tall: true },
];

// THE COMPOSITION: [left, top, width, height] of each place, in % of the table
const bigScreen = {
  wide: [
    [0, 42, 42, 34], [14, 4, 32, 26], [62, 62, 34, 28], [76, 36, 24, 20], [36, 74, 28, 23],
    [0, 24, 20, 16], [80, 10, 20, 17], [8, 80, 24, 19], [38, 20, 20, 16], [72, 86, 20, 14],
  ],
  tall: [[52, 0, 26, 46], [42, 38, 18, 36], [24, 54, 14, 30], [66, 44, 14, 28]],
};
const phone = {
  wide: [
    [0, 0, 66, 17], [6, 24, 56, 14], [36, 40, 64, 17], [4, 58, 56, 14], [34, 74, 66, 17],
    [50, 21, 44, 10], [0, 38, 40, 10], [60, 64, 40, 9], [0, 87, 50, 12], [56, 91, 38, 9],
  ],
  tall: [[60, 5, 40, 18], [0, 44, 36, 17], [64, 52, 30, 14], [8, 69, 32, 16]],
};


const table = document.querySelector(".table");
const places = window.innerWidth > 700 ? bigScreen : phone;
const mirrorX = Math.random() < 0.5;
const mirrorY = Math.random() < 0.5;
let highest = 10;

// The address of one random photo of a series
function randomPhoto(s) {
  const missing = s.missing || [];
  let number;
  do {
    number = s.first + Math.floor(Math.random() * (s.last - s.first + 1));
  } while (missing.includes(number));
  return `../images/${s.photo}${String(number).padStart(s.digits || 2, "0")}.jpg`;
}

// The same list in a random order
function shuffle(list) {
  return list
    .map((item) => ({ item, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map((pair) => pair.item);
}

// Put one photo on the table
function addCard(s, place) {
  if (!place) return;
  let [left, top, width, height] = place;
  if (mirrorX) left = 100 - left - width;
  if (mirrorY) top = 100 - top - height;

  const card = document.createElement("a");
  card.className = "card";
  card.href = s.link;
  card.draggable = false;
  card.innerHTML = `<img src="${randomPhoto(s)}" alt="" draggable="false"><span>${s.name}</span>`;
  card.style.left = `${left}%`;
  card.style.top = `${top}%`;
  card.style.width = `${width}%`;
  card.style.height = `${height}%`;
   card.style.zIndex = places === bigScreen && width * height > 800 ? 1 : 2; // large photos lie underneath
  makeMovable(card);
  table.append(card);
}

// Personal work gets the largest places, commissions the smaller ones
function arrange(list, spots) {
  const isCommission = (s) => s.link.startsWith("commissions.html");
  const personal = shuffle(list.filter((s) => !isCommission(s)));
  const commissions = shuffle(list.filter(isCommission));
  const largestFirst = [...spots].sort((a, b) => b[2] * b[3] - a[2] * a[3]);
  [...personal, ...commissions].forEach((s, n) => addCard(s, largestFirst[n]));
}

// Tall series get the tall places, the others get the wide places
arrange(series.filter((s) => s.tall), places.tall);
arrange(series.filter((s) => !s.tall), places.wide);

// The mouse pushes a photo a little. Hold the button to carry it.
function makeMovable(card) {
  let last = null; // where the mouse was a moment ago
  let held = false;
  let carried = 0; // how far the photo was carried

  function move(event) {
    if (event.pointerType !== "mouse" || !last) return;
    const speed = held ? 1 : 0.35;
    const x = event.clientX - last.x;
    const y = event.clientY - last.y;
    last = { x: event.clientX, y: event.clientY };
    if (held) carried += Math.hypot(x, y);

    // Stay on the table
    const left = Math.min(Math.max(card.offsetLeft + x * speed, 0), table.clientWidth - card.offsetWidth);
    const top = Math.min(Math.max(card.offsetTop + y * speed, 0), table.clientHeight - card.offsetHeight);
    card.style.left = `${(left * 100) / table.clientWidth}%`;
    card.style.top = `${(top * 100) / table.clientHeight}%`;
  }

  card.addEventListener("pointerenter", (event) => {
    last = { x: event.clientX, y: event.clientY };
    if (event.pointerType === "mouse") card.style.zIndex = highest++;
  });
  card.addEventListener("pointermove", move);
  card.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    held = true;
    carried = 0;
    card.setPointerCapture(event.pointerId);
  });
  card.addEventListener("pointerup", () => (held = false));
  card.addEventListener("pointercancel", () => (held = false));

  // After carrying a photo, don't open the series
  card.addEventListener("click", (event) => {
    if (carried > 5) event.preventDefault();
    carried = 0;
  });
}