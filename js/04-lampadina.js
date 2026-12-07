// Traccia 04 · La lampadina
// La consegna è nel README, alla voce "04 · La lampadina".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina. Le due immagini sono nella cartella img.

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 -
  3 -
*/

// # Il tuo codice

const lampadina = document.getElementById("foto-lampadina")
const interruttore = document.getElementById("pulsante-luce")

function accendiSpegni() {
  if (lampadina.alt === "Lampadina spenta") {
    lampadina.src = "img/lampadina-accesa.svg"
    lampadina.alt = "Lampadina accesa"
    interruttore.innerText = "Spegni"
  }
  else if (lampadina.alt === "Lampadina accesa") {
    lampadina.src = "img/lampadina-spenta.svg"
    lampadina.alt = "Lampadina spenta"
    interruttore.innerText = "Accendi"

  }
}
interruttore.addEventListener('click', accendiSpegni)