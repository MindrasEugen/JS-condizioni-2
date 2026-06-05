console.log("test")


const x = Math.floor(Math.random() * 100) + 1;
let y;

//console.log(x);


while (y !== x) {
    y = Number(prompt("Inserisci un numero tra 1 e 100"));
    if (y < x) {
        console.log("Troppo basso");
    } else if (y > x) {
        console.log("Troppo alto");
    }
}


console.log("Hai indovinato! Il numero era:", y)
