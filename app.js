// VOIX_TEST : tant qu'un son n'est pas enregistre, le telephone lit le mot avec sa propre voix arabe.
// Mettre false avant de vendre le livre.
const VOIX_TEST = true;
const racine = document.body.dataset.racine;
const info = document.getElementById('info');
let audio = null, actif = null, minuteur;
const synth = window.speechSynthesis;
if (synth) synth.getVoices();
function dire(t){ info.textContent = t; info.hidden = false; clearTimeout(minuteur); minuteur = setTimeout(() => info.hidden = true, 4000); }
function stop(){ if (audio) { audio.onended = audio.onerror = null; audio.pause(); audio = null; } if (synth) synth.cancel(); if (actif) actif.classList.remove('joue'); actif = null; }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-son]'); if (!b) return;
  stop(); actif = b; b.classList.add('joue');
  const fin = () => { if (actif === b) stop(); };
  const id = b.dataset.son, f = (window.SONS || []).find(n => n.replace(/\.[^.]+$/, '') === id);
  if (f) { audio = new Audio(racine + 'audio/' + f); audio.onended = fin; const rate = () => { if (actif === b) { stop(); dire("Le son ne se charge pas. Vérifie ta connexion."); } }; audio.onerror = rate; audio.play().catch(rate); return; }
  const v = VOIX_TEST && synth && synth.getVoices().find(x => /^ar/i.test(x.lang));
  if (!v) { fin(); dire("Ce son n'est pas encore enregistré."); return; }
  const u = new SpeechSynthesisUtterance(b.dataset.texte); u.voice = v; u.lang = v.lang; u.rate = .75; u.onend = u.onerror = fin; synth.speak(u);
  dire('Voix de test du téléphone, pas la voix finale.');
});
