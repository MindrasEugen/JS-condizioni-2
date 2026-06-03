let totale = 0;
let prezzo = Number(prompt("inserisci un prezzo alla volta"));

while (prezzo !== 0) {
    totale = totale + prezzo;
    prezzo = Number(prompt("inserisci il prossimo prezzo oppure 0 per terminare"))
}

console.log(totale)