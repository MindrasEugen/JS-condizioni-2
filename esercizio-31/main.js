let N = prompt("Inserisci un numero");
let numDispari = 0;

while (numDispari < N) {
    numDispari++;
    if (numDispari % 2 !== 0) {
        console.log(numDispari)
    }
}