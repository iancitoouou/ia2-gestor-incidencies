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
  actualitzarIncidencia,
  eliminarIncidencia,
  filtrarPerEstat,
} from "./services/incidenciesService.js";
import { interpretarRuta } from "./router.js";

const app = document.querySelector("#app");

app.innerHTML = `
  <header>
    <h1>Gestor d'incidències</h1>
    <p>Sistema de gestió d'incidències</p>
    <nav>
      <a href="#/incidencies">Llistat</a>
      <a href="#/incidencies/nova">Nova incidència</a>
    </nav>
  </header>
  <main id="vista"></main>
`;

const vista = document.querySelector("#vista");
let filtreEstat = "tots";

const errorsBuits = {
  titol: "",
  descripcio: "",
  estat: "",
  prioritat: "",
  assignat: "",
};

function pintar() {
  const ruta = interpretarRuta(window.location.hash);

  if (ruta.vista === "llistat") {
    if (obtenirIncidencies().length === 0) {
      filtreEstat = "tots";
    }

    vista.innerHTML = Llistat(
      filtrarPerEstat(filtreEstat),
      filtreEstat,
      obtenirIncidencies().length
    );;
  } else if (ruta.vista === "nova") {
    const valors = {
      titol: "",
      descripcio: "",
      estat: "obert",
      prioritat: "mitjana",
      assignat: "",
    };
    vista.innerHTML = Formulari(valors, errorsBuits, "");
  } else if (ruta.vista === "detall" || ruta.vista === "editar") {
    const incidencia = obtenirPerId(ruta.id);

    if (incidencia === null) {
      vista.innerHTML = NoTrobat("No existeix cap incidència amb aquest ID.");
    } else if (ruta.vista === "detall") {
      vista.innerHTML = Detall(incidencia);
    } else {
      vista.innerHTML = Formulari(incidencia, errorsBuits, incidencia.id);
    }
  } else {
    vista.innerHTML = NoTrobat("Aquesta ruta no existeix.");
  }
}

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
  const ruta = interpretarRuta(window.location.hash);

  let id = "";
  if (ruta.vista === "editar") {
    id = ruta.id;
  }

  if (
    errors.titol === "" &&
    errors.descripcio === "" &&
    errors.estat === "" &&
    errors.prioritat === "" &&
    errors.assignat === ""
  ) {
    let desada;

    if (id === "") {
      desada = crearIncidencia(valors);
    } else {
      desada = actualitzarIncidencia(id, valors);
    }

    window.location.hash = "#/incidencies/" + desada.id;
  } else {
    vista.innerHTML = Formulari(valors, errors, id);
  }
});

app.addEventListener("click", function (event) {
  if (event.target.dataset.action === "eliminar") {
    const id = event.target.dataset.id;
    const confirmat = window.confirm("Vols eliminar aquesta incidència?");

    if (confirmat) {
      eliminarIncidencia(id);
      pintar();
    }
  }
});

app.addEventListener("change", function (event) {
  if (event.target.dataset.action === "filtrar") {
    filtreEstat = event.target.value;
    pintar();
  }
});

window.addEventListener("hashchange", pintar);

pintar();