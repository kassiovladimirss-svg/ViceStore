# ✦ VICE STORE (Versão com API REST)

### Equipamentos • Conforto • Estilo

A **Vice Store** mantém todas as suas raízes originais (HTML5, CSS3, Bootstrap 5.3.3 e JavaScript puro) e agora conta com uma **API REST** própria em Node.js (`api/servidor.js`).

O sistema possui **compatibilidade total (Fallback Automático)**:
- **Com a API ligada:** os produtos, estoque, cadastros, logins e pedidos são salvos e consultados diretamente no servidor (`api/banco-dados.json`).
- **Com a API desligada:** o site continua funcionando perfeitamente como antes, usando `js/dados-dos-produtos.js` e o `localStorage` do navegador.

## 📁 Estrutura da pasta

```text
VICE-STORE-COM-API/
│
├── index.html
│
├── css/
│   └── estilos-da-loja.css
│
├── js/
│   ├── dados-dos-produtos.js
│   ├── funcoes-do-carrinho.js
│   ├── funcionamento-da-loja.js
│   └── login.js
│
├── api/
│   ├── servidor.js
│   ├── banco-dados.json
│   └── package.json
│
└── README.md
```

## 💻 Como executar com a API

1. Abra o terminal na pasta `api/`.
2. Execute o comando (não precisa instalar nada, usa apenas Node.js nativo):
   ```bash
   node servidor.js
   ```
3. Abra o arquivo `index.html` no navegador (ou via Live Server no VS Code).
4. Um aviso verde aparecerá no catálogo confirmando que a loja está conectada à API.

## 🔌 Endpoints da API

- `GET http://localhost:3000/api/produtos` — Lista os produtos
- `GET http://localhost:3000/api/produtos/:id` — Detalhes de um produto
- `POST http://localhost:3000/api/usuarios/cadastro` — Cadastra um cliente
- `POST http://localhost:3000/api/usuarios/login` — Autentica um cliente
- `GET http://localhost:3000/api/pedidos` — Lista pedidos registrados
- `POST http://localhost:3000/api/pedidos` — Registra um pedido e abate o estoque
