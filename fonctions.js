// 1. Chaînes de caractères
function inverserChaine(chaine) {
  return chaine.split("").reverse().join("");
}

function compterCaracteres(chaine) {
  return chaine.length;
}

function mettreMajuscules(phrase) {
  return phrase
    .split(" ")
    .map((mot) => mot.charAt(0).toUpperCase() + mot.slice(1))
    .join(" ");
}

// 2. Tableaux
function trouverMax(tableau) {
  return Math.max(...tableau);
}

function trouverMin(tableau) {
  return Math.min(...tableau);
}

function sommeTableau(tableau) {
  return tableau.reduce((acc, val) => acc + val, 0);
}

function filtrerTableau(tableau, condition) {
  return tableau.filter(condition);
}

// 3. Mathématiques
function factorielle(n) {
  if (n < 0) return null;
  let resultat = 1;
  for (let i = 2; i <= n; i++) {
    resultat *= i;
  }
  return resultat;
}

function estPremier(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function fibonacci(nbTermes) {
  if (nbTermes <= 0) return [];
  if (nbTermes === 1) return [0];

  const suite = [0, 1];
  while (suite.length < nbTermes) {
    const suivant = suite[suite.length - 1] + suite[suite.length - 2];
    suite.push(suivant);
  }
  return suite;
}

// Tests rapides
console.log("Inverse :", inverserChaine("bonjour"));
console.log("Longueur :", compterCaracteres("bonjour"));
console.log("Majuscules :", mettreMajuscules("bonjour tout le monde"));
console.log("Max :", trouverMax([4, 18, 2, 9]));
console.log("Min :", trouverMin([4, 18, 2, 9]));
console.log("Somme :", sommeTableau([1, 2, 3, 4]));
console.log("Filtre > 5 :", filtrerTableau([2, 6, 4, 10], (x) => x > 5));
console.log("Factorielle 5 :", factorielle(5));
console.log("Premier 7 :", estPremier(7));
console.log("Fibonacci 6 :", fibonacci(6));
