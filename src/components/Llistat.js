import { escapeHtml } from "../escapeHtml.js";

export function Llistat(incidencies) {

    if (incidencies.length === 0) {
    return "<p> No hi ha incidències </p>";
  }

  let files = "";

  for (let i = 0; i < incidencies.length; i++) {
    const incidencia = incidencies[i];

    files += `
      <tr>
        <td>${escapeHtml(incidencia.titol)}</td>
        <td>${escapeHtml(incidencia.estat)}</td>
        <td>${escapeHtml(incidencia.prioritat)}</td>
        <td>${escapeHtml(incidencia.assignat)}</td>
        <td>${escapeHtml(incidencia.dataCreacio)}</td>
        <td>
          <a href="#/incidencies/${escapeHtml(incidencia.id)}">Consultar</a>
          <a href="#/incidencies/${escapeHtml(incidencia.id)}/editar">Editar</a>
          <button type="button" name="eliminar" value="${escapeHtml(incidencia.id)}">Eliminar</button>
        </td>
      </tr>
    `;
  }

  return `
    <h2>Llistat d'incidències</h2>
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

