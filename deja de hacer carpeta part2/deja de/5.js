function validarNumero() {
    let numero;

    // Pedir un número entero entre 1 y 100
    do {
        // Usamos prompt para pedir el número
        numero = prompt("Ingresa un número entero entre 1 y 100:");

        // Convertir el valor a un número entero
        numero = parseInt(numero);

        // Comprobar si el número es válido
        if (isNaN(numero)) {
            console.log("¡Error! Debes ingresar un número.");
        } else if (!Number.isInteger(numero)) {
            console.log("¡Error! Debes ingresar un número entero.");
        } else if (numero < 1 || numero > 100) {
            console.log("¡Error! El número debe estar entre 1 y 100.");
        }
    } while (isNaN(numero) || !Number.isInteger(numero) || numero < 1 || numero > 100);

    // Si el número es válido, mostrar el número
    console.log(`Número válido: ${numero}`);
}

validarNumero(); // Llamamos a la función para iniciar