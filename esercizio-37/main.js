let numero;

do {
    numero = Number(prompt("Inserisci un numero tra 1 e 10"))
    if (numero < 1 || numero > 10) {
        console.warn("valore non valido")
    }
} while (numero < 1 || numero > 10);

console.log("Il valore e valido")