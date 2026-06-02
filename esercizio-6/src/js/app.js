let prezzo = prompt("Inserisci il prezzo");
prezzo = Number(prezzo);

const tessera = prompt("hai la tessera fedeltà?");

if (tessera === "si") {
    console.log(prezzo = prezzo - (prezzo * 10 / 100))
} else {
    console.log(prezzo);
}