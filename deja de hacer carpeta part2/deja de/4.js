
const contraseñaUsuario = prompt("Ingresa tu contraseña:");
validarContraseña(contraseñaUsuario);

function validarContraseña(contraseña) {
  
    while (contraseña.length <= 8 ) {
        alert("Contraseña no es valida debe tener 8 caracteres");
        contraseña = prompt("Ingresa tu contraseña")
    }
  }
  alert("Contraseña valida");