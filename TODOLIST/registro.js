const usuariodefault = "Pilar Medina";
const contradefault = "1234";

const form = document.getElementById("Form-Registro");
const mensaje = document.getElementById("mensaje");

const boton = document.getElementById("acceder");
boton.addEventListener("click", function(){

    const usuario = document.getElementById("usuario").value;
    const contra = document.getElementById("contra").value;

    if(usuario == usuariodefault && contra == contradefault){
        mensaje.textContent = "Acceso Concedido";
        mensaje.style.color = "green";


          setTimeout(() => {
            window.location.href = "index.html";
        }, 1500);
        
    }
    else{
        mensaje.textContent = "Acceso Denegado, Intente de nuevo";
        mensaje.style.color = "red";
        setTimeout(100000);
    }

});

