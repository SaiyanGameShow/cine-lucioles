var listeIds = [
  "tt15239678",
  "tt9362722", 
  "tt6263850",  
  "tt22022452", 
  "tt15398776", 
  "tt6791350",  
  "tt1877830",  
  "tt0816692",  
  "tt1375666"   
];

var nombreParLot = 3;
var position = 0;

var grille = document.getElementById("grille-films");
var bouton = document.getElementById("bouton-plus");
var message = document.getElementById("message");

async function chargerFilms() {
  bouton.disabled = true;
  bouton.textContent = "Chargement...";
  message.textContent = "";

  try {
    var fin = position + nombreParLot;
    for (var i = position; i < fin && i < listeIds.length; i++) {
      var film = await recupererFilm(listeIds[i], "short");
      if (film.Response === "True") {
        grille.appendChild(creerCarte(film, film.Plot));
      }
    }
    position = fin;
  } catch (erreur) {
    message.textContent = "Impossible de charger les films. Vérifie ta connexion.";
  }

  bouton.disabled = false;
  bouton.textContent = "Charger plus de films";

  if (position >= listeIds.length) {
    bouton.hidden = true;
  }
}

bouton.addEventListener("click", chargerFilms);
chargerFilms();
