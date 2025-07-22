let edad = prompt("Ingrese su edad:");
edad = parseInt(edad);

while (isNaN(edad) || edad < 0 || edad > 120) {
    edad = parseInt(prompt("Edad inválida. Ingrese un número entre 0 y 120:"));
}

alert("Edad registrada: " + edad);