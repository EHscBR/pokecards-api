// Dicionário: o site fala inglês, então a gente traduz os tipos para português
const TIPOS_PT = {
    normal: "Normal", fire: "Fogo", water: "Água", grass: "Planta",
    ground: "Terra", electric: "Elétrico", ice: "Gelo", fighting: "Lutador",
    poison: "Venenoso", flying: "Voador", psychic: "Psíquico", bug: "Inseto",
    rock: "Pedra", ghost: "Fantasma", dragon: "Dragão", dark: "Sombrio",
    steel: "Aço", fairy: "Fada"
};

// Lê a etiqueta escondida da página para saber o tipo (fogo, água...)
const tipoDaPagina = document.body.dataset.tipo;

// As caixas da tela: uma para as cartas e outra para as mensagens
const areaCartas = document.getElementById("cartas");
const mensagem = document.getElementById("mensagem");


// Função principal: vai buscar os Pokémon e montar as cartas
// "async" quer dizer que ela vai precisar esperar a internet
async function buscarPokemons() {

    // Limpa a tela e mostra a pokébola girando
    areaCartas.innerHTML = "";
    mensagem.className = "mensagem carregando";
    mensagem.innerHTML = '<span class="pokebola-girando"></span><p>Carregando cartas...</p>';

    // "try" = tenta fazer. Se der errado, pula para o "catch"
    try {
        // Pede ao site a lista de Pokémon do tipo da página
        // "await" = espera a resposta chegar
        const resposta = await fetch("https://pokeapi.co/api/v2/type/" + tipoDaPagina);
        const dados = await resposta.json();

        // Repete 6 vezes: busca um Pokémon e cria a carta dele
        for (let i = 0; i < 6 && i < dados.pokemon.length; i++) {
            const respostaPokemon = await fetch(dados.pokemon[i].pokemon.url);
            const pokemon = await respostaPokemon.json();
            criarCarta(pokemon);
        }

        // Deu tudo certo: esconde a mensagem
        mensagem.className = "mensagem escondida";
        mensagem.innerHTML = "";

    } catch (erro) {
        // Deu errado: mostra o aviso e um botão para tentar de novo
        areaCartas.innerHTML = "";
        mensagem.className = "mensagem erro";
        mensagem.innerHTML = '<p>Não foi possível carregar as cartas.</p><button class="botao-tentar">Tentar de novo</button>';

        // Quando clicar no botão, começa tudo de novo
        mensagem.querySelector("button").onclick = buscarPokemons;
    }
}


// Monta a carta de um Pokémon e coloca na tela
function criarCarta(pokemon) {

    // Faz uma etiqueta para cada tipo do Pokémon (Fogo, Voador...)
    let tipos = "";
    for (let i = 0; i < pokemon.types.length; i++) {
        const tipo = pokemon.types[i].type.name;
        tipos += '<span class="tipo tipo-' + tipo + '">' + TIPOS_PT[tipo] + '</span>';
    }

    // As forças sempre vêm na mesma ordem: 0 = vida, 1 = ataque, 2 = defesa
    const hp = pokemon.stats[0].base_stat;
    const ataque = pokemon.stats[1].base_stat;
    const defesa = pokemon.stats[2].base_stat;

    // A foto grande e bonita do Pokémon
    const imagem = pokemon.sprites.other["official-artwork"].front_default;

    // Escreve a carta inteira como se fosse HTML
    // O ${ } coloca a informação do Pokémon dentro do texto
    // Altura e peso vêm "pequenininhos", por isso dividimos por 10
    areaCartas.innerHTML += `
        <article class="carta">
            <div class="carta-topo">
                <h3 class="carta-nome">${pokemon.name.toUpperCase()}</h3>
                <p class="carta-hp">HP ${hp}</p>
            </div>
            <div class="carta-imagem">
                <img src="${imagem}" alt="${pokemon.name}">
            </div>
            <p class="carta-faixa">Nº ${pokemon.id}  Altura: ${pokemon.height / 10} m  Peso: ${pokemon.weight / 10} kg</p>
            <div class="carta-tipos">${tipos}</div>
            <ul class="carta-status">
                <li><span class="status-nome"><i class="bi bi-lightning-charge-fill"></i> Ataque</span><span class="status-valor valor-ataque">${ataque}</span></li>
                <li><span class="status-nome"><i class="bi bi-shield-fill"></i> Defesa</span><span class="status-valor valor-defesa">${defesa}</span></li>
            </ul>
            <p class="carta-rodape">PokéCards TCG · #${pokemon.id}</p>
        </article>`;
}


// Quando a página abre, tudo começa aqui
buscarPokemons();