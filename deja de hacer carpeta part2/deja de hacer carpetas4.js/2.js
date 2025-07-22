let letra = prompt("Ingrese un carácter:");
switch (letra) {
    case "a":
    case "e":
    case "i":
    case "o":
    case "u":
        console.log("Es una vocal.");
        break;
    default:
        console.log("No es una vocal.");
}