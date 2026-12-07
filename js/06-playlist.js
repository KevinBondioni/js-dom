// Traccia 06 · La playlist
// La consegna è nel README, alla voce "06 · La playlist".

// # I dati: sono già pronti, non cambiarli.
const braniPlaylist = ['Azzurro', 'Volare', 'Felicità', 'Sarà perché ti amo', 'Vamos a la playa', 'Destinazione paradiso'];

/*
  STEPS
  1 - recupero numero brani e lista brani 
  2 - modifico numero brani affinche mostri la lenght di braniPlaylist
  3 - inserisco un forEach che mi passa la lista e affiunge alla lista ogni canzone
*/

// # Il tuo codice

const numeroBrani = document.getElementById("numero-brani")
const listaBrani = document.getElementById("lista-brani")

numeroBrani.innerText = `${braniPlaylist.length} Brani`

braniPlaylist.forEach((brano) => listaBrani.innerHTML += `<li>${brano}</li>`)

// for (let i = 0; i < braniPlaylist.length; i++) {
//   listaBrani.innerHTML += `<li>${braniPlaylist[i]}</li>`
// }

