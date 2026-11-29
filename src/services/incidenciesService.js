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

const NOM_DADES = "incidencies";

function llegir() {
  const text = localStorage.getItem(NOM_DADES);

  if (text === null) {
    escriure(dadesInicials);
    return [...dadesInicials];
  }

  return JSON.parse(text);
}

export function obtenirIncidencies() {
  return llegir();
}

export function obtenirPerId(id) {
  const incidencies = llegir();

  for (let i = 0; i < incidencies.length; i++) {
    if (incidencies[i].id === id) {
      return incidencies[i];
    }
  }

  return null;
}

function escriure(llista) {
  localStorage.setItem(NOM_DADES, JSON.stringify(llista));
}

function esBuit(text) {
  for (let i = 0; i < text.length; i++) {
    if (text[i] !== " " && text[i] !== "\n" && text[i] !== "\t") {
      return false;
    }
  }

  return true;
}

export function validar(camps) {
   const errors = {
    titol: "",
    descripcio: "",
    assignat: "",
    estat: "",
    prioritat: "",
  };

  if (esBuit(camps.titol)) {
    errors.titol = "El títol és obligatori.";
  }
  if (esBuit(camps.descripcio)) {
    errors.descripcio = "La descripció és obligatòria.";
  }
  if (esBuit(camps.assignat)) {
    errors.assignat = "La persona assignada és obligatòria.";
  }
  if (!ESTATS.includes(camps.estat)) {
    errors.estat = "L'estat no és vàlid.";
  }
  if (!PRIORITATS.includes(camps.prioritat)) {
    errors.prioritat = "La prioritat no és vàlida.";
  }

  return errors;
}

function dataAvui() {
  const avui = new Date();
  let mes = avui.getMonth() + 1;
  let dia = avui.getDate();

  if (mes < 10) {
    mes = "0" + mes;
  }
  if (dia < 10) {
    dia = "0" + dia;
  }

  return avui.getFullYear() + "-" + mes + "-" + dia;
}

export function crearIncidencia(camps) {
  const nova = {
    id: "inc-" + Date.now(),
    titol: camps.titol,
    descripcio: camps.descripcio,
    estat: camps.estat,
    prioritat: camps.prioritat,
    dataCreacio: dataAvui(),
    assignat: camps.assignat,
  };

  const llista = llegir();
  llista.push(nova);
  escriure(llista);

  return nova;
}


export function actualitzarIncidencia(id, camps) {
  const llista = llegir();

  for (let i = 0; i < llista.length; i++) {
    if (llista[i].id === id) {
      llista[i] = {
        id: llista[i].id,
        titol: camps.titol,
        descripcio: camps.descripcio,
        estat: camps.estat,
        prioritat: camps.prioritat,
        dataCreacio: llista[i].dataCreacio,
        assignat: camps.assignat,
      };

      escriure(llista);
      return llista[i];
    }
  }

  return null;
}

export function eliminarIncidencia(id) {
  const llista = llegir();
  const novaLlista = [];

  for (let i = 0; i < llista.length; i++) {
    if (llista[i].id !== id) {
      novaLlista.push(llista[i]);
    }
  }

  escriure(novaLlista);
}

export function filtrarPerEstat(estat) {
  const llista = llegir();

  if (estat === "tots") {
    return llista;
  }

  const resultat = [];

  for (let i = 0; i < llista.length; i++) {
    if (llista[i].estat === estat) {
      resultat.push(llista[i]);
    }
  }

  return resultat;
}