// ...existing code...
let score = localStorage.getItem('score') ? parseInt(localStorage.getItem('score')) : 0;
const scoreEl = document.getElementById('score');
if (scoreEl) scoreEl.innerText = 'Score : ' + score;

const choix = ['pierre', 'feuille', 'ciseaux'];

function play(userChoice) {
  const computerChoice = choix[Math.floor(Math.random() * 3)];
  const playerEl = document.getElementById('player');
  const computerEl = document.getElementById('computer');

  if (playerEl) playerEl.innerText = `Votre choix : ${emoji(userChoice)}`;
  if (computerEl) computerEl.innerText = `Choix de l'ordinateur : ${emoji(computerChoice)}`;

  let result = '';
  if (userChoice === computerChoice) {
    result = 'Égalité';
  } else if (
    (userChoice === 'pierre' && computerChoice === 'ciseaux') ||
    (userChoice === 'feuille' && computerChoice === 'pierre') ||
    (userChoice === 'ciseaux' && computerChoice === 'feuille')
  ) {
    result = 'Gagné';
    score += 1;
  } else {
    result = 'Perdu';
    score -= 1;
  }

  const resultEl = document.getElementById('result');
  if (resultEl) resultEl.innerText = 'Résultat : ' + result;
  if (scoreEl) scoreEl.innerText = 'Score : ' + score;
  localStorage.setItem('score', score);
}

function reset() {
  score = 0;
  if (scoreEl) scoreEl.innerText = 'Score : 0';
  localStorage.setItem('score', 0);

  const playerEl = document.getElementById('player');
  const computerEl = document.getElementById('computer');
  const resultEl = document.getElementById('result');

  if (playerEl) playerEl.innerText = 'Votre choix : -';
  if (computerEl) computerEl.innerText = "Choix de l'ordinateur : -";
  if (resultEl) resultEl.innerText = 'Résultat : -';
}

function emoji(choice) {
  return choice === 'pierre' ? '🪨 Pierre' : (choice === 'feuille' ? '📄 Feuille' : '✂ Ciseaux');
}
// ...existing code...