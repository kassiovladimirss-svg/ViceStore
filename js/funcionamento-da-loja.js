/*
 * ARQUIVO: funcionamento-da-loja.js
 * FINALIDADE: iniciar a vitrine, busca, filtros e finalização demonstrativa.
 * Este projeto não utiliza servidor, Java, banco de dados ou API.
 */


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

  const produtosFiltrados = produtosDaLoja.filter(produto => {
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
      produtosDaLoja.map(produto => produto.categoria)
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
   4. GERAÇÃO DO RESUMO DO PEDIDO
===================================================== */

function gerarResumoDoPedido(evento) {
  evento.preventDefault();

  if (carrinhoDeCompras.length === 0) {
    document.getElementById("mensagemErroCheckout").textContent =
      "Seu carrinho está vazio.";

    return;
  }

  const nome = document.getElementById("nomeCliente").value.trim();
  const email = document.getElementById("emailCliente").value.trim();
  const endereco = document.getElementById("enderecoCliente").value.trim();

  // Verificação dos dados preenchidos
  if (!nome || !email.includes("@") || !endereco) {
    document.getElementById("mensagemErroCheckout").textContent =
      "Confira os dados preenchidos.";

    return;
  }

  // Geração do número do pedido
  const numeroPedido = Date.now().toString().slice(-6);

  // Organização dos produtos selecionados
  const itensResumo = carrinhoDeCompras.map(item => `
    <li>
      ${item.nome} — ${item.quantidade} un. —
      ${formatarPreco(item.preco * item.quantidade)}
    </li>
  `).join("");

  // Exibição do resumo
  document.getElementById("resumoPedidoGerado").innerHTML = `
    <p>
      <strong>Pedido demonstrativo nº:</strong>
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
      Pedido criado apenas nesta demonstração.
      Nenhum dado foi enviado a um servidor e nenhum pagamento foi realizado.
    </div>
  `;

  // Limpeza do carrinho e dos campos
  carrinhoDeCompras = [];

  salvarCarrinhoNoNavegador();

  document.getElementById("formularioCheckout").reset();

  document.getElementById("mensagemErroCheckout").textContent = "";

  // Fechamento do checkout
  bootstrap.Modal
    .getOrCreateInstance(
      document.getElementById("janelaCheckout")
    )
    .hide();

  // Abertura da confirmação
  bootstrap.Modal
    .getOrCreateInstance(
      document.getElementById("janelaConfirmacao")
    )
    .show();
}


/* =====================================================
   5. INICIALIZAÇÃO DA LOJA VIRTUAL
===================================================== */

function iniciarLojaVirtual() {

  // Carregamento inicial
  preencherFiltroDeCategorias();

  exibirProdutosNaTela();

  atualizarPainelCarrinho();

  // Campo de pesquisa
  document
    .getElementById("campoBuscaProduto")
    .addEventListener("input", exibirProdutosNaTela);

  // Filtro de categorias
  document
    .getElementById("filtroCategoriaProduto")
    .addEventListener("change", exibirProdutosNaTela);

  // Botão de finalização
  document
    .getElementById("botaoIrParaCheckout")
    .addEventListener("click", abrirFinalizacaoDoPedido);

  // Formulário de checkout
  document
    .getElementById("formularioCheckout")
    .addEventListener("submit", gerarResumoDoPedido);
}


/* =====================================================
   6. EVENTO DE CARREGAMENTO DA PÁGINA
===================================================== */

document.addEventListener(
  "DOMContentLoaded",
  iniciarLojaVirtual
);