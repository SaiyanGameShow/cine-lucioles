var parametres = new URLSearchParams(window.location.search);
var id = parametres.get("id");

var message = document.getElementById("message");
var fiche = document.getElementById("fiche-film");

async function afficherFilm() {
  if (!id) {
    message.textContent = "Aucun film choisi. Retourne à l'accueil pour en sélectionner un.";
    return;
  }

  try {
    var film = await recupererFilm(id, "full");

    if (film.Response === "False") {
      message.textContent = "Film introuvable.";
      return;
    }

    document.title = film.Title + " — Ciné Lucioles";

    document.getElementById("titre-film").textContent = film.Title;
    document.getElementById("annee-film").textContent = film.Year;
    document.getElementById("duree-film").textContent = film.Runtime;
    document.getElementById("resume-film").textContent = film.Plot;
    document.getElementById("acteurs-film").textContent = film.Actors;
    document.getElementById("dvd-film").textContent = dateFrancaise(film.DVD);

    var affiche = document.getElementById("affiche-film");
    affiche.src = donnerAffiche(film.Poster);
    affiche.alt = "Affiche du film " + film.Title;

    if (film.Poster !== "N/A") {
      document.getElementById("fond-film").src = film.Poster;
    }

    var listeGenres = document.getElementById("genres-film");
    var genres = film.Genre.split(", ");
    for (var i = 0; i < genres.length; i++) {
      var badge = document.createElement("li");
      badge.textContent = genres[i];
      listeGenres.appendChild(badge);
    }

    var listeNotes = document.getElementById("notes-film");
    if (film.Ratings.length === 0) {
      listeNotes.innerHTML = "<li>Aucune note disponible</li>";
    }
    for (var j = 0; j < film.Ratings.length; j++) {
      var carteNote = document.createElement("li");

      var valeur = document.createElement("strong");
      valeur.textContent = film.Ratings[j].Value;

      var source = document.createElement("span");
      source.textContent = film.Ratings[j].Source;

      carteNote.appendChild(valeur);
      carteNote.appendChild(source);
      listeNotes.appendChild(carteNote);
    }

    message.textContent = "";
    fiche.hidden = false;
  } catch (erreur) {
    message.textContent = "Impossible de charger le film. Vérifie ta connexion.";
  }
}

afficherFilm();
