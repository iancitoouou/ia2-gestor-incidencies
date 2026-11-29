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
  let teBarra = false;

  for (let i = 0; i < hash.length; i++) {
    if (i < iniciDetall.length) {
      inici += hash[i];
    } else {
      id += hash[i];

      if (hash[i] === "/") {
        teBarra = true;
      }
    }
  }

  if (inici === iniciDetall && id !== "" && teBarra === false) {
    return { vista: "detall", id: id };
  }

  return { vista: "desconeguda" };
}