// Endereço do site da API (de onde vêm os dados)
const URL_API = "https://pokeapi.co/api/v2";

// Quantas cartas vão aparecer
const QUANTIDADE_CARTAS = 6;

// Lista para traduzir os tipos (a API manda em inglês)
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

// Assim o mesmo JS funciona nas 4 páginas / ele identifica o tipo de Pokémon que a página quer mostrar
const tipoDaPagina = document.body.dataset.tipo;

// Pega a caixa onde as cartas vão aparecer
const areaCartas = document.getElementById("cartas");

// Pega a caixa onde aparece "carregando" ou o erro
const mensagem = document.getElementById("mensagem");

// "async" avisa que essa função vai ter que esperar a internet
async function buscarPokemons() {

    // Mostra o "carregando" na tela
    mostrarCarregando();

    // try = tenta fazer. Se der erro, pula para o catch lá embaixo + buscar pokemon
    try { 

        // fetch = vai na internet buscar. "await" = espera chegar.
        const resposta = await fetch(URL_API + "/type/" + tipoDaPagina);

        // Se a internet respondeu com erro, a gente avisa o catch
        if (resposta.ok == false) {
            throw new Error("Não foi possível buscar esse tipo de Pokémon.");
        }

        // Transforma a resposta em dados que o JavaScript consegue ler
        const dados = await resposta.json();

        // Pega a lista de Pokémon desse tipo
        const listaPokemons = dados.pokemon;

        // Define quantos vamos mostrar (6, ou menos se a lista for menor)
        let total = QUANTIDADE_CARTAS;
        if (listaPokemons.length < total) {
            total = listaPokemons.length;
        }

        // Caixa vazia para guardar os Pokémon que chegarem
        const pokemons = [];

        // Repete uma vez para cada Pokémon (i vai de 0 até total - 1)
        for (let i = 0; i < total; i++) {

            // Pega o link do Pokémon número i
            const link = listaPokemons[i].pokemon.url;

            // Vai buscar os detalhes dele
            const respostaPokemon = await fetch(link);

            // Se deu erro, avisa o catch
            if (respostaPokemon.ok == false) {
                throw new Error("Não foi possível carregar qualquer Pokémon.");
            }

            // Lê os dados e guarda na caixa
            const pokemon = await respostaPokemon.json();
            pokemons.push(pokemon);
        }

        // Chegou tudo: some com o "carregando"
        esconderMensagem();

        // Para cada Pokémon da caixa, cria uma carta
        for (let i = 0; i < pokemons.length; i++) {
            criarCarta(pokemons[i]);
        }

    } catch (erro) {
        // Se algo deu errado lá em cima, cai aqui
        console.error(erro);   // escreve o erro no console (F12)
        mostrarErro();         // mostra o aviso para a pessoa
    }
}



// Função de ajuda: cria uma tag nova.
// Você diz qual tag (tag), qual classe (classe) e qual texto (texto).
// Ela devolve a tag pronta para a gente usar.
function criarTag(tag, classe, texto) {
    const novaTag = document.createElement(tag);   // cria a tag (ex: <p>)

    if (classe != "") {
        novaTag.className = classe;                // coloca a classe, se tiver
    }

    if (texto != "") {
        novaTag.textContent = texto;               // coloca o texto, se tiver
    }

    return novaTag;                                // entrega a tag pronta
}

