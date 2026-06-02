
let giorno = prompt("Che giorno e oggi?");
giorno = giorno.trim();


if (giorno.toLowerCase() === 'sabato' || giorno.toLowerCase() === 'domenica') {
    console.log("Buon Weekend!")
} else {
    console.log("Buon lavoro!")
}   