let opcion = parseInt(prompt("Ingrese una opción: \n1 = Sumar\n2 = Restar\n3 = Multiplicar\n4 = Dividir"));

switch (opcion) {
    case 1:
        console.log("Suma");
        break;
    case 2:
        console.log("Resta");
        break;
    case 3:
        console.log("Multiplicación");
        break;
    case 4:
        console.log("División");
        break;
    default:
        console.log("Opción inválida");
}