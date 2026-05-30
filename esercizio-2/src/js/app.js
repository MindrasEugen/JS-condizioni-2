
let peso = prompt("inserisci il peso della valigia");
const prezzo = 36;

if (peso > 23) {
    console.log("costo del biglietto" + (prezzo + 20) + "€")
} else {
    console.log("costo del biglietto" + prezzo + "€")
}