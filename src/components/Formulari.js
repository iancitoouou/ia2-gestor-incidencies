import { ESTATS, PRIORITATS } from "../services/incidenciesService.js";
import { escapeHtml } from "../escapeHtml.js";

// Crea les opcions d'un desplegable
function crearOpcions(llista, seleccionada) {
  let opcions = "";

  for (let i = 0; i < llista.length; i++) {
    if (llista[i] === seleccionada) {
      opcions += `<option selected>${llista[i]}</option>`;
    } else {
      opcions += `<option>${llista[i]}</option>`;
    }
  }

  return opcions;
}

export function Formulari(valors, errors) {
  return `
    <h2>Nova incidència</h2>

    <form id="formulari" novalidate>
      <label>
        Títol
        <input id="titol" type="text" value="${escapeHtml(valors.titol)}">
        <span class="error">${errors.titol}</span>
      </label>

      <label>
        Descripció
        <textarea id="descripcio" rows="4">${escapeHtml(valors.descripcio)}</textarea>
        <span class="error">${errors.descripcio}</span>
      </label>

      <label>
        Estat
        <select id="estat">${crearOpcions(ESTATS, valors.estat)}</select>
        <span class="error">${errors.estat}</span>
      </label>

      <label>
        Prioritat
        <select id="prioritat">${crearOpcions(PRIORITATS, valors.prioritat)}</select>
        <span class="error">${errors.prioritat}</span>
      </label>

      <label>
        Assignat a
        <input id="assignat" type="text" value="${escapeHtml(valors.assignat)}">
        <span class="error">${errors.assignat}</span>
      </label>

      <button type="submit">Desar</button>
    </form>
  `;
}