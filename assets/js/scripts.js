// Mapeando os campos de Input
const nome = document.querySelector("#name");
const email = document.querySelector("#email");
const subject = document.querySelector("#subject");
const message = document.querySelector("#message");

// Mapeando os 'spans' de erro
const errNome = document.querySelector("#errNome");
const errEmail = document.querySelector("#errEmail");
const errSubject = document.querySelector("#errSubject");
const errMessage = document.querySelector("#errMessage");

// Mapeando o contador da mensagem (precisamos dele separadamente)
const contador = document.querySelector("#errMessage");

/*
  Vamos criar "bandeiras" (variáveis booleanas) para saber se cada campo
  é válido ou não. O formulário só pode ser enviado se todas as bandeiras
  estiverem "true" (verdadeiras).
*/
let nomeValido = false;
let emailValido = false;
let assuntoValido = false;
let mensagemValida = false;

// --- FUNÇÃO DE VALIDAÇÃO DO NOME ---
// Ela será chamada a cada tecla digitada, graças ao 'onkeyup' no HTML
function validaNome() {
  let txtNome = "";

  // Verifica se o valor do campo 'nome' tem menos de 3 caracteres
  if (nome.value.length < 3) {
    // Se for muito curto, injetamos este HTML no span de erro
    // Exatamente como você fez no seu estudo com o 'titulo2.innerHTML'
    txtNome = "Nome deve ter no mínimo 3 caracteres";
    errNome.innerHTML = txtNome;
    errNome.style.color = "#D0021B"; // Deixa o erro vermelho
    nomeValido = false;
  } else {
    // Se estiver tudo certo, limpamos a mensagem de erro
    errNome.innerHTML = "";
    nomeValido = true;
  }
}

// --- FUNÇÃO DE VALIDAÇÃO DO EMAIL ---
function validaEmail() {
  let txtEmail = "";

  // O 'indexOf' procura por um caractere. Se não acha, retorna -1.
  // Aqui, verificamos se o email NÃO TEM um '@' OU NÃO TEM um '.'
  if (email.value.indexOf("@") == -1 || email.value.indexOf(".") == -1) {
    txtEmail = "Email inválido. (Deve conter @ e .)";
    errEmail.innerHTML = txtEmail;
    errEmail.style.color = "#D0021B";
    emailValido = false;
  } else {
    errEmail.innerHTML = "";
    emailValido = true;
  }
}

// --- FUNÇÃO DE VALIDAÇÃO DO ASSUNTO ---
function validaAssunto() {
  let txtAssunto = "";

  if (subject.value.length < 5) {
    txtAssunto = "Assunto deve ter no mínimo 5 caracteres";
    errSubject.innerHTML = txtAssunto;
    errSubject.style.color = "#D0021B";
    assuntoValido = false;
  } else {
    errSubject.innerHTML = "";
    assuntoValido = true;
  }
}

// --- FUNÇÃO DE VALIDAÇÃO DA MENSAGEM (Contador) ---
function validaMensagem() {
  // Pega o número atual de caracteres digitados
  let numCaracteres = message.value.length;

  // Atualiza o contador na tela
  contador.innerHTML = numCaracteres;

  // Verifica o limite de 140 caracteres
  if (numCaracteres > 140) {
    // Se passar, muda a cor do span PAI (que tem o texto todo)
    contador.parentElement.style.color = "#D0021B"; // Vermelho
    mensagemValida = false;
  } else {
    // Se estiver dentro do limite, volta para a cor original
    contador.parentElement.style.color = "var(--green)"; // A cor que estava no seu HTML
    mensagemValida = true;
  }
}

// --- FUNÇÃO FINAL: ENVIAR FORMULÁRIO ---
// Ela é chamada pelo 'onsubmit' do formulário
function enviarForm(event) {
  // event.preventDefault() é MUITO IMPORTANTE!
  // Ele impede o formulário de recarregar a página, que é o comportamento padrão.
  event.preventDefault();

  // Verifica se TODAS as nossas bandeiras são verdadeiras
  if (nomeValido && emailValido && assuntoValido && mensagemValida) {
    alert("Formulário enviado com sucesso!");

    // Aqui, você poderia realmente enviar os dados para um back-end.
    // Por enquanto, vamos só limpar os campos:
    nome.value = "";
    email.value = "";
    subject.value = "";
    message.value = "";
  } else {
    alert("Por favor, preencha todos os campos corretamente antes de enviar.");
  }
}
