// =====================================================
// API.JS - Carrega os Pokémon da PokéAPI e mostra as cartas
// =====================================================

// Endereço da API e quantidade de cartas que aparecem na página.
const URL_API = "https://pokeapi.co/api/v2";
const QUANTIDADE_CARTAS = 6;

// Tradução dos tipos que chegam em inglês pela API.
const TIPOS_PT = {
    normal: "Normal",
    fire: "Fogo",
    water: "Água",
    grass: "Planta",
    ground: "Terra",
    electric: "Elétrico",
    ice: "Gelo",
    fighting: "Lutador",
    poison: "Venenoso",
    flying: "Voador",
    psychic: "Psíquico",
    bug: "Inseto",
    rock: "Pedra",
    ghost: "Fantasma",
    dragon: "Dragão",
    dark: "Sombrio",
    steel: "Aço",
    fairy: "Fada"
};

// Elementos que já existem no HTML.
const tipoDaPagina = document.body.dataset.tipo;
const areaCartas = document.getElementById("cartas");
const mensagem = document.getElementById("mensagem");
const modeloCarta = document.getElementById("modelo-carta");

// Busca os Pokémon do tipo escolhido na página.
async function buscarPokemons() {
    mostrarCarregando();

    try {
        const resposta = await fetch(URL_API + "/type/" + tipoDaPagina);

        if (!resposta.ok) {
            throw new Error("Não foi possível buscar esse tipo de Pokémon.");
        }

        const dados = await resposta.json();
        const listaPokemons = dados.pokemon.slice(0, QUANTIDADE_CARTAS);

        // Busca os detalhes de cada Pokémon.
        const respostas = await Promise.all(
            listaPokemons.map(function (item) {
                return fetch(item.pokemon.url);
            })
        );

        const pokemons = await Promise.all(
            respostas.map(function (respostaPokemon) {
                if (!respostaPokemon.ok) {
                    throw new Error("Não foi possível carregar um Pokémon.");
                }

                return respostaPokemon.json();
            })
        );

        esconderMensagem();

        pokemons.forEach(function (pokemon) {
            criarCarta(pokemon);
        });

    } catch (erro) {
        console.error(erro);
        mostrarErro();
    }
}

// Cria uma carta usando o modelo que está escrito no HTML.
function criarCarta(pokemon) {
    const novaCarta = modeloCarta.content.cloneNode(true);
    const carta = novaCarta.querySelector(".carta");

    const imagemPokemon = pokemon.sprites.other["official-artwork"].front_default
        || pokemon.sprites.front_default;

    const numero = String(pokemon.id).padStart(3, "0");
    const altura = (pokemon.height / 10).toFixed(1).replace(".", ",");
    const peso = (pokemon.weight / 10).toFixed(1).replace(".", ",");

    // Preenche o nome, os números e a imagem.
    carta.querySelector(".carta-nome").textContent = pokemon.name.toUpperCase();
    carta.querySelector(".carta-hp").querySelector(".valor-hp").textContent = pegarStatus(pokemon, "hp");
    carta.querySelector(".carta-imagem img").src = imagemPokemon;
    carta.querySelector(".carta-imagem img").alt = pokemon.name;
    carta.querySelector(".carta-faixa").textContent =
        "Nº " + numero + " · Altura: " + altura + " m · Peso: " + peso + " kg";
    carta.querySelector(".carta-rodape").textContent = "PokéCards TCG · #" + numero;

    // Mostra os tipos do Pokémon.
    const areaTipos = carta.querySelector(".carta-tipos");

    pokemon.types.forEach(function (item) {
        const nomeTipo = item.type.name;
        const etiqueta = document.createElement("span");

        etiqueta.classList.add("tipo", "tipo-" + nomeTipo);
        etiqueta.textContent = TIPOS_PT[nomeTipo] || nomeTipo;
        areaTipos.appendChild(etiqueta);
    });

    // Mostra ataque e defesa.
    carta.querySelector(".valor-ataque").textContent = pegarStatus(pokemon, "attack");
    carta.querySelector(".valor-defesa").textContent = pegarStatus(pokemon, "defense");

    areaCartas.appendChild(novaCarta);
}

// Encontra um status pelo nome e retorna seu valor.
function pegarStatus(pokemon, nomeStatus) {
    const statusEncontrado = pokemon.stats.find(function (item) {
        return item.stat.name === nomeStatus;
    });

    if (statusEncontrado) {
        return statusEncontrado.base_stat;
    }

    return "-";
}

// Mostra uma mensagem enquanto as cartas estão sendo carregadas.
function mostrarCarregando() {
    areaCartas.textContent = "";
    mensagem.className = "mensagem carregando";

    const pokebola = document.createElement("span");
    pokebola.className = "pokebola-girando";

    const texto = document.createElement("p");
    texto.textContent = "Carregando cartas...";

    mensagem.appendChild(pokebola);
    mensagem.appendChild(texto);
}

// Mostra um aviso se a busca falhar.
function mostrarErro() {
    mensagem.textContent = "";
    mensagem.className = "mensagem erro";

    const texto = document.createElement("p");
    texto.textContent = "Não foi possível carregar as cartas. Verifique sua internet e tente de novo.";

    const botao = document.createElement("button");
    botao.className = "botao-tentar";
    botao.textContent = "Tentar de novo";
    botao.addEventListener("click", buscarPokemons);

    mensagem.appendChild(texto);
    mensagem.appendChild(botao);
}

// Esconde a mensagem quando as cartas aparecem.
function esconderMensagem() {
    mensagem.className = "mensagem escondida";
    mensagem.textContent = "";
}

// Inicia a busca assim que o arquivo é carregado.
buscarPokemons();
