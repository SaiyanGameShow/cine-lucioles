async function chercherFilms(recherche, page) {
  var url = URL_API + "?apikey=" + API_KEY + "&s=" + encodeURIComponent(recherche) + "&type=movie&page=" + page;
  var reponse = await fetch(url);
  var donnees = await reponse.json();
  return donnees;
}

async function recupererFilm(id, resume) {
  var url = URL_API + "?apikey=" + API_KEY + "&i=" + id + "&plot=" + resume;
  var reponse = await fetch(url);
  var donnees = await reponse.json();
  return donnees;
}
