/*
 * ARQUIVO: dados-dos-produtos.js
 * FINALIDADE: armazenar os produtos de demonstração da Vice Store.
 * Os dados ficam neste arquivo JavaScript, pois o projeto é somente front-end.
 */

// =====================================================
// 1. LISTA PRINCIPAL DE PRODUTOS
// =====================================================

const produtosDaLoja = [

  // =====================================================
  // CALÇADOS
  // =====================================================

  {
    id: 1,
    nome: "Bota tática",
    descricao: "Bota confortável para caminhadas e aventuras por Vice City.",
    categoria: "Calçados",
    preco: 289.90,
    imagem: "https://cdn.shoppub.io/cdn-cgi/image/w=1000,h=1000,q=80,f=auto/kallucci/media/uploads/produtos/foto/pvoijrxx/ba78f0bbb38f0foto-16.jpg",
    estoque: 18
  },

  // =====================================================
  // MOCHILAS E BOLSAS
  // =====================================================

  {
    id: 2,
    nome: "Bolsa",
    descricao: "Bolsa compacta com compartimentos organizadores.",
    categoria: "Mochilas",
    preco: 219.90,
    imagem: "https://images.tcdn.com.br/img/img_prod/1063196/bolsa_mala_para_viagens_305_2_09d549289a12998a4c4a068cede91343.jpg",
    estoque: 25
  },

  {
    id: 7,
    nome: "Mochila militar",
    descricao: "Mochila de estilo militar com amplo espaço interno.",
    categoria: "Mochilas",
    preco: 349.90,
    imagem: "https://images.tcdn.com.br/img/img_prod/473368/mochila_tatica_militar_duster_50l_invictus_1011_1_cb1a215cab89ad672d2f1e97a9ab8109.jpg",
    estoque: 15
  },

  {
    id: 8,
    nome: "Mochila compacta",
    descricao: "Mochila versátil para atividades ao ar livre.",
    categoria: "Mochilas",
    preco: 179.90,
    imagem: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=800",
    estoque: 22
  },

  // =====================================================
  // VESTUÁRIO
  // =====================================================

  {
    id: 3,
    nome: "Boné",
    descricao: "Boné ajustável com tecido resistente.",
    categoria: "Vestuário",
    preco: 69.90,
    imagem: "https://img.lojasrenner.com.br/item/541769306/large/1.jpg",
    estoque: 25
  },

  {
    id: 6,
    nome: "Colete",
    descricao: "Colete confortável de estilo utilitário.",
    categoria: "Vestuário",
    preco: 590.90,
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbI9mvTjmav7N-UGAaSEmYL63dtb12uDEdGbkhxT4iJw&s=10",
    estoque: 20
  },

  {
    id: 9,
    nome: "Camisa tática",
    descricao: "Camisa de estilo militar com tecido confortável.",
    categoria: "Vestuário",
    preco: 159.90,
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQK9Zn0aYm80uMrIv3V11cGo5VSVB9zIg0xLwo_dNykhA&s=10",
    estoque: 30
  },

  {
    id: 10,
    nome: "Calça cargo",
    descricao: "Calça casual com bolsos laterais e estilo utilitário.",
    categoria: "Vestuário",
    preco: 189.90,
    imagem: "https://cdn.awsli.com.br/600x1000/423/423232/produto/334826260/cal-a-8-bolsos-capa-mercado-livre-seguran-a-vigilante-patrimonial-cargo-masculin-flm3lok7zi.jpg",
    estoque: 18
  },

  {
    id: 11,
    nome: "Jaqueta militar",
    descricao: "Jaqueta casual inspirada no estilo militar.",
    categoria: "Vestuário",
    preco: 279.90,
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOAqAnSCiU61N-3KG9ZG2rQH2_GJ4zto2BjGqw8pnpaJ3H95sjAMEYSEtz&s=10",
    estoque: 12
  },

  // =====================================================
  // ARMAMENTO - ITEM FICTÍCIO DE CATÁLOGO
  // =====================================================

  {
    id: 4,
    nome: "Glock-18",
    descricao: "Item fictício de catálogo para ambientação da Vice City.",
    categoria: "Armamento",
    preco: 1989.90,
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbYBusvTJOtYNiEzZh4_WVXOkS1v5YoGWWmRgf87z1PSxtfoGbuXaD7Ao&s=10",
    estoque: 30
  },

  // =====================================================
  // ACESSÓRIOS
  // =====================================================

  {
    id: 5,
    nome: "Bandana",
    descricao: "Bandana estilosa para complementar seu visual.",
    categoria: "Acessórios",
    preco: 29.90,
    imagem: "https://acdn-us.mitiendanube.com/stores/001/085/215/products/20200212_0922371-bc2a9e78a829d17c8715815284046670-480-0.webp",
    estoque: 50
  },

  {
    id: 12,
    nome: "Luvas táticas",
    descricao: "Luvas de proteção para atividades esportivas e ao ar livre.",
    categoria: "Acessórios",
    preco: 89.90,
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqPiuLWerMJeqFgjtiszWczPFW7nmF4L7l1lAZfpM-Lysml7XyWJ02-sPG&s=10",
    estoque: 35
  },

  {
    id: 13,
    nome: "Óculos táticos",
    descricao: "Óculos de proteção para atividades esportivas.",
    categoria: "Proteção",
    preco: 79.90,
    imagem: "http://images.tcdn.com.br/img/img_prod/849850/oculos_tatico_invictus_focus_preto_solar_633_variacao_1441_1_8423abb5e9db44bf7def8a8db26bf3a4.jpg",
    estoque: 28
  },

  {
    id: 14,
    nome: "Relógio esportivo",
    descricao: "Relógio resistente com visual esportivo.",
    categoria: "Acessórios",
    preco: 149.90,
    imagem: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
    estoque: 16
  },

  // =====================================================
  // EQUIPAMENTOS DE PROTEÇÃO
  // =====================================================

  {
    id: 15,
    nome: "Capacete de proteção",
    descricao: "Capacete para atividades esportivas e recreativas.",
    categoria: "Proteção",
    preco: 229.90,
    imagem: "https://cdn.awsli.com.br/600x700/1207/1207314/produto/182447401/ea05d48ff4.jpg",
    estoque: 14
  },

  {
    id: 16,
    nome: "Joelheiras",
    descricao: "Joelheiras acolchoadas para atividades esportivas.",
    categoria: "Proteção",
    preco: 99.90,
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa8b-TuZKI-UQyOW-Fqh2lsshXgC4nVlZpTOo1YqLufesaSM6CoEr7GSM&s=10",
    estoque: 20
  },

  {
    id: 17,
    nome: "Cotoveleiras",
    descricao: "Acessório de proteção para atividades recreativas.",
    categoria: "Proteção",
    preco: 89.90,
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLDew61S8ftkTzdPVn1Lj6Jg1-b5cjAeG1gvAWRbWZSw&s=10",
    estoque: 18
  },

  // =====================================================
  // EQUIPAMENTOS ESPORTIVOS E DE AIRSOFT
  // =====================================================

  {
    id: 18,
    nome: "Máscara de proteção",
    descricao: "Máscara de proteção facial para atividades esportivas.",
    categoria: "Proteção",
    preco: 119.90,
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcWllNLs-bRHwICiDCr4vdAXLWBqPG0IkJiejqp1Fezg&s=10",
    estoque: 20
  },

  {
    id: 19,
    nome: "Lanterna portátil",
    descricao: "Lanterna compacta para trilhas e atividades noturnas.",
    categoria: "Equipamentos",
    preco: 59.90,
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-BLiHiCfSuive9z6fBf3iwpUwYqLXAbJJSFooekdRyQ&s",
    estoque: 32
  },

  {
    id: 20,
    nome: "Garrafa térmica",
    descricao: "Garrafa reutilizável para manter sua bebida durante atividades externas.",
    categoria: "Equipamentos",
    preco: 69.90,
    imagem: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800",
    estoque: 40
  },

  {
    id: 21,
    nome: "Kit de primeiros socorros",
    descricao: "Estojo básico para organização de materiais de primeiros socorros.",
    categoria: "Equipamentos",
    preco: 89.90,
    imagem: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=800",
    estoque: 15
  },

  {
    id: 22,
    nome: "Cinto utilitário",
    descricao: "Cinto ajustável para uso cotidiano e atividades externas.",
    categoria: "Acessórios",
    preco: 79.90,
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgNvgxhAfmkePj33AS4o3Qp2hRUtwc5m_KNSsD5HCXAg&s",
    estoque: 25
  }

];