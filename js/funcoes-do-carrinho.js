/*

ARQUIVO: funcoes-do-carrinho.js

FINALIDADE: controlar itens, quantidades, valores e armazenamento do carrinho.

O localStorage mantém o carrinho salvo no navegador após atualizar a página.
*/

// 1. Recupera os produtos que estavam salvos no navegador.
// Se não houver produtos salvos, inicia um carrinho vazio.
let carrinhoDeCompras = JSON.parse(localStorage.getItem("missaoStoreCarrinho") || "[]");

// 2. Formata os valores para aparecerem no formato de moeda brasileira (R$).
function formatarPreco(valor) {
return Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// 3. Salva o carrinho no navegador e atualiza as informações exibidas na tela.
function salvarCarrinhoNoNavegador() {
localStorage.setItem("missaoStoreCarrinho", JSON.stringify(carrinhoDeCompras));
atualizarPainelCarrinho();
}

// 4. Adiciona um produto ao carrinho utilizando seu ID.
function adicionarProdutoAoCarrinho(idProduto) {

// Procura o produto na lista de produtos da loja.
const produto = produtosDaLoja.find(item => item.id === idProduto);

// Interrompe a função caso o produto não seja encontrado.
if (!produto) return;

// Verifica se o produto já está no carrinho.
const itemNoCarrinho = carrinhoDeCompras.find(item => item.id === idProduto);

if (itemNoCarrinho) {

// Verifica se a quantidade atingiu o limite do estoque.
if (itemNoCarrinho.quantidade >= produto.estoque) {
  alert("Limite de estoque demonstrativo atingido.");
  return;
}

// Aumenta a quantidade caso o produto já exista no carrinho.
itemNoCarrinho.quantidade += 1;

} else {

// Adiciona um novo produto ao carrinho com quantidade inicial de 1.
carrinhoDeCompras.push({
  id: produto.id,
  nome: produto.nome,
  preco: produto.preco,
  quantidade: 1
});

}

// Salva e atualiza o carrinho após a adição.
salvarCarrinhoNoNavegador();
}

// 5. Permite aumentar ou diminuir a quantidade de um produto.
function alterarQuantidadeProduto(idProduto, variacao) {

// Procura o produto dentro do carrinho.
const item = carrinhoDeCompras.find(produto => produto.id === idProduto);

// Procura as informações originais do produto, incluindo o estoque.
const produtoOriginal = produtosDaLoja.find(produto => produto.id === idProduto);

// Encerra a função caso o produto não exista no carrinho.
if (!item) return;

// Altera a quantidade conforme o botão pressionado.
item.quantidade += variacao;

// Remove o produto caso sua quantidade chegue a zero.
if (item.quantidade <= 0) {
carrinhoDeCompras = carrinhoDeCompras.filter(produto => produto.id !== idProduto);

// Impede que a quantidade ultrapasse o estoque disponível.
} else if (produtoOriginal && item.quantidade > produtoOriginal.estoque) {
item.quantidade = produtoOriginal.estoque;
alert("Limite de estoque demonstrativo atingido.");
}

// Salva as alterações e atualiza os valores do carrinho.
salvarCarrinhoNoNavegador();
}

// 6. Calcula o valor total de todos os produtos do carrinho.
function calcularTotalCarrinho() {

// Multiplica o preço pela quantidade de cada produto e soma os resultados.
return carrinhoDeCompras.reduce((total, item) => total + item.preco * item.quantidade, 0);
}

// 7. Atualiza as informações e os produtos exibidos no painel do carrinho.
function atualizarPainelCarrinho() {

// Calcula a quantidade total de produtos adicionados.
const quantidadeTotal = carrinhoDeCompras.reduce((total, item) => total + item.quantidade, 0);

// Exibe a quantidade de produtos no ícone do carrinho.
document.getElementById("quantidadeCarrinho").textContent = quantidadeTotal;

// Exibe o valor total da compra.
document.getElementById("valorTotalCarrinho").textContent = formatarPreco(calcularTotalCarrinho());

// Seleciona a área onde os produtos serão apresentados.
const areaItens = document.getElementById("listaItensCarrinho");

// Verifica se o carrinho está vazio.
if (carrinhoDeCompras.length === 0) {

// Mostra uma mensagem informando que não existem produtos.
areaItens.innerHTML = '<p class="text-secondary">Seu carrinho está vazio.</p>';
return;

}

// Percorre os produtos do carrinho e cria sua apresentação na tela.
areaItens.innerHTML = carrinhoDeCompras.map(item => `

<div class="d-flex justify-content-between align-items-center border-bottom py-3 gap-2">
  <div>

    <!-- Exibe o nome do produto -->
    <strong>${item.nome}</strong>

    <!-- Exibe o preço de uma unidade -->
    <div class="small text-secondary">${formatarPreco(item.preco)} cada</div>

    <!-- Grupo de botões para controlar a quantidade -->
    <div class="btn-group btn-group-sm mt-2">

      <!-- Botão para diminuir a quantidade -->
      <button class="btn btn-outline-secondary" onclick="alterarQuantidadeProduto(${item.id}, -1)" aria-label="Diminuir quantidade">−</button>

      <!-- Mostra a quantidade atual -->
      <button class="btn btn-light" disabled>${item.quantidade}</button>

      <!-- Botão para aumentar a quantidade -->
      <button class="btn btn-outline-secondary" onclick="alterarQuantidadeProduto(${item.id}, 1)" aria-label="Aumentar quantidade">+</button>

    </div>
  </div>

  <!-- Exibe o valor total daquele produto -->
  <strong>${formatarPreco(item.preco * item.quantidade)}</strong>
</div>

`).join("");
}