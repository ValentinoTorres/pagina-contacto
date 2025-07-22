let leer= prompt("Ingresa un numero:");
let num = parseFloat(leer );

if (isNaN(num )) {

  alert("ingresa un numero");

}
else 
{  

let raiz = Math.sqrt(num);
  console.log("la raiz cuadrada:", raiz);

}