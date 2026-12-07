/*
 * ARQUIVO: funcionamento-da-loja.js
 * FINALIDADE: iniciar a vitrine, busca, filtros e finalização demonstrativa.
 * Mantém 100% da raiz original e conecta automaticamente à API REST quando ativa!
 */

const API_BASE_URL = "http://localhost:3000/api";
window.catalogoAtivo = [...produtosDaLoja];
window.apiConectada = false;

/* =====================================================
   0. INTEGRAÇÃO COM A API (COM FALLBACK SEGURO)
===================================================== */

async function carregarProdutosDaApi() {
  const aviso = document.getElementById("avisoLoja");
  try {
    const resposta = await fetch(`${API_BASE_URL}/produtos`);
    if (!resposta.ok) throw new Error("API indisponível");
    const dados = await resposta.json();
    window.catalogoAtivo = dados;
    window.apiConectada = true;
    if (aviso) {
      aviso.className = "alert alert-success py-2 small";
      aviso.textContent = "🟢 Conectado à API Vice Store (dados carregados do servidor).";
    }
  } catch (erro) {
    // Fallback automático: mantém o site funcionando normalmente usando dados-dos-produtos.js
    window.catalogoAtivo = [...produtosDaLoja];
    window.apiConectada = false;
    if (aviso) {
      aviso.className = "alert alert-secondary py-2 small";
      aviso.textContent = "🟡 Modo Offline: exibindo catálogo local (inicie a pasta /api para usar o servidor).";
    }
  }
}

/* =====================================================
   1. EXIBIÇÃO DOS PRODUTOS NA TELA
===================================================== */

function exibirProdutosNaTela() {
  const textoBusca = document
    .getElementById("campoBuscaProduto")
    .value.toLowerCase().trim();

  const categoriaSelecionada = document
    .getElementById("filtroCategoriaProduto")
    .value;

  const produtosFiltrados = window.catalogoAtivo.filter(produto => {
    const correspondeBusca =
      produto.nome.toLowerCase().includes(textoBusca) ||
      produto.descricao.toLowerCase().includes(textoBusca);

    const correspondeCategoria =
      !categoriaSelecionada ||
      produto.categoria === categoriaSelecionada;

    return correspondeBusca && correspondeCategoria;
  });

  const vitrine = document.getElementById("listaProdutos");

  if (produtosFiltrados.length === 0) {
    vitrine.innerHTML = `
      <div class="col-12 text-center py-5">
        Nenhum produto encontrado.
      </div>
    `;
    return;
  }

  vitrine.innerHTML = produtosFiltrados.map(produto => `
    <div class="col-sm-6 col-lg-4">
      <article class="card cartao-produto">

        <img
          src="${produto.imagem}"
          class="card-img-top imagem-produto"
          alt="${produto.nome}"
          onerror="this.src='https://placehold.co/600x400?text=Produto'"
        >

        <div class="card-body p-4">

          <span class="texto-destaque">
            ${produto.categoria}
          </span>

          <h5 class="fw-bold mt-1">
            ${produto.nome}
          </h5>

          <p class="text-secondary small">
            ${produto.descricao}
          </p>

          <div class="d-flex justify-content-between align-items-center mb-3">

            <span class="preco-produto">
              ${formatarPreco(produto.preco)}
            </span>

            <small class="text-secondary">
              ${produto.estoque} disponíveis
            </small>

          </div>

          <button
            class="btn btn-dark"
            onclick="adicionarProdutoAoCarrinho(${produto.id})"
            ${produto.estoque < 1 ? "disabled" : ""}
          >
            Adicionar ao carrinho
          </button>

        </div>
      </article>
    </div>
  `).join("");
}


/* =====================================================
   2. FILTRO DE CATEGORIAS
===================================================== */

function preencherFiltroDeCategorias() {
  const seletor = document.getElementById("filtroCategoriaProduto");

  const categorias = [
    ...new Set(
      window.catalogoAtivo.map(produto => produto.categoria)
    )
  ].sort();

  seletor.innerHTML =
    '<option value="">Todas as categorias</option>' +
    categorias.map(categoria => `
      <option value="${categoria}">
        ${categoria}
      </option>
    `).join("");
}


/* =====================================================
   3. ABERTURA DA FINALIZAÇÃO DO PEDIDO
===================================================== */

