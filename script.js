const button = document.getElementById("testButton");
const result = document.getElementById("result");
const loader = document.getElementById("loader");

button.addEventListener("click", () => {
  button.disabled = true;
  button.textContent = "Analyse läuft...";
  result.textContent = "Ihre Verbindung wird analysiert.";
  loader.classList.remove("hidden");

  setTimeout(() => {
    const download = Math.floor(Math.random() * 70) + 40;
    const upload = Math.floor(Math.random() * 25) + 10;
    loader.classList.add("hidden");
    result.textContent = `Download: ${download} Mbit/s | Upload: ${upload} Mbit/s (Mock wert)`;
    button.textContent = "Speedtest erneut starten";
    button.disabled = false;
    playSuccessSound();
  }, 2500);
});

function playSuccessSound() {
  const audioContext = new AudioContext();
  const notes = [523.25, 659.25, 783.99];

  notes.forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.frequency.value = frequency;
    oscillator.type = "sine";
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    gain.gain.setValueAtTime(0, audioContext.currentTime + index * 0.12);
    gain.gain.linearRampToValueAtTime(0.15, audioContext.currentTime + index * 0.12 + 0.02);
    gain.gain.linearRampToValueAtTime(0, audioContext.currentTime + index * 0.12 + 0.15);
    oscillator.start(audioContext.currentTime + index * 0.12);
    oscillator.stop(audioContext.currentTime + index * 0.12 + 0.16);
  });
}