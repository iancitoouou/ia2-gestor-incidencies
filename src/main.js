import "./style.css";
import { Llistat } from "./components/Llistat.js";
import { Detall } from "./components/Detall.js";
import { NoTrobat } from "./components/NoTrobat.js";
import { Formulari } from "./components/Formulari.js";
import {
  obtenirIncidencies,
  obtenirPerId,
  validar,
  crearIncidencia,
} from "./services/incidenciesService.js";
import { interpretarRuta } from "./router.js";

const app = document.querySelector("#app");

app.innerHTML = `
  <header>
    <h1>Gestor d'incidències</h1>
    <nav>
      <a href="#/incidencies">Llistat</a>
      <a href="#/incidencies/nova">Nova incidència</a>
    </nav>
  </header>
  <main id="vista"></main>
`;

const vista = document.querySelector("#vista");

function pintar() {
  const ruta = interpretarRuta(window.location.hash);

  if (ruta.vista === "llistat") {
    vista.innerHTML = Llistat(obtenirIncidencies());
  } else if (ruta.vista === "nova") {
    const valors = {
      titol: "",
      descripcio: "",
      estat: "obert",
      prioritat: "mitjana",
      assignat: "",
    };
    const errors = {
      titol: "",
      descripcio: "",
      estat: "",
      prioritat: "",
      assignat: "",
    };
    vista.innerHTML = Formulari(valors, errors);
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

// Es registra una sola vegada sobre #app
app.addEventListener("submit", function (event) {
  event.preventDefault();

  const valors = {
    titol: document.querySelector("#titol").value,
    descripcio: document.querySelector("#descripcio").value,
    estat: document.querySelector("#estat").value,
    prioritat: document.querySelector("#prioritat").value,
    assignat: document.querySelector("#assignat").value,
  };

  const errors = validar(valors);

  if (
    errors.titol === "" &&
    errors.descripcio === "" &&
    errors.estat === "" &&
    errors.prioritat === "" &&
    errors.assignat === ""
  ) {
    const nova = crearIncidencia(valors);
    window.location.hash = "#/incidencies/" + nova.id;
  } else {
    vista.innerHTML = Formulari(valors, errors);
  }
});

window.addEventListener("hashchange", pintar);

pintar();