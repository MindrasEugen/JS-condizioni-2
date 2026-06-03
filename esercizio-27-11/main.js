let tentativi = 3;
let password = "1234";
let userPW;

do {
    userPW = prompt("Inserisci la tua password");
    tentativi--;
    console.warn("Password errata")

} while (userPW !== password && tentativi > 0)



if (userPW === password) {
    console.log("Benvenuto")
} else {
    console.warn("Bloccato")
}