function criarCarta(pokemon) {

    // --- Descobre qual imagem usar ---
    // Começa com a imagem pequena
    let imagem = pokemon.sprites.front_default;

    // melhora o tamanho da imagem para o card
    if (pokemon.sprites.other) {
    imagem = pokemon.sprites.other["official-artwork"].front_default;
}
// sprites =  pasta do PokeAPI  **caminho para encontrar imagem bonita

    // // --- Número do Pokémon com zeros na frente (4 vira 004) ---
    // let numero = String(pokemon.id);   // transforma o número em texto
    // if (pokemon.id < 10) {
    //     numero = "00" + pokemon.id;
    // } else if (pokemon.id < 100) {
    //     numero = "0" + pokemon.id;
    // }

    // --- Número do Pokémon ---
    let numero = pokemon.id;

    // --- Altura e peso ---
    // A API manda em medidas pequenas, por isso divide por 10
    // toFixed(1) deixa 1 casa depois da vírgula
    // replace troca o ponto pela vírgula (0.6 vira 0,6)
    // --- ALTURA E PESO ---
const altura = pokemon.height / 10;
const peso = pokemon.weight / 10;

// --- CARTA ---
const carta = criarTag("article", "carta", "");

// --- TOPO ---
const topo = criarTag("div", "carta-topo", "");
const nome = criarTag("h3", "carta-nome", pokemon.name.toUpperCase());

const hp = criarTag("p", "carta-hp", "HP " + pegarStatus(pokemon, "hp"));

topo.appendChild(nome);
topo.appendChild(hp);

    // --- IMAGEM do Pokémon ---
    // --- IMAGEM DO POKÉMON ---
const caixaImagem = criarTag("div", "carta-imagem", "");
const foto = criarTag("img", "", "");

foto.src = imagem;
foto.alt = pokemon.name;

caixaImagem.appendChild(foto);

    // --- FAIXA com número, altura e peso ---
    const faixa = criarTag("p", "carta-faixa",
        "Nº " + numero + "  Altura: " + altura + " m  Peso: " + peso + " kg");

    // --- TIPOS (Fogo, Voador, etc.) ---
    const caixaTipos = criarTag("div", "carta-tipos", "");

    // --- TIPOS DO POKÉMON ---
for (let i = 0; i < pokemon.types.length; i++) {

    const nomeTipo = pokemon.types[i].type.name;
    let traducao = nomeTipo;

    if (TIPOS_PT[nomeTipo]) {
        traducao = TIPOS_PT[nomeTipo];
    }

    const etiqueta = criarTag("span", "tipo tipo-" + nomeTipo, traducao);
    caixaTipos.appendChild(etiqueta);
}

    // --- STATUS: ataque e defesa ---
    const lista = criarTag("ul", "carta-status", "");

    // Linha do ataque
    const linhaAtaque = criarTag("li", "", "");
    const nomeAtaque = criarTag("span", "status-nome", "");
    const iconeAtaque = criarTag("i", "bi bi-lightning-charge-fill", "");   // ícone do raio
    nomeAtaque.appendChild(iconeAtaque);
    nomeAtaque.appendChild(document.createTextNode(" Ataque"));
    const valorAtaque = criarTag("span", "status-valor valor-ataque", pegarStatus(pokemon, "attack"));
    linhaAtaque.appendChild(nomeAtaque);
    linhaAtaque.appendChild(valorAtaque);

    // Linha da defesa
    const linhaDefesa = criarTag("li", "", "");
    const nomeDefesa = criarTag("span", "status-nome", "");
    const iconeDefesa = criarTag("i", "bi bi-shield-fill", "");             // ícone do escudo
    nomeDefesa.appendChild(iconeDefesa);
    nomeDefesa.appendChild(document.createTextNode(" Defesa"));
    const valorDefesa = criarTag("span", "status-valor valor-defesa", pegarStatus(pokemon, "defense"));
    linhaDefesa.appendChild(nomeDefesa);
    linhaDefesa.appendChild(valorDefesa);

    lista.appendChild(linhaAtaque);
    lista.appendChild(linhaDefesa);

    // --- RODAPÉ da carta ---
    const rodape = criarTag("p", "carta-rodape", "PokéCards TCG · #" + numero);

    // --- Coloca cada pedaço dentro da carta, na ordem que aparece ---
    carta.appendChild(topo);
    carta.appendChild(caixaImagem);
    carta.appendChild(faixa);
    carta.appendChild(caixaTipos);
    carta.appendChild(lista);
    carta.appendChild(rodape);

    // --- Por fim, coloca a carta pronta na página ---
    areaCartas.appendChild(carta);
}


// Os status (hp, attack, defense...) vêm numa lista.
// Esta função olha item por item até achar o que a gente pediu.
// --- PEGAR STATUS DO POKÉMON ---
function pegarStatus(pokemon, nomeStatus) {

    for (let i = 0; i < pokemon.stats.length; i++) {

        if (pokemon.stats[i].stat.name == nomeStatus) {
            return pokemon.stats[i].base_stat;
        }
    }

    return "-";
}


// --- MOSTRAR CARREGAMENTO ---
function mostrarCarregando() {

    areaCartas.textContent = "";
    mensagem.textContent = "";
    mensagem.className = "mensagem carregando";

    const pokebola = criarTag("span", "pokebola-girando", "");
    const texto = criarTag("p", "", "Carregando cartas...");

    mensagem.appendChild(pokebola);
    mensagem.appendChild(texto);
}


// --- MOSTRAR ERRO ---
function mostrarErro() {

    areaCartas.textContent = "";
    mensagem.textContent = "";
    mensagem.className = "mensagem erro";

    const texto = criarTag("p", "", "Não foi possível carregar as cartas.");
    const botao = criarTag("button", "botao-tentar", "Tentar de novo");

    botao.addEventListener("click", buscarPokemons);

    mensagem.appendChild(texto);
    mensagem.appendChild(botao);
}


// --- ESCONDER MENSAGEM ---
function esconderMensagem() {
    mensagem.textContent = "";
    mensagem.className = "mensagem escondida";
}


// --- INICIAR SITE ---
buscarPokemons();