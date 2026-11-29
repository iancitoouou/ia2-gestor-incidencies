import { escapeHtml } from "../escapeHtml.js";
import { ESTATS, filtrarPerEstat } from "../services/incidenciesService.js";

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

function crearTargetes() {
  const total = filtrarPerEstat("tots").length;
  const obertes = filtrarPerEstat("obert").length;
  const enProces = filtrarPerEstat("en procés").length;
  const tancades = filtrarPerEstat("tancat").length;

  return `
    <div class="targetes">
      <div class="targeta"><strong>${total}</strong><span>Total incidències</span></div>
      <div class="targeta"><strong>${obertes}</strong><span>Obertes</span></div>
      <div class="targeta"><strong>${enProces}</strong><span>En procés</span></div>
      <div class="targeta"><strong>${tancades}</strong><span>Tancades</span></div>
    </div>
  `;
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

function crearBoto() {
  return `
    <div class="barra-accions">
      <a class="btn btn-nova" href="#/incidencies/nova">+ Nova incidència</a>
    </div>
  `;
}

export function Llistat(incidencies, filtre, total) {
  if (total === 0) {
    return `
      ${crearTargetes()}
      ${crearBoto()}
      <p>No hi ha incidències</p>
    `;
  }

  if (incidencies.length === 0) {
    return `
      ${crearTargetes()}
      ${crearFiltre(filtre)}
      ${crearBoto()}
      <p>Cap incidència amb l'estat «${escapeHtml(filtre)}»</p>
    `;
  }

  let files = "";

  for (let i = 0; i < incidencies.length; i++) {
    const incidencia = incidencies[i];

    files += `
      <tr>
        <td>${i + 1}</td>
        <td>${escapeHtml(incidencia.titol)}</td>
        <td>${escapeHtml(incidencia.descripcio)}</td>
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
    ${crearTargetes()}
    ${crearFiltre(filtre)}
    ${crearBoto()}
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Títol</th>
          <th>Descripció</th>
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