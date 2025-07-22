let saldo = 1000;
let opcion;

do {
    opcion = parseInt(prompt("MENU:\n1 = Consultar saldo\n2 = Retirar dinero\n3 = Salir"));

    switch (opcion) {
        case 1:
            console.log("Su saldo es: " + saldo);
            break;
        case 2:
            let retiro = parseInt(prompt("Ingrese cantidad a retirar:"));
            if (retiro <= saldo) {
                saldo -= retiro;
                console.log("Retiro exitoso. Saldo actual: " + saldo);
            } else {
                console.log("Fondos insuficientes.");
            }
            break;
        case 3:
            console.log("Saliendo...");
            break;
        default:
            console.log("Opción inválida.");
    }
} while (opcion !== 3);