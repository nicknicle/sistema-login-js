const envoltura = document.querySelector('.envoltura');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const btnPopup = document.querySelector('.btnLogin-popup');
const iconClose = document.querySelector('.icon-close');
/*Elemetos de los formularios*/
const formRegister = document.querySelector('.form-box.register form');
const formLogin = document.querySelector('.form-box.login form');
/*Inputs de registro*/
const inputUserReg = document.querySelector('.register input[type="text"]');
const inputEmailReg = document.querySelector('.register input[type="email"]');
const inputPassReg = document.querySelector('.register input[type="password"]');
/*Inputs de Login*/
const inputEmailLog = document.querySelector('.login input[type="email"]');
const inputPassLog = document.querySelector('.login input[type="password"]');


/*LOGICA DE ANIMACIÓN (INTERFAZ)*/
registerLink.addEventListener('click', ()=> {
    envoltura.classList.add('active');
});

loginLink.addEventListener('click', ()=> {
    envoltura.classList.remove('active');
});

btnPopup.addEventListener('click', ()=> {
    envoltura.classList.add('active-popup');
});

iconClose.addEventListener('click', ()=> {
    envoltura.classList.remove('active-popup');
})

/*lOGICA DE DATOS BACK-END*/
// EVENTO DE REGISTER
const esCorreoValido = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
formRegister.addEventListener('submit',(e) => {
    e.preventDefault();

    const username = inputUserReg.value.trim();
    const email = inputEmailReg.value.trim();
    const password = inputPassReg.value;

    if (username.length < 3) return alert("Nombre de usuario muy corto");
    if (!esCorreoValido(email)) return alert("Email no válido");
    if (password.length < 6) return alert("La contraseña debe tener al menos 5 caracteres");

    const nuevoUsuario = { username, email, password};

    localStorage.setItem('usuarioRegistrado', JSON.stringify(nuevoUsuario));

    alert("¡Registro exitoso!, ya puedes iniciar sesión");
    formRegister.reset();
    envoltura.classList.remove('active');
});

// EVENTO DE LOGIN
formLogin.addEventListener('submit',(e) => {
    e.preventDefault();

    const emailIngresado = inputEmailLog.value.trim();
    const passIngresado = inputPassLog.value;

    const datosGuardados = localStorage.getItem('usuarioRegistrado')
    
    if(!datosGuardados) {
        return alert("No hay ningun ususario registrado.");
    }

    const usuarioBD = JSON.parse(datosGuardados);

    if (emailIngresado === usuarioBD.email && passIngresado === usuarioBD.password){
        alert(`¡Bienvenido de nuevo, ${usuarioBD.username}!`);
    } else {
        alert("Correo o contraseña incorrectos.");
    }
});
