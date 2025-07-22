
let edad = parseInt(prompt("¿Cuántos años tenés?"));
let tieneDocumento = prompt("¿Tenés documento? (sí / no)").toLowerCase();

if (edad >= 18 && tieneDocumento === "sí") {
    console.log("Podés ingresar al boliche.");
} else {
    console.log("No podés ingresar al boliche.");
}