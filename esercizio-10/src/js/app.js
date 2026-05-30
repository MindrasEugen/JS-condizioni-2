
const number = prompt("inserisci il numero di ore di stazionamento");
console.log(number);
if (number <= 2) {
    console.log("costo parcheggio 5€")
}
else if (number <= 5) {
    console.log("costo parcheggio 10€")
}
else {
    console.log("costo parcheggio 15€")
}