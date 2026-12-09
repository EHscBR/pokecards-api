# PokéCards TCG — guia do projeto

Projeto desenvolvido pela equipe INOVA DEV. O site apresenta Pokémon separados por categoria e consulta os dados na [PokéAPI](https://pokeapi.co/).

## 1. Como abrir o projeto

1. Extraia a pasta `pokecards-portal` do arquivo compactado.
2. Abra a pasta no Visual Studio Code.
3. Abra o arquivo `index.html` no navegador (de preferência usando a extensão Live Server).
4. Para testar as cartas, entre em uma das categorias: Fogo, Água, Planta ou Terra. É necessário estar conectado à internet para consultar a PokéAPI.

## 2. Organização das pastas

```text
pokecards-portal/
│
├── index.html          Página inicial
├── equipe.html         Página com os integrantes
├── README.md           Este guia
│
├── pages/              Páginas das categorias
│   ├── fogo.html
│   ├── agua.html
│   ├── planta.html
│   └── terra.html
│
├── css/                Arquivos de aparência
│   ├── global.css      Estilos compartilhados e página inicial
│   ├── cards.css       Estilos das cartas e páginas de categoria
│   ├── equipe.css      Estilos da página da equipe
│   └── responsivo.css  Ajustes para celular e tablet
│
├── js/                 Arquivos de interação
│   ├── menu.js         Abre e fecha o menu no celular
│   └── api.js          Busca os Pokémon e preenche as cartas
│
└── img/                Imagens usadas no site
```

## 3. Como o HTML, CSS e JavaScript trabalham juntos

- **HTML:** organiza o conteúdo da página. É onde ficam títulos, menus, imagens, seções e o modelo de cada carta.
- **CSS:** controla a aparência. Define cores, tamanhos, espaços, alinhamento, animações e adaptação para telas menores.
- **JavaScript:** adiciona ações. Neste projeto, ele abre o menu e busca os dados dos Pokémon na API.

O JavaScript não precisa escrever blocos de HTML. Nas páginas de categoria, a estrutura da carta fica no elemento `<template id="modelo-carta">`. O arquivo `api.js` copia esse modelo e preenche os campos com os dados recebidos. Assim, fica mais fácil localizar e editar a estrutura visual no HTML.

## 4. Onde fazer cada alteração

| O que deseja mudar | Arquivo |
|---|---|
| Texto, título ou seção da página inicial | `index.html` |
| Informações e estrutura da equipe | `equipe.html` |
| Estrutura da página de uma categoria | Arquivo correspondente em `pages/` |
| Estrutura de uma carta | `<template id="modelo-carta">` dentro das páginas em `pages/` |
| Cores, fontes e aparência geral | `css/global.css` |
| Aparência das cartas e dos banners de categoria | `css/cards.css` |
| Aparência dos integrantes | `css/equipe.css` |
| Ajustes para celular e tablet | `css/responsivo.css` |
| Abrir ou fechar o menu | `js/menu.js` |
| Quantidade de cartas e dados exibidos | `js/api.js` |

## 5. Como funciona a página de categoria

Cada página informa o tipo de Pokémon usando um atributo no `<body>`:

- Fogo: `data-tipo="fire"`
- Água: `data-tipo="water"`
- Planta: `data-tipo="grass"`
- Terra: `data-tipo="ground"`

O `api.js` lê esse valor, consulta a PokéAPI e carrega os seis primeiros resultados. Para alterar a quantidade, mude `QUANTIDADE_CARTAS` no começo do arquivo `js/api.js`.

A altura e o peso são divididos por 10 para serem apresentados em metros e quilogramas. Os nomes aparecem em letras maiúsculas. Se a consulta falhar, a página mostra uma mensagem e um botão para tentar novamente.

## 6. Entendendo o CSS

Os arquivos CSS estão separados por responsabilidade:

- `global.css`: estilos usados em várias páginas, como cabeçalho, menu, início e rodapé.
- `cards.css`: cores de cada categoria, banners, grade de cartas, conteúdo das cartas e mensagens de carregamento ou erro.
- `equipe.css`: cartões e informações dos integrantes.
- `responsivo.css`: regras dentro de `@media`, que mudam o layout conforme a largura da tela.

Algumas propriedades comuns:

| Propriedade | Para que serve |
|---|---|
| `color` | Cor do texto |
| `background` / `background-color` | Fundo do elemento |
| `font-size` | Tamanho do texto |
| `margin` | Espaço do lado de fora |
| `padding` | Espaço por dentro |
| `display: flex` | Organiza elementos em linha ou coluna |
| `display: grid` | Organiza elementos em linhas e colunas |
| `gap` | Espaço entre itens de Flexbox ou Grid |
| `border-radius` | Arredonda os cantos |
| `@media` | Aplica estilos conforme o tamanho da tela |

## 7. JavaScript em palavras simples

- `const`: cria uma variável cujo valor não será substituído.
- `function`: reúne instruções que podem ser executadas quando necessário.
- `async` e `await`: ajudam a esperar uma resposta da internet sem travar o restante da página.
- `fetch()`: faz uma solicitação para a API.
- `document.getElementById()`: encontra um elemento pelo seu `id`.
- `document.createElement()`: cria um elemento HTML pelo JavaScript.
- `textContent`: altera o texto de um elemento.
- `classList.add()`: adiciona uma classe CSS.
- `addEventListener()`: executa uma função quando acontece uma ação, como um clique.
- `try` e `catch`: permitem tratar erros, por exemplo quando a internet falha.

## 8. Requisitos do projeto

- Consulta de Pokémon por categoria usando a PokéAPI.
- Navegação entre página inicial, categorias e equipe.
- Cartas com nome, número, imagem, tipos, altura, peso, HP, ataque e defesa.
- Mensagem durante o carregamento e aviso quando ocorre um erro.
- Layout adaptado para computador, tablet e celular.

## 9. Integrantes

Eloyse Bezerra da Silva, Julia Fransiozi de Oliveira, Eduardo Henrique Santos de Carvalho, Matheus Eduardo Santos e Isabelle Moura Zampieri.
