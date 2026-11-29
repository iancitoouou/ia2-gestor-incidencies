import "./style.css";
import { Llistat } from "./components/Llistat.js";
import { obtenirIncidencies } from "./services/incidenciesService.js";

const app = document.querySelector("#app");

app.innerHTML = `
  <header>
    <h1>Gestor d'incidències</h1>
  </header>
  <main id="vista"></main>
`;

const vista = document.querySelector("#vista");
const incidencies = obtenirIncidencies();

vista.innerHTML = Llistat(incidencies);