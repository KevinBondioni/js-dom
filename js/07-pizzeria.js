// Traccia 07 · Il menu della pizzeria
// La consegna è nel README, alla voce "07 · Il menu della pizzeria".

// # I dati: sono già pronti, non cambiarli.
const menuPizzeria = [
  { nome: 'Margherita', prezzo: 6 },
  { nome: 'Marinara', prezzo: 5 },
  { nome: 'Diavola', prezzo: 7.5 },
  { nome: 'Quattro formaggi', prezzo: 8.5 },
  { nome: 'Napoli', prezzo: 6.5 },
];

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 -
  3 -
*/

// # Il tuo codice

const pulsante = document.getElementById("pulsante-economiche")
const lista = document.getElementById("lista-pizze")

let vociMenu = ""

menuPizzeria.forEach((pizza) => vociMenu += `<li>${pizza.nome} <span class="prezzo">${pizza.prezzo.toFixed(2)} €</span></li>`)

function filter() {
  vociMenu = ""
  menuPizzeria.forEach((pizza) => {
    if (pizza.prezzo < 7) {
      vociMenu += `<li>${pizza.nome} <span class="prezzo">${pizza.prezzo.toFixed(2)} €</span></li>`
    }
    lista.innerHTML = vociMenu
  })
}

lista.innerHTML = vociMenu

pulsante.addEventListener("click", filter)