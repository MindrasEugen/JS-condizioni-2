let parola = "cane";
let tentativo = "";

while (tentativo !== parola) {
    tentativo = prompt("indovina la parola segreta").toLowerCase();
    if (tentativo !== parola) {
        console.log("non hai indovinato, ritenta!");
    }
}

console.log("hai indovinato!!")