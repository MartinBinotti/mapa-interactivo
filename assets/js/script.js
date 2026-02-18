const svgPath = '../img/world.svg';
const modalBg = document.getElementById("modal-bg");
const modalCountry = document.getElementById("modal-country");
const continueBtn = document.getElementById("continue-btn");

let selectedCountryName = "";

// Cargar SVG
fetch(svgPath)
  .then(res => res.text())
  .then(svgText => {
    const parser = new DOMParser();
    const svgDoc = parser.parseFromString(svgText, "image/svg+xml");
    const svg = svgDoc.querySelector("svg");

    // Recorrer todos los paths
    svg.querySelectorAll("path").forEach(path => {
      // Usar 'name' si existe, si no usar 'class'
      const name = path.getAttribute("name")?.trim() || path.getAttribute("class")?.trim();
      if(!name) return; // ignorar paths sin nombre ni clase

      path.classList.add("country");
      path.setAttribute("data-name", name);

      // Click en país
      path.addEventListener("click", () => {
        selectedCountryName = name;
        modalCountry.textContent = selectedCountryName;
        modalBg.style.display = "flex";
      });
    });

    // Insertar SVG en el contenedor
    document.getElementById("map-container").appendChild(svg);
  })
  .catch(err => console.error("Error al cargar el SVG:", err));

// Cerrar modal con clic en continuar
continueBtn.addEventListener("click", () => {
  window.location.href = "https://www.panamsa.com";
});

// Cerrar modal al hacer clic fuera del cuadro
modalBg.addEventListener("click", e => {
  if(e.target === modalBg) modalBg.style.display = "none";
});
