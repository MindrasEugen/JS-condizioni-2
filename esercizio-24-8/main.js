const x = Math.floor(Math.random() * 10)
let y; //= Number(prompt("indovina il numero segreto"))

while (y !== x) {
    y = Number(prompt("indovina il numero"))
    console.log(y + " " + "numero sbagliato, riprova!");

}

console.log("hai indovinato!! Il numero era:", y)