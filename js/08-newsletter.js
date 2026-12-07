// Traccia 08 · La newsletter
// La consegna è nel README, alla voce "08 · La newsletter".

// # I dati: sono già pronti, non cambiarli.
// I dati arrivano dal form.

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 -
  3 -
*/

// # Il tuo codice

const messaggio = document.getElementById("messaggio-newsletter")
const campoNome = document.getElementById("campo-nome")
const campoEmail = document.getElementById("campo-email")
const form = document.getElementById("modulo-newsletter")

function iscrizione(event) {
  event.preventDefault()
  const name = campoNome.value.trim()
  const mail = campoEmail.value.trim()
  if (name === "" || mail === "") {
    messaggio.className = 'errore'
    messaggio.innerText = `Scrivi il nome e la email.`
  }
  else {
    messaggio.className = 'successo'
    messaggio.innerText = `Grazie ${name}, ti scriveremo a ${mail}`
    campoEmail.value = ""
    campoNome.value = ""
  }

}

form.addEventListener("submit", iscrizione)

