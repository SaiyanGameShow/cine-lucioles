# Ciné Lucioles

Site web pour le cinéma d'un petit village, réalisé dans le cadre d'un mini-projet de JavaScript. On peut voir les films à l'affiche, chercher un film et lire sa fiche détaillée. Les données viennent de l'API OMDb.

Réalisé par : Adam Hamdad et Adam Bellaouness

**Dépôt GitHub :** https://github.com/SaiyanGameShow/cine-lucioles

## Les pages

### Accueil (index.html)
- Une bannière avec une vidéo en fond
- Les films tendances, affichés 3 par 3
- Pour chaque film : l'affiche, le titre, un petit résumé et un lien "En savoir plus"
- Un bouton "Charger plus de films"

### Recherche (search.html)
- Une barre de recherche : les résultats s'affichent pendant qu'on écrit, sans recharger la page
- Des boutons de suggestion pour tester rapidement
- Un bouton "Charger plus de résultats"

### Détails d'un film (movie.html)
- Le titre, l'affiche et le résumé complet
- Les genres, les acteurs et les notes
- La date de sortie DVD au format jj/mm/aaaa

## Technologies utilisées
- HTML et CSS (le site s'adapte au mobile et à l'ordinateur)
- JavaScript (avec fetch pour appeler l'API)
- API OMDb pour les données des films
- Git et GitHub pour le suivi du projet

## Lancer le site
1. Télécharger le projet et l'ouvrir dans VS Code
2. Créer le fichier `js/config.js` (voir la partie suivante)
3. Faire un clic droit sur `index.html` puis "Open with Live Server"

Il faut utiliser un serveur comme Live Server : ouvrir directement le fichier html dans le navigateur ne suffit pas.

## Clé API
Le fichier `js/config.js` contient la clé de l'API OMDb. Il n'est pas sur GitHub (il est dans le `.gitignore`) pour que la clé reste privée.

Pour tester le site, il faut donc le créer dans le dossier `js` avec ce contenu :

```js
var API_KEY = "ta-cle-ici";
var URL_API = "https://www.omdbapi.com/";
```

Une clé gratuite se demande sur https://www.omdbapi.com/apikey.aspx

## Les fichiers
- `css/style.css` : tout le style du site
- `js/api.js` : les appels à l'API
- `js/utils.js` : les fonctions utilisées par plusieurs pages (cartes de films, dates)
- `js/index.js`, `js/search.js` et `js/movie.js` : un fichier JavaScript par page
- `images/` : le logo et la vidéo de la bannière

## Organisation Git
Le projet est rangé en plusieurs branches, fusionnées dans `main` une fois terminées :
- `main` : la version stable du site
- `feature/base-commune` : le style, les images et les fonctions communes
- `feature/page-accueil` : la page d'accueil
- `feature/page-recherche` : la page de recherche
- `feature/page-film` : la page de détails

Les messages de commit commencent par un mot qui dit le type de changement : `feat` pour une nouvelle fonctionnalité, `style` pour l'apparence, `docs` pour la documentation, `chore` pour la configuration et `merge` pour une fusion de branche.
