
let saldo = prompt("Inserisci il saldo del conto");
saldo = Number(saldo);
let importo = prompt("Inserisci importo da prelevare");
importo = Number(importo)


if (importo > 0 && saldo > importo) {
    console.log("Prelievo effettuato")
    console.log("Nuovo saldo" + " " + (saldo - importo))
} else {
    console.log("Saldo insufficiente")
}