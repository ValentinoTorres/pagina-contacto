const contraseñaCorrecta = "1108";
let contraseña;

do {
    contraseña = prompt("Ingrese la contraseña:");
} while (contraseña !== contraseñaCorrecta);

console.log("¡Contraseña correcta!");