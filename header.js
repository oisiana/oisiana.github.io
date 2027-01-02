// THE MENU: this is the only part you need to change
const pages = [
  { name: "home", link: "index.html" },
  { name: "photography", link: "photography/index.html", sub: [
    { name: "Wonderland", link: "photography/wonderland.html" },
    { name: "Garden", link: "photography/garden.html" },
    { name: "Flou", link: "photography/flou.html" }, { name: "L'Univers de mon Grand-Père", link: "photography/l%27univers.html" }, { name: "Les Scènes", link: "photography/scenes.html" }, { name: "Maison", link: "photography/maison.html" }, { name: "Enquête", link: "photography/californie.html" }, { name: "Raumsammlung", link: "photography/futur.html" }, { name: "Commissions", link: "photography/commissions.html" }
  ]},
 { name: "philosophy", link: "philosophy/index.html", sub: [
  { name: "Research", link: "philosophy/index.html#research" },
  { name: "Publications", link: "philosophy/index.html#publications" },
  { name: "Events", link: "philosophy/index.html#events" },
  { name: "Posters", link: "philosophy/index.html#posters" },
]},
 { name: "ceramics", link: "ceramics/index.html", sub: [
  { name: "Creatures", link: "ceramics/creatures.html" }, { name: "Lampes Monstres", link: "ceramics/monstre-lampe.html" }, { name: "Pied de lampe", link: "ceramics/pied.html" }, { name: "Coraux des Abysses", link: "ceramics/corailnoir.html" }, { name: "Bougeoir Monstre", link: "ceramics/bougeoir.html" }
]},
  { name: "other work", link: "other-work/index.html" },
  { name: "about", link: "about.html" },
];

// The address of the folder that contains this file (the top of the website)
const root = new URL(".", document.currentScript.src).href;

// Turn one page of the list into a menu item, with a submenu if it has one
function menuItem(page) {
  const link = `<a href="${root}${page.link}">${page.name}</a>`;
  if (!page.sub) return `<li>${link}</li>`;
  return `
    <li class="has-submenu">
      ${link}
      <ul class="submenu">${page.sub.map(menuItem).join("")}</ul>
    </li>`;
}

// Fill the empty <header> of the page
document.querySelector("header").innerHTML = `
  <p><a href="${root}index.html">Anaïs Giannuzzo</a></p>
  <button class="menu-button" aria-label="Menu" aria-expanded="false">☰</button>
  <nav>
    <ul>${pages.map(menuItem).join("")}</ul>
  </nav>
`;

// Small screens: the button opens and closes the menu
const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector("header nav");

menuButton.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.textContent = isOpen ? "✕" : "☰";
});

// Discourage saving: no right-click menu and no dragging on photos
document.addEventListener("contextmenu", (event) => {
  if (event.target.tagName === "IMG") event.preventDefault();
});

document.addEventListener("dragstart", (event) => {
  if (event.target.tagName === "IMG") event.preventDefault();
});

// Put the email address together here, so that it isn't written in the pages
document.querySelectorAll(".email").forEach((link) => {
  link.href = `mailto:${link.dataset.name}@${link.dataset.site}`;
});