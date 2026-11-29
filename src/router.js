export function interpretarRuta(hash) {
  if (hash === "" || hash === "#/incidencies") {
    return { vista: "llistat" };
  }

  if (hash === "#/incidencies/nova") {
    return { vista: "nova" };
  }

  const iniciDetall = "#/incidencies/";
  let inici = "";
  let id = "";
  let final = "";

  for (let i = 0; i < hash.length; i++) {
    if (i < iniciDetall.length) {
      inici += hash[i];
    } else if (hash[i] === "/" || final !== "") {
      final += hash[i];
    } else {
      id += hash[i];
    }
  }

  if (inici === iniciDetall && id !== "") {
    if (final === "") {
      return { vista: "detall", id: id };
    }

    if (final === "/editar") {
      return { vista: "editar", id: id };
    }
  }

  return { vista: "desconeguda" };
}