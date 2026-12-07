// Traccia 05 · Il contatore dei "Mi piace"
// La consegna è nel README, alla voce "05 · Il contatore dei "Mi piace"".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina.
const massimoLike = 10;

/*
  STEPS
  1 - recupero tutto cio che mi serve dall'html 
  2 - attivo i pulsanti
  2 - creo la funzione per incrementare il conteggio
  3 - creo la funzione per azzerare
  4 
*/

// # Il tuo codice
const like = document.getElementById("pulsante-like")
const azzera = document.getElementById("pulsante-azzera")
const numeroLike = document.getElementById("numero-like")
const messaggio = document.getElementById("messaggio-like")
let contatore = 0

function aumento() {
  contatore++;
  numeroLike.innerText = contatore
  if (contatore == 10) {
    like.disabled = true
    messaggio.innerText = "Hai raggiunto il massimo"
  }
}

function reset() {
  contatore = 0
  numeroLike.innerText = contatore
  like.disabled = false
  messaggio.innerText = ""
}

like.addEventListener("click", aumento)

azzera.addEventListener("click", reset)