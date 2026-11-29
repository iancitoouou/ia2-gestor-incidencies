import { escapeHtml } from "../escapeHtml.js";

export function Detall(incidencia) {
  return `
    <h2>Detall de la incidència</h2>
    <p><strong>ID:</strong> ${escapeHtml(incidencia.id)}</p>
    <p><strong>Títol:</strong> ${escapeHtml(incidencia.titol)}</p>
    <p><strong>Descripció:</strong> ${escapeHtml(incidencia.descripcio)}</p>
    <p><strong>Estat:</strong> ${escapeHtml(incidencia.estat)}</p>
    <p><strong>Prioritat:</strong> ${escapeHtml(incidencia.prioritat)}</p>
    <p><strong>Data de creació:</strong> ${escapeHtml(incidencia.dataCreacio)}</p>
    <p><strong>Assignat a:</strong> ${escapeHtml(incidencia.assignat)}</p>
    <a href="#/incidencies/${escapeHtml(incidencia.id)}/editar">Editar</a>
    <a href="#/incidencies">Tornar al llistat</a>
  `;
}