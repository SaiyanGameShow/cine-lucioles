function donnerAffiche(url) {
  if (url && url !== "N/A") {
    return url;
  }
  var dessin = '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450">' +
    '<rect width="100%" height="100%" fill="#2d1b6e"/>' +
    '<text x="50%" y="50%" fill="#ffffff" font-family="sans-serif" font-size="18" text-anchor="middle">Affiche indisponible</text>' +
    '</svg>';
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(dessin);
}

function dateFrancaise(date) {
  if (!date || date === "N/A") {
    return "Non communiquée";
  }
  var morceaux = date.split(" ");
  var listeMois = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var numeroMois = listeMois.indexOf(morceaux[1]) + 1;
  if (morceaux.length !== 3 || numeroMois === 0) {
    return date;
  }
  var jour = ("0" + morceaux[0]).slice(-2);
  var mois = ("0" + numeroMois).slice(-2);
  return jour + "/" + mois + "/" + morceaux[2];
}

function creerCarte(film, resume) {
  var carte = document.createElement("article");
  carte.className = "carte-film";

  var zoneAffiche = document.createElement("div");
  zoneAffiche.className = "carte-film-affiche";

  var image = document.createElement("img");
  image.src = donnerAffiche(film.Poster);
  image.alt = "Affiche du film " + film.Title;
  image.loading = "lazy";
  zoneAffiche.appendChild(image);

  if (film.imdbRating && film.imdbRating !== "N/A") {
    var note = document.createElement("span");
    note.className = "badge-note";
    note.textContent = "★ " + film.imdbRating;
    zoneAffiche.appendChild(note);
  }

  var contenu = document.createElement("div");
  contenu.className = "carte-film-contenu";

  var titre = document.createElement("h3");
  titre.textContent = film.Title;
  contenu.appendChild(titre);

  var annee = document.createElement("p");
  annee.className = "annee";
  annee.textContent = film.Year;
  contenu.appendChild(annee);

  if (resume) {
    var texte = document.createElement("p");
    texte.className = "resume-court";
    if (resume === "N/A") {
      texte.textContent = "Résumé non disponible.";
    } else {
      texte.textContent = resume;
    }
    contenu.appendChild(texte);
  }

  var lien = document.createElement("a");
  lien.href = "movie.html?id=" + film.imdbID;
  lien.className = "lien-film";
  lien.textContent = "En savoir plus";
  lien.setAttribute("aria-label", "En savoir plus sur " + film.Title);
  contenu.appendChild(lien);

  carte.appendChild(zoneAffiche);
  carte.appendChild(contenu);
  return carte;
}
