

const genere = prompt("Di che genere sei: M/F?");
const eta = prompt("inserisci la tua eta");


if (genere.toUpperCase() === "M" && eta >= 67 || genere.toUpperCase() === "F" && eta >= 62) {
    console.log("Puoi andare in pensione")
} else {
    console.log("Devi ancora lavorare")
}