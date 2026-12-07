/*
ARQUIVO: funcoes-do-carrinho.js
FINALIDADE: controlar itens, quantidades, valores e armazenamento do carrinho.
O localStorage mantém o carrinho salvo no navegador após atualizar a página.
*/

let carrinhoDeCompras = JSON.parse(localStorage.getItem("missaoStoreCarrinho") || "[]");

function formatarPreco(valor) {
  return Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function salvarCarrinhoNoNavegador() {
  localStorage.setItem("missaoStoreCarrinho", JSON.stringify(carrinhoDeCompras));
  atualizarPainelCarrinho();
}

function adicionarProdutoAoCarrinho(idProduto) {
  const listaAtual = window.catalogoAtivo || produtosDaLoja;
  const produto = listaAtual.find(item => item.id === idProduto);

  if (!produto) return;

  const itemNoCarrinho = carrinhoDeCompras.find(item => item.id === idProduto);

  if (itemNoCarrinho) {
    if (itemNoCarrinho.quantidade >= produto.estoque) {
      alert("Limite de estoque demonstrativo atingido.");
      return;
    }
    itemNoCarrinho.quantidade += 1;
  } else {
    carrinhoDeCompras.push({
      id: produto.id,
      nome: produto.nome,
      preco: produto.preco,
      quantidade: 1
    });
  }

  salvarCarrinhoNoNavegador();
}

function alterarQuantidadeProduto(idProduto, variacao) {
  const listaAtual = window.catalogoAtivo || produtosDaLoja;
  const item = carrinhoDeCompras.find(produto => produto.id === idProduto);
  const produtoOriginal = listaAtual.find(produto => produto.id === idProduto);

  if (!item) return;

  item.quantidade += variacao;

  if (item.quantidade <= 0) {
    carrinhoDeCompras = carrinhoDeCompras.filter(produto => produto.id !== idProduto);
  } else if (produtoOriginal && item.quantidade > produtoOriginal.estoque) {
    item.quantidade = produtoOriginal.estoque;
    alert("Limite de estoque demonstrativo atingido.");
  }

  salvarCarrinhoNoNavegador();
}

function calcularTotalCarrinho() {
  return carrinhoDeCompras.reduce((total, item) => total + item.preco * item.quantidade, 0);
}

function atualizarPainelCarrinho() {
  const quantidadeTotal = carrinhoDeCompras.reduce((total, item) => total + item.quantidade, 0);
  document.getElementById("quantidadeCarrinho").textContent = quantidadeTotal;
  document.getElementById("valorTotalCarrinho").textContent = formatarPreco(calcularTotalCarrinho());

  const areaItens = document.getElementById("listaItensCarrinho");

  if (carrinhoDeCompras.length === 0) {
    areaItens.innerHTML = '<p class="text-secondary">Seu carrinho está vazio.</p>';
    return;
  }

  areaItens.innerHTML = carrinhoDeCompras.map(item => `
    <div class="d-flex justify-content-between align-items-center border-bottom py-3 gap-2">
      <div>
        <strong>${item.nome}</strong>
        <div class="small text-secondary">${formatarPreco(item.preco)} cada</div>
        <div class="btn-group btn-group-sm mt-2">
          <button class="btn btn-outline-secondary" onclick="alterarQuantidadeProduto(${item.id}, -1)" aria-label="Diminuir quantidade">−</button>
          <button class="btn btn-light" disabled>${item.quantidade}</button>
          <button class="btn btn-outline-secondary" onclick="alterarQuantidadeProduto(${item.id}, 1)" aria-label="Aumentar quantidade">+</button>
        </div>
      </div>
      <strong>${formatarPreco(item.preco * item.quantidade)}</strong>
    </div>
  `).join("");
}
