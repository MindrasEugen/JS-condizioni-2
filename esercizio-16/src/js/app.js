
const saldo = prompt("Inserisci il saldo del conto");
const importo = prompt("Inserisci importo da prelevare");

if (importo > 0 && saldo > importo) {
    console.log("Prelievo effettuato")
} else {
    console.log("Saldo insufficiente")
}