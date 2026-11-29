import "./style.css";
import { Llistat } from "./components/Llistat.js";
import {
  obtenirIncidencies,
  obtenirPerId,
} from "./services/incidenciesService.js";
import { Detall } from "./components/Detall.js";
import { NoTrobat } from "./components/NoTrobat.js";import { interpretarRuta } from "./router.js";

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
    const incidencia = obtenirPerId(ruta.id);

    if (incidencia === null) {
      vista.innerHTML = NoTrobat("No existeix cap incidència amb aquest ID.");
    } else {
      vista.innerHTML = Detall(incidencia);
    }
  } else {
    vista.innerHTML = NoTrobat("Aquesta ruta no existeix.");
  }
}

window.addEventListener("hashchange", pintar);

pintar();