// SISTEMA DE LOGIN E CADASTRO (INTEGRADO À API COM FALLBACK LOCAL)

const API_USUARIOS_URL = "http://localhost:3000/api";

const formularioCadastro = document.getElementById("formularioCadastro");
const formularioLogin = document.getElementById("formularioLogin");
const botaoConta = document.getElementById("botaoConta");

let usuarios = JSON.parse(localStorage.getItem("viceStoreUsuarios") || "[]");
let usuarioLogado = JSON.parse(sessionStorage.getItem("viceStoreUsuario") || "null");

function atualizarBotaoConta() {
  if (!botaoConta) return;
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

if (formularioCadastro) {
  formularioCadastro.addEventListener("submit", async function(evento) {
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

    // Tenta cadastrar na API primeiro
    if (window.apiConectada) {
      try {
        const res = await fetch(`${API_USUARIOS_URL}/usuarios/cadastro`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nome, email, senha })
        });
        const data = await res.json();
        if (!res.ok) {
          erro.textContent = data.erro || "Erro ao cadastrar na API.";
          return;
        }
        usuarioLogado = data.usuario;
        sessionStorage.setItem("viceStoreUsuario", JSON.stringify(usuarioLogado));
        formularioCadastro.reset();
        bootstrap.Modal.getOrCreateInstance(document.getElementById("modalCadastro")).hide();
        atualizarBotaoConta();
        alert("Conta criada na API Vice Store! Bem-vindo, " + usuarioLogado.nome + ".");
        return;
      } catch (e) {
        // Continua para o modo local caso a API falhe
      }
    }

    // Modo original (localStorage)
    const usuarioExistente = usuarios.find(usuario => usuario.email === email);
    if (usuarioExistente) {
      erro.textContent = "Este e-mail já possui uma conta.";
      return;
    }

    const novoUsuario = { nome, email, senha };
    usuarios.push(novoUsuario);
    localStorage.setItem("viceStoreUsuarios", JSON.stringify(usuarios));

    usuarioLogado = { nome, email };
    sessionStorage.setItem("viceStoreUsuario", JSON.stringify(usuarioLogado));

    formularioCadastro.reset();
    bootstrap.Modal.getOrCreateInstance(document.getElementById("modalCadastro")).hide();
    atualizarBotaoConta();
    alert("Conta criada com sucesso! Bem-vindo à Vice Store.");
  });
}

if (formularioLogin) {
  formularioLogin.addEventListener("submit", async function(evento) {
    evento.preventDefault();

    const email = document.getElementById("emailLogin").value.trim().toLowerCase();
    const senha = document.getElementById("senhaLogin").value;
    const erro = document.getElementById("erroLogin");

    erro.textContent = "";

    // Tenta autenticar via API
    if (window.apiConectada) {
      try {
        const res = await fetch(`${API_USUARIOS_URL}/usuarios/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, senha })
        });
        const data = await res.json();
        if (!res.ok) {
          erro.textContent = data.erro || "E-mail ou senha incorretos.";
          return;
        }
        usuarioLogado = data.usuario;
        sessionStorage.setItem("viceStoreUsuario", JSON.stringify(usuarioLogado));
        formularioLogin.reset();
        bootstrap.Modal.getOrCreateInstance(document.getElementById("modalLogin")).hide();
        atualizarBotaoConta();
        alert("Login realizado na API Vice Store! Bem-vindo, " + usuarioLogado.nome + ".");
        return;
      } catch (e) {
        // Continua para modo local
      }
    }

    // Modo original (localStorage)
    const usuario = usuarios.find(u => u.email === email && u.senha === senha);
    if (!usuario) {
      erro.textContent = "E-mail ou senha incorretos.";
      return;
    }

    usuarioLogado = { nome: usuario.nome, email: usuario.email };
    sessionStorage.setItem("viceStoreUsuario", JSON.stringify(usuarioLogado));

    formularioLogin.reset();
    bootstrap.Modal.getOrCreateInstance(document.getElementById("modalLogin")).hide();
    atualizarBotaoConta();
    alert("Login realizado com sucesso! Bem-vindo, " + usuario.nome + ".");
  });
}

if (botaoConta) {
  botaoConta.addEventListener("click", function() {
    if (usuarioLogado) {
      sessionStorage.removeItem("viceStoreUsuario");
      usuarioLogado = null;
      atualizarBotaoConta();
      alert("Você saiu da sua conta.");
    }
  });
}

atualizarBotaoConta();
