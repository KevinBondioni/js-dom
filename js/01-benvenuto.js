// Traccia 01 · Il benvenuto della libreria
// La consegna è nel README, alla voce "01 · Il benvenuto della libreria".

// # I dati: sono già pronti, non cambiarli.
const nomeNegozio = 'Libreria Pagine Sparse';
const orarioApertura = '10:00';

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 - mi serve id nome negozio   
  3 - tramite inner text modifico il testo 
  4 - mi serve l' id messagio benvenuto
  5 - tramite inner html modifico il testo aggiungendo l'orario tramite variabile
  6 - aggiungo strong per mettere l'orario in grassetto 
*/

// # Il tuo codice

const titolo = document.getElementById("nome-negozio")
titolo.innerText = nomeNegozio
console.log(titolo)

const orario = document.getElementById("messaggio-benvenuto")
orario.innerHTML = `Oggi apriamo alle <strong>${orarioApertura}<\strong>`