function abrirFinalizacaoDoPedido() {
  if (carrinhoDeCompras.length === 0) {
    alert("Adicione pelo menos um produto ao carrinho.");
    return;
  }

  bootstrap.Offcanvas
    .getOrCreateInstance(
      document.getElementById("painelCarrinho")
    )
    .hide();

  bootstrap.Modal
    .getOrCreateInstance(
      document.getElementById("janelaCheckout")
    )
    .show();
}


/* =====================================================
   4. GERAÇÃO DO RESUMO DO PEDIDO (ENVIA PARA API SE ATIVA)
===================================================== */

async function gerarResumoDoPedido(evento) {
  evento.preventDefault();

  if (carrinhoDeCompras.length === 0) {
    document.getElementById("mensagemErroCheckout").textContent =
      "Seu carrinho está vazio.";
    return;
  }

  const nome = document.getElementById("nomeCliente").value.trim();
  const email = document.getElementById("emailCliente").value.trim();
  const endereco = document.getElementById("enderecoCliente").value.trim();

  if (!nome || !email.includes("@") || !endereco) {
    document.getElementById("mensagemErroCheckout").textContent =
      "Confira os dados preenchidos.";
    return;
  }

  let numeroPedido = Date.now().toString().slice(-6);
  let statusApiTexto = "Pedido criado apenas nesta demonstração (modo local).";

  // Tenta registrar o pedido na API REST
  if (window.apiConectada) {
    try {
      const resposta = await fetch(`${API_BASE_URL}/pedidos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cliente: { nome, email, endereco },
          itens: carrinhoDeCompras,
          total: calcularTotalCarrinho()
        })
      });

      if (resposta.ok) {
        const pedidoCriado = await resposta.json();
        numeroPedido = pedidoCriado.numeroPedido || numeroPedido;
        statusApiTexto = "Pedido registrado com sucesso na API Vice Store (salvo em api/banco-dados.json)!";
        // Atualiza estoque localmente refletindo a resposta da API
        await carregarProdutosDaApi();
        exibirProdutosNaTela();
      }
    } catch (e) {
      // Se falhar no meio do caminho, mantém o fluxo original sem quebrar!
    }
  }

  const itensResumo = carrinhoDeCompras.map(item => `
    <li>
      ${item.nome} — ${item.quantidade} un. —
      ${formatarPreco(item.preco * item.quantidade)}
    </li>
  `).join("");

  document.getElementById("resumoPedidoGerado").innerHTML = `
    <p>
      <strong>Pedido nº:</strong>
      ${numeroPedido}
    </p>

    <p>
      <strong>Cliente:</strong> ${nome}
    </p>

    <p>
      <strong>E-mail:</strong> ${email}
    </p>

    <p>
      <strong>Endereço:</strong> ${endereco}
    </p>

    <hr>

    <strong>Itens selecionados:</strong>

    <ul class="mt-2">
      ${itensResumo}
    </ul>

    <hr>

    <h5>
      Total: ${formatarPreco(calcularTotalCarrinho())}
    </h5>

    <div class="alert alert-info mb-0">
      ${statusApiTexto}
    </div>
  `;

  carrinhoDeCompras = [];
  salvarCarrinhoNoNavegador();
  document.getElementById("formularioCheckout").reset();
  document.getElementById("mensagemErroCheckout").textContent = "";

  bootstrap.Modal
    .getOrCreateInstance(
      document.getElementById("janelaCheckout")
    )
    .hide();

  bootstrap.Modal
    .getOrCreateInstance(
      document.getElementById("janelaConfirmacao")
    )
    .show();
}


/* =====================================================
   5. INICIALIZAÇÃO DA LOJA VIRTUAL
===================================================== */

async function iniciarLojaVirtual() {
  await carregarProdutosDaApi();

  preencherFiltroDeCategorias();
  exibirProdutosNaTela();
  atualizarPainelCarrinho();

  document
    .getElementById("campoBuscaProduto")
    .addEventListener("input", exibirProdutosNaTela);

  document
    .getElementById("filtroCategoriaProduto")
    .addEventListener("change", exibirProdutosNaTela);

  document
    .getElementById("botaoIrParaCheckout")
    .addEventListener("click", abrirFinalizacaoDoPedido);

  document
    .getElementById("formularioCheckout")
    .addEventListener("submit", gerarResumoDoPedido);
}

document.addEventListener(
  "DOMContentLoaded",
  iniciarLojaVirtual
);
