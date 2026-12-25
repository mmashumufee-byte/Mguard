// All messages are fictional examples. This page has no send action.
const messages = {
  "en-IN": ["I’m starting my trip now.", "I’m on my way.", "I’ve reached my destination."],
  "kn-IN": ["ನಾನು ಈಗ ಪ್ರಯಾಣ ಆರಂಭಿಸುತ್ತಿದ್ದೇನೆ.", "ನಾನು ದಾರಿಯಲ್ಲಿದ್ದೇನೆ.", "ನಾನು ಗಮ್ಯಸ್ಥಾನ ತಲುಪಿದ್ದೇನೆ."],
  "hi-IN": ["मेरा सफ़र अब शुरू हो रहा है।", "मैं रास्ते में हूँ।", "मैं अपनी मंज़िल पर पहुँच गई हूँ।"]
};
const stages = document.querySelectorAll(".options button");
const language = document.querySelector("#language");
const message = document.querySelector("#message");
const speak = document.querySelector("#speak");
const note = document.querySelector("#note");
const speech = window.speechSynthesis;
const available = speech && typeof window.SpeechSynthesisUtterance === "function";
const hint = available ? "Voice availability depends on your device." : "Voice unavailable here. You can still read the text.";
let stage = 0;
let active = null;
let timer;

function finish(text) {
  active = null;
  clearTimeout(timer);
  speak.querySelector("span").textContent = "Read aloud";
  note.textContent = text;
}
function stop() {
  const wasPlaying = active;
  finish(hint);
  if (wasPlaying) speech.cancel();
}
function update() {
  stop();
  message.lang = language.value;
  message.textContent = messages[language.value][stage];
  stages.forEach((button, i) => button.setAttribute("aria-pressed", String(i === stage)));
}
stages.forEach((button, i) => button.addEventListener("click", () => {
  stage = i;
  update();
}));
language.addEventListener("change", update);
speak.addEventListener("click", () => {
  if (active) return stop();
  if (!available) return finish(hint);
  const failure = "Couldn’t play this voice. Read the text or try English.";
  try {
    const utterance = new SpeechSynthesisUtterance(message.textContent);
    const lang = language.value;
    const voices = speech.getVoices();
    const voice = voices.find(v => v.lang === lang) ||
      voices.find(v => v.lang.split(/[-_]/)[0] === lang.slice(0, 2));
    if (voices.length && !voice) return finish(failure);
    if (voice) utterance.voice = voice;
    utterance.lang = lang;
    active = utterance;
    speak.querySelector("span").textContent = "Stop";
    note.textContent = "Preparing voice…";
    utterance.onstart = () => { if (active === utterance) note.textContent = "Reading aloud…"; };
    utterance.onend = () => { if (active === utterance) finish(hint); };
    utterance.onerror = () => { if (active === utterance) finish(failure); };
    timer = setTimeout(() => {
      if (active === utterance) { stop(); finish(failure); }
    }, 15000);
    speech.speak(utterance);
  } catch { finish(failure); }
});
window.addEventListener("pagehide", stop);
update();
