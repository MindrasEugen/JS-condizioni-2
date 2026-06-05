// const num1 = Number(prompt("inserisci il primo numero"));
// const num2 = Number(prompt("inserisci il secondo numero"));
// const num3 = Number(prompt("inserisci il terzo numero"));
// const num4 = Number(prompt("inserisci il quarto numero"));
// const num5 = Number(prompt("inserisci il quinto numero"));


// if (num1 > num2 && num1 > num3 && num1 > num4 && num1 > num5) {
//     console.log("il numero più grande e", num1)
// } else if (num2 > num1 && num2 > num3 && num2 > num4 && num2 > num5) {
//     console.log("il numero più grande e", num2)
// } else if (num3 > num1 && num3 > num2 && num3 > num4 && num3 > num5) {
//     console.log("il numero più grande e", num3)
// } else if (num4 > num1 && num4 > num2 && num4 > num3 && num4 > num5) {
//     console.log("il numero più grande e", num4)
// } else {
//     console.log("il numero più grande e", num5)
// }

//////////////////////versione 2////////////////////////

// let massimo = 0;

// for (let i = 0; i < 5; i++) {
//     let numero = Number(prompt("inserisci un numero"));
//     if (numero > massimo) {
//         massimo = numero
//     }

// }

// console.log("il numero maggiore è:", massimo)


///////////////////////versione 3/////////////////////////


let massimo;

for (let i = 0; i < 5; i++) {
    let ilTuoNumero = Number(prompt("Inserisci un numero", (i + 1), "i"));
    if (i === 0) {
        massimo = ilTuoNumero
    } else if (ilTuoNumero > massimo) {
        massimo = ilTuoNumero
    }
}

console.log("Il numero maggiore è:", massimo)