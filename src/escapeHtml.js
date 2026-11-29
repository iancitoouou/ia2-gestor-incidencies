export function escapeHtml(text) {
  let resultat = "";

  for (let i = 0; i < text.length; i++) {
    const lletra = text[i];

    if (lletra === "&") {
      resultat += "&amp;";
    } else if (lletra === "<") {
      resultat += "&lt;";
    } else if (lletra === ">") {
      resultat += "&gt;";
    } else if (lletra === '"') {
      resultat += "&quot;";
    } else if (lletra === "'") {
      resultat += "&#39;";
    } else {
      resultat += lletra;
    }
  }

  return resultat;
}