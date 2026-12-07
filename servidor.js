/*
 * ARQUIVO: api/servidor.js
 * FINALIDADE: API REST da Vice Store feita com Node.js nativo (sem precisar instalar pacotes!).
 * Endpoints disponíveis:
 *   GET  /api/produtos          -> Lista todos os produtos (aceita ?busca= e ?categoria=)
 *   GET  /api/produtos/:id      -> Busca um produto específico
 *   POST /api/usuarios/cadastro -> Cria nova conta
 *   POST /api/usuarios/login    -> Faz login
 *   GET  /api/pedidos           -> Lista pedidos realizados
 *   POST /api/pedidos           -> Registra um pedido e atualiza o estoque
 */

const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");

const PORTA = 3000;
const CAMINHO_BANCO = path.join(__dirname, "banco-dados.json");

function lerBanco() {
  const conteudo = fs.readFileSync(CAMINHO_BANCO, "utf-8");
  return JSON.parse(conteudo);
}

function salvarBanco(dados) {
  fs.writeFileSync(CAMINHO_BANCO, JSON.stringify(dados, null, 2), "utf-8");
}

function enviarJson(res, status, dados) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  });
  res.end(JSON.stringify(dados));
}

function lerCorpoRequisicao(req) {
  return new Promise((resolve, reject) => {
    let corpo = "";
    req.on("data", chunk => (corpo += chunk));
    req.on("end", () => {
      try {
        resolve(corpo ? JSON.parse(corpo) : {});
      } catch (e) {
        reject(e);
      }
    });
  });
}

const servidor = http.createServer(async (req, res) => {
  // Libera CORS para o navegador
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    });
    return res.end();
  }

  const parsedUrl = url.parse(req.url, true);
  const rota = parsedUrl.pathname;

  try {
    // ROTA RAIZ DA API
    if (rota === "/api" && req.method === "GET") {
      return enviarJson(res, 200, {
        status: "online",
        loja: "Vice Store API",
        endpoints: [
          "GET /api/produtos",
          "GET /api/produtos/:id",
          "POST /api/usuarios/cadastro",
          "POST /api/usuarios/login",
          "GET /api/pedidos",
          "POST /api/pedidos"
        ]
      });
    }

    // LISTAR PRODUTOS
    if (rota === "/api/produtos" && req.method === "GET") {
      const banco = lerBanco();
      let lista = banco.produtos;

      if (parsedUrl.query.categoria) {
        lista = lista.filter(p => p.categoria === parsedUrl.query.categoria);
      }
      if (parsedUrl.query.busca) {
        const termo = parsedUrl.query.busca.toLowerCase();
        lista = lista.filter(
          p => p.nome.toLowerCase().includes(termo) || p.descricao.toLowerCase().includes(termo)
        );
      }
      return enviarJson(res, 200, lista);
    }

    // BUSCAR PRODUTO POR ID
    if (rota.startsWith("/api/produtos/") && req.method === "GET") {
      const id = Number(rota.split("/").pop());
      const banco = lerBanco();
      const produto = banco.produtos.find(p => p.id === id);
      if (!produto) return enviarJson(res, 404, { erro: "Produto não encontrado." });
      return enviarJson(res, 200, produto);
    }

    // CADASTRO DE USUÁRIO
    if (rota === "/api/usuarios/cadastro" && req.method === "POST") {
      const { nome, email, senha } = await lerCorpoRequisicao(req);
      if (!nome || !email || !senha) {
        return enviarJson(res, 400, { erro: "Preencha nome, e-mail e senha." });
      }
      const banco = lerBanco();
      if (banco.usuarios.some(u => u.email === email.toLowerCase())) {
        return enviarJson(res, 409, { erro: "Este e-mail já possui uma conta." });
      }
      const novoUsuario = {
        id: Date.now(),
        nome,
        email: email.toLowerCase(),
        senha
      };
      banco.usuarios.push(novoUsuario);
      salvarBanco(banco);
      return enviarJson(res, 201, {
        mensagem: "Usuário cadastrado com sucesso.",
        usuario: { id: novoUsuario.id, nome: novoUsuario.nome, email: novoUsuario.email }
      });
    }

    // LOGIN DE USUÁRIO
    if (rota === "/api/usuarios/login" && req.method === "POST") {
      const { email, senha } = await lerCorpoRequisicao(req);
      const banco = lerBanco();
      const usuario = banco.usuarios.find(
        u => u.email === (email || "").toLowerCase() && u.senha === senha
      );
      if (!usuario) {
        return enviarJson(res, 401, { erro: "E-mail ou senha incorretos." });
      }
      return enviarJson(res, 200, {
        mensagem: "Login realizado com sucesso.",
        usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email }
      });
    }

    // LISTAR PEDIDOS
    if (rota === "/api/pedidos" && req.method === "GET") {
      const banco = lerBanco();
      return enviarJson(res, 200, banco.pedidos);
    }

    // CRIAR PEDIDO E ATUALIZAR ESTOQUE
    if (rota === "/api/pedidos" && req.method === "POST") {
      const { cliente, itens, total } = await lerCorpoRequisicao(req);
      if (!cliente || !Array.isArray(itens) || itens.length === 0) {
        return enviarJson(res, 400, { erro: "Dados do pedido inválidos." });
      }

      const banco = lerBanco();
      // Atualiza estoque dos itens comprados
      itens.forEach(item => {
        const prod = banco.produtos.find(p => p.id === item.id);
        if (prod) {
          prod.estoque = Math.max(0, prod.estoque - item.quantidade);
        }
      });

      const novoPedido = {
        numeroPedido: Date.now().toString().slice(-6),
        data: new Date().toISOString(),
        cliente,
        itens,
        total
      };

      banco.pedidos.push(novoPedido);
      salvarBanco(banco);
      return enviarJson(res, 201, novoPedido);
    }

    enviarJson(res, 404, { erro: "Rota não encontrada na API." });
  } catch (erro) {
    enviarJson(res, 500, { erro: "Erro interno no servidor.", detalhe: erro.message });
  }
});

servidor.listen(PORTA, () => {
  console.log(`=============================================`);
  console.log(`✦ API VICE STORE RODANDO EM:`);
  console.log(`  http://localhost:${PORTA}/api`);
  console.log(`=============================================`);
});
