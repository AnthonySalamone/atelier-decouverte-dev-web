// JS = le comportement : ce qui se passe sur la page


// MISSION 13 : remplace 0 par ton nombre d'heures sur ton téléphone par jour
const heuresTelParJour = 0;

document.getElementById("calcul").textContent =
  "Ça fait " + heuresTelParJour * 365 + " heures par an, soit " + Math.round(heuresTelParJour * 365 / 24) + " jours entiers.";


// MISSION 14 : enlève les // devant la ligne du milieu, et choisis ta couleur
document.getElementById("bouton-couleur").addEventListener("click", function () {
  // document.body.style.backgroundColor = "hotpink";
});


// MISSION 15 : change le numéro (de 1 à 1025)
const numeroPokemon = 25;

fetch("https://pokeapi.co/api/v2/pokemon/" + numeroPokemon)
  .then(function (reponse) { return reponse.json(); })
  .then(function (donnees) {
    document.getElementById("pokemon-image").src = donnees.sprites.front_default;
    document.getElementById("pokemon-nom").textContent = donnees.name;
  });
