# Déroulé de l'atelier

| Fichier | C'est quoi |
|---|---|
| `index.html` + `style.css` + `script.js` | La page **Missions** : 15 mini défis (5 "hacker" avec l'inspecteur et la console, 4 HTML, 3 CSS, 3 JS). Chacun se valide tout seul. |
| `verif.js` | Le script qui valide les missions (elle n'y touche pas) |
| `perso.html` + `perso.css` + `perso.js` | **Un modèle de page perso**, sans lien depuis les missions : à lui donner une fois sa page de zéro terminée. Elle en fait ce qu'elle veut. |
| `a-toi-de-jouer.html` | **Le guide "À toi de jouer"** : 11 étapes pour créer sa page de zéro, avec du code à copier, un défi par étape et l'aperçu en direct à droite. |
| `ma-page.html` + `ma-page.css` + `ma-page.js` | Les fichiers presque vides où elle construit sa page en suivant le guide. |

## 1. Missions hacker (20-30 min)
Glisser `index.html` dans Chrome. Les 5 premières missions se font uniquement avec l'inspecteur et la console :
1. Fake news : réécrire un gros titre sur un vrai site d'actu, puis faire une capture
2. Le bouton bloqué : supprimer `disabled` pour récupérer le trophée
3. Le message invisible : décocher `opacity: 0` dans l'onglet Styles
4. Le mot de passe : il est caché dans un commentaire HTML (`banane-quantique`)
5. La console : taper `pirater()`, et la page passe en mode Matrix pendant 3 secondes

Le message à faire passer : une page web n'est que du code que le navigateur affiche, et on peut tout lire.
Puis l'image à retenir pour la suite : HTML = ce qu'il y a, CSS = à quoi ça ressemble, JS = ce qui se passe.

## 2. Missions code (45 min à 1h)
Ouvrir le dossier dans VS Code. La boucle à lui faire prendre en main : **modifier → Cmd+S → Cmd+R dans Chrome**.
Si une mission ne passe pas, ouvrir la console (F12) : les erreurs y sont en rouge.

## 3. Page perso (1h+)
Elle personnalise `perso.html` comme elle veut. Il y a une antisèche en commentaire en haut du fichier, et 3 couleurs à changer en haut de `perso.css` pour changer toute l'ambiance.
Idées si elle sèche : changer de police avec Google Fonts, ajouter une section, mettre un Pokémon (reprendre le code de la mission 15), mettre ses vraies photos dans le dossier et les afficher avec `<img src="photo.jpg">`.

Ou, si elle préfère partir de zéro, le guide **`a-toi-de-jouer.html`** : elle l'ouvre dans Chrome à côté de VS Code et suit les étapes (titre → couleurs → police → image → liste → cartes → animation → bouton → API → finitions). L'aperçu se recharge dès qu'elle revient sur Chrome, et le guide retient l'étape où elle s'est arrêtée.

Pour tout remettre à zéro (missions et guide), taper `localStorage.clear()` dans la console.

## 4. Repartir avec
- **En ligne** : glisser le dossier sur https://app.netlify.com/drop pour obtenir une vraie URL. Il faut un compte gratuit pour que le site reste en ligne.
- Le dossier en zip ou sur une clé, pour qu'elle continue chez elle avec [VS Code](https://code.visualstudio.com) ou [CodePen](https://codepen.io).
