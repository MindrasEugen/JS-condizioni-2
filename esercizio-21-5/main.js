let numero = 0;
let moltiplicatore = Number(prompt("Quale tabellina vuoi sapere?"))

while (numero <= 10 * moltiplicatore) {
    let risultato = (numero * moltiplicatore);
    console.log(risultato);
    numero++
}