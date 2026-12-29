js
// The address of the folder that contains this file (the top of the website)
const root = new URL(".", document.currentScript.src).href;

// Fill the empty <header> of the page
document.querySelector("header").innerHTML = `
  <p><a href="${root}index.html">Anaïs Giannuzzo</a></p>
  <nav>
    <ul>
      <li><a href="${root}index.html">home</a></li>
      <li><a href="${root}photography/index.html">photography</a></li>
      <li><a href="${root}philosophy/index.html">philosophy</a></li>
      <li><a href="${root}ceramics/index.html">ceramics</a></li>
      <li><a href="${root}other-work/index.html">other work</a></li>
      <li><a href="${root}about.html">about</a></li>
    </ul>
  </nav>
`;