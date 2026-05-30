
const eta = prompt("inserisci la tua eta");
const genere = prompt("Di che genere sei: M/F?")

if (genere == "M" || genere == "m" && eta >= 67) {
    console.log("Puoi andare in pensione")
} else if (genere == "F" || genere == "f" && eta >= 62) {
    console.log("Puoi andare in pensione")
} else {
    console.log("Devi ancora lavorare")
}