// SISTEMA DEMONSTRATIVO DE LOGIN

const formularioCadastro = document.getElementById("formularioCadastro");
const formularioLogin = document.getElementById("formularioLogin");

const botaoConta = document.getElementById("botaoConta");

// Recupera as contas cadastradas no navegador
let usuarios = JSON.parse(localStorage.getItem("viceStoreUsuarios") || "[]");

// Recupera a sessão atual
let usuarioLogado = JSON.parse(
  sessionStorage.getItem("viceStoreUsuario") || "null"
);


// ATUALIZA O BOTÃO DA CONTA
function atualizarBotaoConta() {

  if (usuarioLogado) {
    botaoConta.textContent = "Sair - " + usuarioLogado.nome;
    botaoConta.removeAttribute("data-bs-toggle");
    botaoConta.removeAttribute("data-bs-target");
  } else {
    botaoConta.textContent = "Entrar / Criar conta";
    botaoConta.setAttribute("data-bs-toggle", "modal");
    botaoConta.setAttribute("data-bs-target", "#modalLogin");
  }

}


// CADASTRO DE USUÁRIO
formularioCadastro.addEventListener("submit", function(evento) {

  evento.preventDefault();

  const nome = document.getElementById("nomeCadastro").value.trim();
  const email = document.getElementById("emailCadastro").value.trim().toLowerCase();
  const senha = document.getElementById("senhaCadastro").value;
  const confirmarSenha = document.getElementById("confirmarSenha").value;

  const erro = document.getElementById("erroCadastro");

  erro.textContent = "";

  if (senha !== confirmarSenha) {
    erro.textContent = "As senhas não coincidem.";
    return;
  }

  const usuarioExistente = usuarios.find(
    usuario => usuario.email === email
  );

  if (usuarioExistente) {
    erro.textContent = "Este e-mail já possui uma conta.";
    return;
  }

  const novoUsuario = {
    nome: nome,
    email: email,
    senha: senha
  };

  usuarios.push(novoUsuario);

  localStorage.setItem("viceStoreUsuarios", JSON.stringify(usuarios));

  usuarioLogado = {
    nome: nome,
    email: email
  };

  sessionStorage.setItem(
    "viceStoreUsuario",
    JSON.stringify(usuarioLogado)
  );

  formularioCadastro.reset();

  bootstrap.Modal.getOrCreateInstance(
    document.getElementById("modalCadastro")
  ).hide();

  atualizarBotaoConta();

  alert("Conta criada com sucesso! Bem-vindo à Vice Store.");

});


// LOGIN DE USUÁRIO
formularioLogin.addEventListener("submit", function(evento) {

  evento.preventDefault();

  const email = document.getElementById("emailLogin").value.trim().toLowerCase();
  const senha = document.getElementById("senhaLogin").value;

  const erro = document.getElementById("erroLogin");

  erro.textContent = "";

  const usuario = usuarios.find(
    usuario => usuario.email === email && usuario.senha === senha
  );

  if (!usuario) {
    erro.textContent = "E-mail ou senha incorretos.";
    return;
  }

  usuarioLogado = {
    nome: usuario.nome,
    email: usuario.email
  };

  sessionStorage.setItem(
    "viceStoreUsuario",
    JSON.stringify(usuarioLogado)
  );

  formularioLogin.reset();

  bootstrap.Modal.getOrCreateInstance(
    document.getElementById("modalLogin")
  ).hide();

  atualizarBotaoConta();

  alert("Login realizado com sucesso! Bem-vindo, " + usuario.nome + ".");

});


// SAIR DA CONTA
botaoConta.addEventListener("click", function() {

  if (usuarioLogado) {

    sessionStorage.removeItem("viceStoreUsuario");

    usuarioLogado = null;

    atualizarBotaoConta();

    alert("Você saiu da sua conta.");

  }

});


// INICIALIZA O BOTÃO
atualizarBotaoConta();