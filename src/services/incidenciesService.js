export const ESTATS = ["obert", "en procés", "tancat"];
export const PRIORITATS = ["baixa", "mitjana", "alta"];

const dadesInicials = [
  {
    id: "inc-1",
    titol: "Error d'inici de sessió",
    descripcio: "Els usuaris no poden iniciar sessió al sistema",
    estat: "obert",
    prioritat: "alta",
    dataCreacio: "2026-10-21",
    assignat: "Joan García",
  },
];

let dades = [...dadesInicials];

function llegir() {
  return [...dades];
}

export function obtenirIncidencies() {
  return llegir();
}