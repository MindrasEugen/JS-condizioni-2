let numeroVoti = 0;
let sommaVoti = 0;
let voto;

do {
    voto = Number(prompt("inserisci un altro voto oppure 0 per terminare"))
    sommaVoti = sommaVoti + voto;
    numeroVoti++
} while (voto !== 0);

let media = sommaVoti / numeroVoti;

console.log("La tua media e:", media)