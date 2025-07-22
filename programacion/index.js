document.getElementById("loginForm").addEventListener("submit", function(e) {
e.preventDefault();

    const email = document.getElementById("inputEmail").value;
    const password = document.getElementById("inputPassword").value;
    const message = document.getElementById("message").value;

    const correo_valido = "vttorrescena@gmail.com";
    const contraseña_valida = "SoyBatman11"
    
    if(email == correo_valido && password == contraseña_valida){
        Swal.fire({
            title: "Sesion correcta!",
            icon: "NICE",
            draggable: true
          });
    }else{
        Swal.fire({
            icon: "ERROR",
            title: "Sesion incorrecta.",
            text: "Contaseña y/o usuario no validos.",
            footer: 'Tas baneado'
          });
    }




});