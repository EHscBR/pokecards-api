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

// Pega o tipo que está escrito no <body> do HTML (data-tipo="fire")
// Assim o mesmo JS funciona nas 4 páginas
const tipoDaPagina = document.body.dataset.tipo;

// Pega a caixa onde as cartas vão aparecer
const areaCartas = document.getElementById("cartas");

// Pega a caixa onde aparece "carregando" ou o erro
const mensagem = document.getElementById("mensagem");


// ---------- PARTE 2: BUSCAR OS POKÉMON ----------

// "async" avisa que essa função vai ter que esperar a internet
async function buscarPokemons() {

    // Mostra o "carregando" na tela
    mostrarCarregando();

    // try = tenta fazer. Se der erro, pula para o catch lá embaixo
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


// ---------- PARTE 3: CRIAR UMA CARTA ----------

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

    // Se existir uma imagem grande e bonita, troca por ela
    if (pokemon.sprites.other) {
        if (pokemon.sprites.other["official-artwork"]) {
            if (pokemon.sprites.other["official-artwork"].front_default) {
                imagem = pokemon.sprites.other["official-artwork"].front_default;
            }
        }
    }

    // --- Número do Pokémon com zeros na frente (4 vira 004) ---
    let numero = String(pokemon.id);   // transforma o número em texto
    if (pokemon.id < 10) {
        numero = "00" + pokemon.id;
    } else if (pokemon.id < 100) {
        numero = "0" + pokemon.id;
    }

    // --- Altura e peso ---
    // A API manda em medidas pequenas, por isso divide por 10
    // toFixed(1) deixa 1 casa depois da vírgula
    // replace troca o ponto pela vírgula (0.6 vira 0,6)
    const altura = (pokemon.height / 10).toFixed(1).replace(".", ",");
    const peso = (pokemon.weight / 10).toFixed(1).replace(".", ",");

    // --- CARTA (a tag de fora, que guarda tudo) ---
    const carta = criarTag("article", "carta", "");

    // --- TOPO: nome e HP ---
    const topo = criarTag("div", "carta-topo", "");
    const nome = criarTag("h3", "carta-nome", pokemon.name.toUpperCase());

    const hp = criarTag("p", "carta-hp", "");
    const textoHp = criarTag("span", "", "HP");
    const valorHp = criarTag("span", "valor-hp", pegarStatus(pokemon, "hp"));
    hp.appendChild(textoHp);
    hp.appendChild(document.createTextNode(" "));   // um espacinho entre HP e o número
    hp.appendChild(valorHp);

    topo.appendChild(nome);
    topo.appendChild(hp);

    // --- IMAGEM do Pokémon ---
    const caixaImagem = criarTag("div", "carta-imagem", "");
    const foto = document.createElement("img");
    if (imagem != null) {
        foto.src = imagem;            // endereço da foto
    }
    foto.alt = pokemon.name;          // texto alternativo (leitores de tela)
    foto.loading = "lazy";            // só carrega a foto quando ela chega perto da tela
    caixaImagem.appendChild(foto);

    // --- FAIXA com número, altura e peso ---
    const faixa = criarTag("p", "carta-faixa",
        "Nº " + numero + " · Altura: " + altura + " m · Peso: " + peso + " kg");

    // --- TIPOS (Fogo, Voador, etc.) ---
    const caixaTipos = criarTag("div", "carta-tipos", "");

    // Repete para cada tipo do Pokémon (ele pode ter 1 ou 2)
    for (let i = 0; i < pokemon.types.length; i++) {
        const nomeTipo = pokemon.types[i].type.name;   // ex: "fire"

        // Procura a tradução. Se não achar, usa o nome em inglês.
        let nomeBonito = nomeTipo;
        if (TIPOS_PT[nomeTipo]) {
            nomeBonito = TIPOS_PT[nomeTipo];
        }

        // A classe "tipo-fire" faz o CSS pintar a etiqueta da cor certa
        const etiqueta = criarTag("span", "tipo tipo-" + nomeTipo, nomeBonito);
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


// ---------- PARTE 4: PEGAR UM STATUS ----------

// Os status (hp, attack, defense...) vêm numa lista.
// Esta função olha item por item até achar o que a gente pediu.
function pegarStatus(pokemon, nomeStatus) {

    // Repete para cada item da lista
    for (let i = 0; i < pokemon.stats.length; i++) {

        // Se o nome do item for o que a gente quer...
        if (pokemon.stats[i].stat.name == nomeStatus) {
            // ...devolve o valor dele e termina
            return pokemon.stats[i].base_stat;
        }
    }

    // Se não achou nenhum, devolve um traço
    return "-";
}


// ---------- PARTE 5: MENSAGENS NA TELA ----------

// Mostra "Carregando cartas..." com a pokébola girando
function mostrarCarregando() {
    areaCartas.textContent = "";                  // limpa as cartas antigas
    mensagem.textContent = "";                    // limpa a mensagem antiga
    mensagem.className = "mensagem carregando";   // muda a classe (o CSS cuida do visual)

    const pokebola = criarTag("span", "pokebola-girando", "");
    const texto = criarTag("p", "", "Carregando cartas...");

    mensagem.appendChild(pokebola);
    mensagem.appendChild(texto);
}

// Mostra o aviso de erro com um botão
function mostrarErro() {
    areaCartas.textContent = "";
    mensagem.textContent = "";
    mensagem.className = "mensagem erro";

    const texto = criarTag("p", "", "Não foi possível carregar as cartas. Verifique sua internet e tente de novo.");
    const botao = criarTag("button", "botao-tentar", "Tentar de novo");

    // Quando clicar no botão, busca tudo de novo
    botao.addEventListener("click", buscarPokemons);

    mensagem.appendChild(texto);
    mensagem.appendChild(botao);
}

// Some com a mensagem (usado quando as cartas chegam)
function esconderMensagem() {
    mensagem.className = "mensagem escondida";
    mensagem.textContent = "";
}


// ---------- PARTE 6: COMEÇAR ----------

// Esta linha dá a partida: assim que a página abre, busca os Pokémon
buscarPokemons();