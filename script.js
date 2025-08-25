const regexNombre = /^[A-Za-zÁÉÍÓÚÜáéíóúüÑñ]{3,20}/;
const regexEdad = /^(1[89]|[2-9][0-9]|1[01][0-9]|120)/;
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+/;


const form = document.getElementById("miFormulario");
const nombre = document.getElementById("nombre");
const edad = document.getElementById("edad");
const email = document.getElementById("email");
const btn = document.getElementById("btnEnviar");

const errNombre = document.getElementById("errorNombre");
const errEdad = document.getElementById("errorEdad");
const errEmail = document.getElementById("errorEmail");


const mostrarError = (input, errEl) => {
    input.setAttribute("aria-invalid", "true");
    errEl.classList.add("error--show");
};

const ocultarError = (input, errEl) => {
    input.setAttribute("aria-invalid", "false");
    errEl.classList.remove("error--show");
};

const validarNombre = () => {
    const valor = nombre.value.trim();
    const ok = regexNombre.test(valor);
    ok ? ocultarError(nombre, errNombre) : mostrarError(nombre, errNombre);
    return ok;
};

const validarEdad = () => {
    const valor = String(edad.value).trim();
    const ok = regexEdad.test(valor);
    ok ? ocultarError(edad, errEdad) : mostrarError(edad, errEdad);
    return ok;
};

const validarEmail = () => {
    const valor = email.value.trim();
    const ok = regexEmail.test(valor);
    ok ? ocultarError(email, errEmail) : mostrarError(email, errEmail);
    return ok;
};

const validarFormulario = () => {
    const v1 = validarNombre();
    const v2 = validarEdad();
    const v3 = validarEmail();
    const valido = v1 && v2 && v3;
    btn.disabled = !valido;
    return valido;
};


[nombre, edad, email].forEach((el) => {

    el.addEventListener("input", validarFormulario);
    el.addEventListener("blur", validarFormulario);
});


form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validarFormulario()) return;

    const datos = {
        nombre: nombre.value.trim(),
        edad: Number(edad.value),
        email: email.value.trim(),
    };

    console.log(datos);
});
