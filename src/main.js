import "./style.css";
import { Llistat } from "./components/Llistat.js";
import { obtenirIncidencies } from "./services/incidenciesService.js";
import { interpretarRuta } from "./router.js";

const app = document.querySelector("#app");

app.innerHTML = `
  <header>
    <h1>Gestor d'incidències</h1>
    <nav>
      <a href="#/incidencies">Llistat</a>
    </nav>
  </header>
  <main id="vista"></main>
`;

const vista = document.querySelector("#vista");

function pintar() {
  const ruta = interpretarRuta(window.location.hash);

  if (ruta.vista === "llistat") {
    vista.innerHTML = Llistat(obtenirIncidencies());
  } else if (ruta.vista === "detall") {
    vista.innerHTML = "<h2>Detall de la incidència</h2>";
  } else {
    vista.innerHTML = "<h2>Pàgina no trobada</h2>";
  }
}

window.addEventListener("hashchange", pintar);

pintar();