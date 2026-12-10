## 1. Documentação completa de Requisitos no README.md (RFs, RNFs e Regras de Negócio).

**Requisito funcional** 

RF01 — Consulta de Pokémon por categoria: O sistema deverá consultar a PokéAPI para obter os Pokémon de cada tipo elemental e apresentar dinamicamente pelo menos seis cartas em cada página temática.
RF02 — Navegação entre páginas: O sistema deverá disponibilizar um menu de navegação que permita ao usuário acessar a página inicial, as quatro páginas elementais (Fogo, Água, Terra e Planta) e a página da equipe.
RF03 — Exibição das cartas: O sistema deverá apresentar cartas colecionáveis contendo o nome do Pokémon, número de identificação, imagem oficial, tipos, altura e peso.
RF04 — Exibição de atributos: O sistema deverá apresentar informações adicionais dos Pokémon, incluindo seus pontos de vida (HP), nas respectivas cartas.
RF05 — Apresentação da equipe: O sistema deverá possuir uma página específica para apresentar os integrantes do projeto, contendo foto, nome completo, função, atribuições e link do GitHub individual.
RF06 — Apresentação do projeto: O sistema deverá possuir uma página inicial com informações sobre o PokéCards TCG, sua finalidade, tecnologias utilizadas e acesso às categorias elementais.
RF07 — Feedback de carregamento: O sistema deverá apresentar uma mensagem visual de carregamento enquanto os dados dos Pokémon estiverem sendo solicitados à PokéAPI, informando ao usuário que as cartas estão sendo carregadas.
RF08 — Tratamento de erros: O sistema deverá apresentar uma mensagem informativa caso ocorra alguma falha na conexão com a PokéAPI ou no carregamento dos dados, evitando que a página fique sem resposta ou apresente informações incorretas.

**Requisitos Não Funcionais (RNF)**

RNF01 — Responsividade: O site deverá possuir layout responsivo, apresentando três colunas em computadores, duas em tablets e uma em smartphones, utilizando CSS Grid ou Flexbox.
RNF02 — Tecnologias: O sistema deverá ser desenvolvido utilizando HTML5, CSS3 e JavaScript ES6, com consumo de dados por meio de uma API REST.
RNF03 — Organização do código: Os arquivos deverão ser organizados em pastas específicas para páginas, estilos, scripts e imagens, facilitando a manutenção e atualização do projeto.
RNF04 — Usabilidade: O site deverá apresentar uma interface intuitiva, com textos legíveis, elementos visuais organizados e navegação simples para os usuários.
RNF05 — Compatibilidade: O site deverá funcionar corretamente nos principais navegadores modernos, como Google Chrome, Microsoft Edge e Mozilla Firefox.
RNF06 — Estrutura semântica: O sistema deverá utilizar elementos semânticos do HTML5 para estruturar o conteúdo das páginas, garantindo melhor organização, compreensão e manutenção do código.

**Regras de Negócio (RN)**

RN01 — Conversão de altura e peso: Como a PokéAPI fornece a altura em decímetros e o peso em hectogramas, o sistema deverá converter ambos os valores dividindo-os por 10, apresentando as medidas em metros e quilogramas.
RN02 — Padronização dos nomes: Os nomes dos Pokémon deverão ser apresentados em letras maiúsculas nas cartas colecionáveis.
RN03 — Classificação por tipo: Cada página elemental deverá apresentar somente Pokémon pertencentes ao respectivo tipo, conforme as informações fornecidas pela PokéAPI.
RN04 — Quantidade de cartas: Cada página temática deverá apresentar pelo menos seis cartas de Pokémon, obtidas dinamicamente por meio da API, considerando os seis primeiros resultados retornados pela consulta.
RN05 — Integridade dos dados: As informações apresentadas nas cartas deverão corresponder aos dados retornados pela PokéAPI, sem alterações indevidas nos nomes, números de identificação, tipos ou atributos dos Pokémon. 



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
