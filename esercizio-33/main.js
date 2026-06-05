let N = Number(prompt("inserisci un numero"));
let fat = 1;
let indice = 1;

while (indice <= N) {
    fat = fat * indice;
    indice++;
    console.log(fat)
}

console.log("il fattoriale di", N, "e", fat)


////////////////////versione 2/////////////////

let num = Number(prompt("inserisci un numero"));
let fat2 = 1;

for (let i = 1; i <= num; i++) {
    fat2 = fat2 * i;
    console.log(fat2)
}

console.log(" Il fattoriale di", num, "è", fat2)