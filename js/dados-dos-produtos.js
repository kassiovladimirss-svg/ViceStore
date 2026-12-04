/*
 * ARQUIVO: dados-dos-produtos.js
 * FINALIDADE: armazenar os produtos de demonstração da Vice Store.
 * Os dados ficam neste arquivo JavaScript, pois o projeto é somente front-end.
 */


// 1. Lista principal de produtos da loja.
// Cada produto possui ID, nome, descrição, categoria, preço, imagem e estoque.
const produtosDaLoja = [

  // PRODUTO 1 - BOTA TÁTICA
  {
    id: 1, // Identificação do produto.
    nome: "Bota tática", // Nome exibido na loja.
    descricao: "Bota confortavel para uma caminhada ou fuga por Vice City.", // Descrição do produto.
    categoria: "Calçados", // Categoria utilizada nos filtros.
    preco: 289.90, // Valor do produto em reais.
    imagem: "https://cdn.shoppub.io/cdn-cgi/image/w=1000,h=1000,q=80,f=auto/kallucci/media/uploads/produtos/foto/pvoijrxx/ba78f0bbb38f0foto-16.jpg", // Imagem exibida no catálogo.
    estoque: 18 // Quantidade disponível para demonstração.
  },

  // PRODUTO 2 - BOLSA
  {
    id: 2,
    nome: "Bolsa",
    descricao: "Bolsa compacta com compartimentos organizadores. Excelente para guardar espólios.",
    categoria: "Mochilas",
    preco: 219.90,
    imagem: "https://images.tcdn.com.br/img/img_prod/1063196/bolsa_mala_para_viagens_305_2_09d549289a12998a4c4a068cede91343.jpg",
    estoque: 25
  },

  // PRODUTO 3 - BONÉ
  {
    id: 3,
    nome: "Boné",
    descricao: "Boné ajustável com tecido resistente.",
    categoria: "Vestuário",
    preco: 69.90,
    imagem: "https://img.lojasrenner.com.br/item/541769306/large/1.jpg",
    estoque: 25
  },

  // PRODUTO 4 - GLOCK-18
  {
    id: 4,
    nome: "Glock-18",
    descricao: "Portatil e leve, composta por polímero.",
    categoria: "Armamento",
    preco: 1989.90,
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbYBusvTJOtYNiEzZh4_WVXOkS1v5YoGWWmRgf87z1PSxtfoGbuXaD7Ao&s=10",
    estoque: 30
  },

  // PRODUTO 5 - BANDANA
  {
    id: 5,
    nome: "Bandana",
    descricao: "Bandana excelente para estilo e intimidação.",
    categoria: "Acessórios",
    preco: 29.90,
    imagem: "https://acdn-us.mitiendanube.com/stores/001/085/215/products/20200212_0922371-bc2a9e78a829d17c8715815284046670-480-0.webp",
    estoque: 50
  },

  // PRODUTO 6 - COLETE
  {
    id: 6,
    nome: "Colete",
    descricao: "Colete confortável de estilo utilitário.",
    categoria: "Vestuário",
    preco: 590.90,
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbI9mvTjmav7N-UGAaSEmYL63dtb12uDEdGbkhxT4iJw&s=10",
    estoque: 20
  }

];