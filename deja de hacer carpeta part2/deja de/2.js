const nombreUsuario = prompt("Ingresa tu nombre:");
validarNombre(nombreUsuario);

function validarNombre(nombre) {
    const contieneNumeros = /\d/;
  
    if (nombre.length >= 3 && !contieneNumeros.test(nombre)) {
      alert("Nombre válido");
    } else {
      alert("Nombre inválido. Debe tener al menos 3 letras y no contener números.");
    }
  }