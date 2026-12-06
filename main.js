const form = document.querySelector('#cadastro');
const nomeField = form.querySelector('#nome');
const emailField = form.querySelector('#email');
const nomeErro = form.querySelector('#nome-erro');
const emailErro = form.querySelector('#email-erro');

let nomeVisitado = false;
let emailVisitado = false;

function mostrarErro(campo, elementoMensagem, textoErro) {
    elementoMensagem.textContent = textoErro;
    campo.setAttribute('aria-invalid', String(textoErro !== ''));
}

function validarNome() {
    const nome = nomeField.value.trim();
    const partesDoNome = nome.split(/\s+/);
    const valido = partesDoNome.length >= 2 && !/[0-9]/.test(nome);

    mostrarErro(
        nomeField,
        nomeErro,
        valido ? '' : 'Informe seu nome e sobrenome, sem números.'
    );
    return valido;
}

function validarEmail() {
    emailField.value = emailField.value.trim();
    let texto = '';

    if (emailField.value === '') {
        texto = 'Informe seu e-mail.';
    } else if (emailField.validity.typeMismatch) {
        texto = 'Digite um endereço de e-mail válido.';
    }

    mostrarErro(emailField, emailErro, texto);
    return texto === '';
}

nomeField.addEventListener('blur', () => {
    nomeVisitado = true;
    validarNome();
});

nomeField.addEventListener('input', () => {
    if (nomeVisitado) {
        validarNome();
    }
});

emailField.addEventListener('blur', () => {
    emailVisitado = true;
    validarEmail();
});

emailField.addEventListener('input', () => {
    if (emailVisitado) {
        validarEmail();
    }
});

form.addEventListener('submit', (event) => {
    event.preventDefault();
    nomeVisitado = true;
    emailVisitado = true;

    const nomeValido = validarNome();
    const emailValido = validarEmail();

    if (!nomeValido) {
        nomeField.focus();
        return;
    }

    if (!emailValido) {
        emailField.focus();
        return;
    }

    nomeField.value = nomeField.value.trim();
    form.submit();
});
