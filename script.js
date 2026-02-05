let inputSec = document.getElementById('sec');
let btnStart = document.getElementById('start');
let btnPause = document.getElementById('pause');
let btnReset = document.getElementById('reset');
let display = document.getElementById('display');

let timerId = null;      // qui salvo setInterval
let tempoRimasto = 0;    // secondi rimasti
let inPausa = false;     // serve per capire se devo riprendere

function aggiornaDisplay() {
  display.innerText = tempoRimasto;
}

function avviaCountdown() {
  // se c'è già un timer attivo, non ne creo un altro
  if (timerId !== null) return;

  timerId = setInterval(function () {
    tempoRimasto--;

    if (tempoRimasto <= 0) {
      tempoRimasto = 0;
      aggiornaDisplay();
      clearInterval(timerId);
      timerId = null;
      inPausa = false;
      return;
    }

    aggiornaDisplay();
  }, 1000);
}

// AVVIA
btnStart.addEventListener('click', function () {
  // EXTRA: se ero in pausa, riparto dal tempoRimasto senza rileggere l’input
  if (inPausa === true) {
    inPausa = false;
    avviaCountdown();
    return;
  }

  // altrimenti prendo i secondi dall’input
  let sec = Number(inputSec.value);

  if (!sec || sec < 0) {
    alert('Inserisci un numero di secondi valido');
    return;
  }

  tempoRimasto = sec;
  aggiornaDisplay();
  avviaCountdown();
});

// PAUSA (stoppa ma non azzera)
btnPause.addEventListener('click', function () {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
    inPausa = true;
  }
});

// RESET (azzera e pulisce input)
btnReset.addEventListener('click', function () {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }

  tempoRimasto = 0;
  inPausa = false;
  inputSec.value = '';
  aggiornaDisplay();
});

// stato iniziale
aggiornaDisplay();
