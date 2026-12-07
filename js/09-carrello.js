// Traccia 09 · Il carrello della frutta
// La consegna è nel README, alla voce "09 · Il carrello della frutta".

// # I dati: sono già pronti, non cambiarli.
const listinoFrutta = [
  { nome: 'Mele', prezzoAlChilo: 2.2 },
  { nome: 'Arance', prezzoAlChilo: 1.8 },
  { nome: 'Cachi', prezzoAlChilo: 3 },
  { nome: 'Melograni', prezzoAlChilo: 4.5 },
];

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 -
  3 -
*/

// # Il tuo codice

const form = document.getElementById("modulo-carrello")
const frutto = document.getElementById("campo-frutto")
const chili = document.getElementById("campo-chili")
const lista = document.getElementById("lista-carrello")
const errore = document.getElementById("messaggio-errore")
const totale = document.getElementById("totale-carrello")

let elencoFrutta = ""
let somma = 0

listinoFrutta.forEach((frutto) => elencoFrutta += `<option value=${frutto.nome}>${frutto.nome} (${frutto.prezzoAlChilo.toFixed(2)} €/kg)</option>`)
frutto.innerHTML = elencoFrutta

function aggiungiAlCarrello(event) {
  event.preventDefault()
  if (chili.value > 0) {
    errore.innerText = ""

    const scelta = listinoFrutta.find(voce => voce.nome === frutto.value)
    const costoProdotto = scelta.prezzoAlChilo * parseInt(chili.value)

    lista.innerHTML += `<li>${scelta.nome}, ${chili.value} kg: ${costoProdotto.toFixed(2)} €</li>`
    somma += costoProdotto
    totale.innerText = `${somma.toFixed(2)} €`
  }
  else {
    errore.innerText = `Scrivi quanti chili, da 1 in su`
  }

}

form.addEventListener("submit", aggiungiAlCarrello)
