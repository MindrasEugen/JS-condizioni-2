
let temp = prompt("Quale è la temperatura esterna?");


if (temp <= 15) {
    let piove = prompt("Piove? si/no");
    if (piove === "si") {
        console.log("Metti impermeabile")
    } else {
        console.log("Metti la giacca")
    }
} else {
    console.log("vai leggero")
}