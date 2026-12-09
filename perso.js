// Écris tes propres phrases (entre guillemets, séparées par des virgules)
const conseils = [
  "Ne jamais faire confiance à un pigeon.",
  "Le lundi n'existe que si tu y crois.",
  "Une sieste n'est jamais une perte de temps.",
  "Si tu ne trouves pas, regarde dans la poche de l'autre pantalon."
];

document.getElementById("bouton-conseil").addEventListener("click", function () {
  const auHasard = conseils[Math.floor(Math.random() * conseils.length)];
  document.getElementById("conseil").textContent = auHasard;
});
