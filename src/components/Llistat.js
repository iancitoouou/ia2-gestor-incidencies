import { escapeHtml } from "../escapeHtml.js";
import { ESTATS } from "../services/incidenciesService.js";


function classeEstat(estat) {
  if (estat === "obert") {
    return "badge badge-obert";
  }
  if (estat === "en procés") {
    return "badge badge-proces";
  }
  return "badge badge-tancat";
}

function classePrioritat(prioritat) {
  if (prioritat === "alta") {
    return "badge badge-alta";
  }
  if (prioritat === "mitjana") {
    return "badge badge-mitjana";
  }
  return "badge badge-baixa";
}

function crearFiltre(filtre) {
  let opcions = "";

  if (filtre === "tots") {
    opcions += `<option value="tots" selected>Tots</option>`;
  } else {
    opcions += `<option value="tots">Tots</option>`;
  }

  for (let i = 0; i < ESTATS.length; i++) {
    if (ESTATS[i] === filtre) {
      opcions += `<option value="${ESTATS[i]}" selected>${ESTATS[i]}</option>`;
    } else {
      opcions += `<option value="${ESTATS[i]}">${ESTATS[i]}</option>`;
    }
  }

  return `
    <label class="filtre">
      Filtrar per estat
      <select data-action="filtrar">${opcions}</select>
    </label>
  `;
}

export function Llistat(incidencies, filtre, total) {
  if (total === 0) {
    return `
      <h2>Llistat d'incidències</h2>
      <p>No hi ha incidències</p>
    `;
  }

  if (incidencies.length === 0) {
    return `
      <h2>Llistat d'incidències</h2>
      ${crearFiltre(filtre)}
      <p>Cap incidència amb l'estat «${escapeHtml(filtre)}»</p>
    `;
  }

  let files = "";

  for (let i = 0; i < incidencies.length; i++) {
    const incidencia = incidencies[i];

    files += `
      <tr>
        <td>${escapeHtml(incidencia.titol)}</td>
        <td><span class="${classeEstat(incidencia.estat)}">${escapeHtml(incidencia.estat)}</span></td>
        <td><span class="${classePrioritat(incidencia.prioritat)}">${escapeHtml(incidencia.prioritat)}</span></td>
        <td>${escapeHtml(incidencia.assignat)}</td>
        <td>${escapeHtml(incidencia.dataCreacio)}</td>
        <td>
          <a class="btn btn-consultar" href="#/incidencies/${escapeHtml(incidencia.id)}">Consultar</a>
          <a class="btn btn-editar" href="#/incidencies/${escapeHtml(incidencia.id)}/editar">Editar</a>
          <button type="button" class="btn btn-eliminar" data-action="eliminar" data-id="${escapeHtml(incidencia.id)}">Eliminar</button>
        </td>
      </tr>
    `;
  }

  return `
    <h2>Llistat d'incidències</h2>
    ${crearFiltre(filtre)}
    <table>
      <thead>
        <tr>
          <th>Títol</th>
          <th>Estat</th>
          <th>Prioritat</th>
          <th>Assignat</th>
          <th>Data</th>
          <th>Accions</th>
        </tr>
      </thead>
      <tbody>${files}</tbody>
    </table>
  `;
}


