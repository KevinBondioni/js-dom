// Traccia 03 · Il tema scuro
// La consegna è nel README, alla voce "03 · Il tema scuro".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina.

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 -
  3 -
*/

// # Il tuo codice

function cambioTema() {
  body.classList.toggle("tema-scuro")
  if (pulsante.innerText === "Tema scuro") {
    pulsante.innerText = "Tema chiaro"
  }
  else if (pulsante.innerText === "Tema chiaro") {
    pulsante.innerText = "Tema scuro"
  }
}

const body = document.querySelector("body")
const pulsante = document.getElementById("pulsante-tema")

pulsante.addEventListener('click', cambioTema)


