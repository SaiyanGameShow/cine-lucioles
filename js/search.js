var formulaire = document.getElementById("formulaire-recherche");
var champ = document.getElementById("champ-recherche");
var grille = document.getElementById("resultats");
var message = document.getElementById("message");
var bouton = document.getElementById("bouton-plus");

var rechercheActuelle = "";
var pageActuelle = 1;
var total = 0;
var minuteur;

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();
});

async function lancerRecherche(recherche, page) {
  if (page === 1) {
    grille.innerHTML = "";
  }

  if (recherche.length < 2) {
    if (recherche.length === 0) {
      message.textContent = "";
    } else {
      message.textContent = "Écris au moins 2 lettres.";
    }
    bouton.hidden = true;
    return;
  }

  message.textContent = "Recherche en cours...";
  bouton.disabled = true;

  try {
    var donnees = await chercherFilms(recherche, page);

    if (recherche !== champ.value.trim()) {
      return;
    }

    if (donnees.Response === "False") {
      message.textContent = "Aucun film trouvé pour cette recherche.";
      bouton.hidden = true;
      return;
    }

    rechercheActuelle = recherche;
    pageActuelle = page;
    total = Number(donnees.totalResults);

    for (var i = 0; i < donnees.Search.length; i++) {
      grille.appendChild(creerCarte(donnees.Search[i]));
    }

    var affiches = grille.children.length;
    message.textContent = affiches + " résultat(s) affiché(s) sur " + total + ".";
    bouton.hidden = affiches >= total;
  } catch (erreur) {
    message.textContent = "Erreur pendant la recherche. Réessaie.";
  }

  bouton.disabled = false;
}

champ.addEventListener("input", function () {
  clearTimeout(minuteur);
  minuteur = setTimeout(function () {
    lancerRecherche(champ.value.trim(), 1);
  }, 400);
});

bouton.addEventListener("click", function () {
  lancerRecherche(rechercheActuelle, pageActuelle + 1);
});

var suggestions = document.querySelectorAll(".suggestion");
for (var i = 0; i < suggestions.length; i++) {
  suggestions[i].addEventListener("click", function () {
    champ.value = this.textContent;
    lancerRecherche(champ.value.trim(), 1);
    champ.focus();
  });
}
