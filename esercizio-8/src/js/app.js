
const username = prompt("inserisci il tuo username");
const password = prompt("inserisci la tua password");

if (username === "admin" && password === "1234") {
    console.log("Login effetuato")
} else {
    console.log("Credenziali errate")
}