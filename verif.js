// Ce fichier vérifie tes missions automatiquement. Pas besoin d'y toucher.

function valider(numero, test) {
  let reussi = false;
  try { reussi = Boolean(test()); } catch (erreur) {}
  document.querySelector('[data-mission="' + numero + '"]').classList.toggle("reussie", reussi);
}

// Les missions "hacker" disparaissent quand on recharge : on note dans le navigateur qu'elles sont faites
function lire(cle) {
  try { return localStorage.getItem(cle); } catch (erreur) { return null; }
}

function ecrire(cle, valeur) {
  try { localStorage.setItem(cle, valeur); } catch (erreur) {}
}

function reussir(numero) {
  ecrire("mission-" + numero, "ok");
  verifier();
}

function dejaFaite(numero) {
  return lire("mission-" + numero) === "ok";
}

function verifier() {
  // Pendant l'effet Matrix tout est noir : on attend la fin pour vérifier
  if (document.body.classList.contains("matrix")) return;

  [1, 2, 3, 4, 5, 14].forEach(function (numero) {
    valider(numero, function () { return dejaFaite(numero); });
  });

  valider(6, function () {
    const texte = document.getElementById("nom").textContent.trim();
    return texte !== "" && texte !== "Change-moi";
  });
  valider(7, function () { return document.querySelectorAll("#liste li").length >= 4; });
  valider(8, function () { return document.querySelector("#image img[src]"); });
  valider(9, function () { return document.querySelector("#lien a[href]"); });
  valider(10, function () {
    return getComputedStyle(document.querySelector(".carre")).backgroundColor !== "rgb(255, 0, 0)";
  });
  valider(11, function () {
    return getComputedStyle(document.querySelector(".rond")).borderTopLeftRadius !== "0px";
  });
  valider(12, function () {
    return parseFloat(getComputedStyle(document.querySelector(".petit")).fontSize) >= 30;
  });
  valider(13, function () { return heuresTelParJour > 0; });
  valider(15, function () { return numeroPokemon !== 25; });

  const total = document.querySelectorAll(".mission").length;
  const reussies = document.querySelectorAll(".mission.reussie").length;
  document.getElementById("score").textContent = reussies + " / " + total;
  document.getElementById("barre").style.width = (reussies / total) * 100 + "%";
  // Les liens de la fin restent visibles, mais grisés tant que tout n'est pas fini
  const fini = reussies === total;
  document.getElementById("message-bravo").hidden = !fini;
  document.getElementById("verrou").hidden = fini;
  document.querySelectorAll("#bravo .gros-bouton").forEach(function (lien) {
    lien.classList.toggle("verrouille", !fini);
    lien.setAttribute("aria-disabled", String(!fini));
    lien.tabIndex = fini ? 0 : -1;
  });
}


// Mission 1 : sur l'honneur
document.getElementById("bouton-fake").addEventListener("click", function () { reussir(1); });

// Mission 2 : le bouton ne peut être cliqué que si "disabled" a été supprimé
document.getElementById("trophee").addEventListener("click", function () {
  this.textContent = "🏆 Trophée récupéré";
  reussir(2);
});

// Mission 4 : le mot de passe
document.getElementById("valider-mdp").addEventListener("click", function () {
  const reponse = document.getElementById("reponse-mdp");
  if (document.getElementById("mdp").value.trim().toLowerCase() === "banane-quantique") {
    reponse.textContent = "Accès autorisé.";
    reussir(4);
  } else {
    reponse.textContent = "Accès refusé.";
  }
});

// Mission 5 : la console
console.log("%cSalut hacker 👀", "font-size: 30px; font-weight: bold; color: #c6ff3d;");
console.log("Tape pirater() puis Entrée.");

function pirater() {
  document.body.classList.add("matrix");
  ecrire("mission-5", "ok");
  setTimeout(function () {
    document.body.classList.remove("matrix");
    verifier();
  }, 3000);
  return "Accès au mainframe autorisé. (Retourne voir la page.)";
}

// Mission 14 : on regarde si le clic a changé la couleur du fond
const fondAvant = getComputedStyle(document.body).backgroundColor;
document.getElementById("bouton-couleur").addEventListener("click", function () {
  if (document.body.classList.contains("matrix")) return;
  if (getComputedStyle(document.body).backgroundColor !== fondAvant) reussir(14);
});

// Mission 3 : on surveille la page toutes les secondes
setInterval(function () {
  if (!dejaFaite(3) && getComputedStyle(document.querySelector(".invisible")).opacity !== "0") reussir(3);
}, 1000);

verifier();
