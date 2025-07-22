function mostrarMenu() {
    let opcion;

    do {
        // Mostrar el menú
        opcion = prompt("Selecciona una opción:\n1 = Ver perfil\n2 = Cambiar contraseña\n3 = Salir");

        // Validar la opción seleccionada
        if (opcion === "1") {
            console.log("Opción seleccionada: Ver perfil");
        } else if (opcion === "2") {
            console.log("Opción seleccionada: Cambiar contraseña");
        } else if (opcion === "3") {
            console.log("Opción seleccionada: Salir");
            break; // Termina el programa si se elige "Salir"
        } else {
            console.log("¡Error! Debes seleccionar una opción válida (1, 2 o 3).");
        }
    } while (opcion !== "1" && opcion !== "2" && opcion !== "3");
}

mostrarMenu(); // Llamar la función para mostrar el menú                                                                    