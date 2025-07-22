function esCorreoValido(correo) {
    return correo.includes("@") && correo.includes(".");
  }
  
  let correo;
  
  do {
    correo = prompt("Ingresa tu correo electrónico:");
    if (!esCorreoValido(correo)) {
      alert("Correo inválido. Debe contener '@' y '.'");
    }
  } while (!esCorreoValido(correo));
  
  alert("Correo válido: " + correo);