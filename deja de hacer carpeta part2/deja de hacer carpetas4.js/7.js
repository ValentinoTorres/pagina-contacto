let contador = 0;
let numero = parseInt(prompt("Ingrese un número:"));

while (numero >= 0) {
    contador++;
    numero = parseInt(prompt("Ingrese otro número:"));
}

console.log("Cantidad de números ingresados:", contador);