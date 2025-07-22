
let leer= prompt("Ingresa un numero decimal:");
let num1 = parseFloat(leer );
if (isNaN(num1 )) {

  alert("ingrese un  numero valido");

}
else 
{  

let decimal = Math.round(num1);
  console.log("numero original:", num1);
  console.log("el numero redondeado hacia abajo es:",decimal);

}