
let moneta = prompt("Scegli Croce o Testa e premi OK", "Buona Fortuna!");
moneta = Math.random();
if (moneta < 0.5) {
    console.log("Testa")
} else {
    console.log("Croce")
}