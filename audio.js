var audio = new AudioContext();
var notes = [55, 82.5, 110];

for (var i = 0; i < notes.length; i++) {
  var osc = audio.createOscillator();
  var gain = audio.createGain();
  osc.type = "sine";
  osc.frequency.value = notes[i];
  gain.gain.value = 0.05;
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start();
}

document.addEventListener("click", function () {
  audio.resume();
});
