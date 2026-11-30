
/*
=================================================
PROJETO: MINI-ANALISADOR DE DADOS DA ACADEMIA BOX R13

PLANEJAMENTO:

Tema:
Análise das atividades oferecidas pela academia.

Entrada:
Dados das atividades e valores digitados pelo usuário
nos campos de busca e filtro.

Processamento:
Classificar atividades, verificar disponibilidade,
calcular total e média de vagas e filtrar resultados.

Saída:
Cartões das atividades, status de disponibilidade
e resumo atualizado na página.
=================================================
*/


// ================================================
// 1. CADASTRAR AS ATIVIDADES
// ================================================

const atividades = [
    {
        nome: "Musculação",
        categoria: "Força",
        vagas: 20,
        duracao: 60
    },
    {
        nome: "Cardio",
        categoria: "Resistência",
        vagas: 8,
        duracao: 30
    },
    {
        nome: "Funcional",
        categoria: "Grupo",
        vagas: 3,
        duracao: 45
    },
    {
        nome: "Personal",
        categoria: "Individual",
        vagas: 0,
        duracao: 50
    },
    {
        nome: "Avaliação física",
        categoria: "Avaliação",
        vagas: 12,
        duracao: 30
    }
];


// ================================================
// 2. PROCESSAR AS ATIVIDADES
// ================================================

function processarAtividade(atividade, limiteMinimo = 5) {

    // Variável local da função
    const atendeLimite = atividade.vagas >= limiteMinimo;

    return {
        nome: atividade.nome,
        categoria: atividade.categoria,
        vagas: atividade.vagas,
        duracao: atividade.duracao,
        atendeLimite: atendeLimite
    };
}


// ================================================
// 3. CLASSIFICAR A DISPONIBILIDADE
// ================================================

function classificarDisponibilidade(resultado) {

    if (resultado.vagas === 0) {
        return "Lotado";

    } else if (resultado.vagas <= 5) {
        return "Últimas vagas";

    } else {
        return "Disponível";
    }
}


// ================================================
// 4. CLASSIFICAR A CLASSE VISUAL COM SWITCH
// ================================================

function obterClasseStatus(status) {

    switch (status) {

        case "Lotado":
            return "lotado";

        case "Últimas vagas":
            return "ultimas-vagas";

        case "Disponível":
            return "disponivel";

        default:
            return "";
    }
}


// ================================================
// 5. PROCESSAR TODAS AS ATIVIDADES COM MAP
// ================================================

const resultados = atividades.map(function(atividade) {

    const resultado = processarAtividade(atividade);

    return {
        ...resultado,
        status: classificarDisponibilidade(resultado)
    };
});

console.table(resultados);


// ================================================
// 6. FILTER PARA SELECIONAR ÚLTIMAS VAGAS
// ================================================

const atividadesUltimasVagas = resultados.filter(function(atividade) {

    return atividade.status === "Últimas vagas";

});

console.table(atividadesUltimasVagas);


// ================================================
// 7. CALCULAR TOTAL DE VAGAS COM FOR...OF
// ================================================

let totalVagas = 0;

for (const atividade of resultados) {

    totalVagas += atividade.vagas;

}

console.log("Total de vagas:", totalVagas);


// ================================================
// 8. CALCULAR A MÉDIA DE VAGAS
// ================================================

const mediaVagas = totalVagas / resultados.length;

console.log("Média de vagas:", mediaVagas);


// ================================================
// 9. CONTAR ATIVIDADES COM WHILE
// ================================================

let totalAtividades = 0;
let indiceContagem = 0;

while (indiceContagem < resultados.length) {

    totalAtividades++;

    indiceContagem++;
}

console.log("Total de atividades:", totalAtividades);


// ================================================
// 10. SELECIONAR AS ÁREAS DO HTML
// ================================================

const areaResultados = document.querySelector("#resultado-atividades");
const areaResumo = document.querySelector("#resumo-atividades");
const secaoAnalise = document.querySelector("#analise");

let controlesAtividades = null;

if (
    areaResultados === null ||
    areaResumo === null ||
    secaoAnalise === null
) {

    console.error("Erro: área de resultados não encontrada.");

} else {

    console.log("Áreas de resultados encontradas com sucesso!");

}


// ================================================
// 11. CRIAR OS CONTROLES DE BUSCA E FILTRO
// ================================================

function criarControles() {

    const controles = document.createElement("div");
    controles.classList.add("controles-atividades");

    // Campo de busca por nome

    const labelBusca = document.createElement("label");
    labelBusca.textContent = "Buscar atividade:";

    const campoBusca = document.createElement("input");

    campoBusca.type = "search";
    campoBusca.id = "buscar-atividade";
    campoBusca.placeholder = "Digite o nome da atividade";
    campoBusca.setAttribute("aria-label", "Buscar atividade pelo nome");

    labelBusca.append(campoBusca);


    // Campo para filtrar pela quantidade mínima de vagas

    const labelFiltro = document.createElement("label");
    labelFiltro.textContent = "Quantidade mínima de vagas:";

    const campoFiltro = document.createElement("input");

    campoFiltro.type = "number";
    campoFiltro.id = "filtro-vagas";
    campoFiltro.min = "0";
    campoFiltro.value = "0";
    campoFiltro.setAttribute("aria-label", "Quantidade mínima de vagas");

    labelFiltro.append(campoFiltro);


    controles.append(labelBusca, labelFiltro);

    secaoAnalise.insertBefore(controles, areaResultados);

    return {
        campoBusca: campoBusca,
        campoFiltro: campoFiltro
    };
}


// ================================================
// 12. CRIAR A LISTA DE ATIVIDADES
// ================================================

const listaAtividades = document.createElement("ul");

listaAtividades.id = "lista-atividades";

areaResultados.append(listaAtividades);


// ================================================
// 13. CRIAR OS CARTÕES DAS ATIVIDADES
// ================================================

function montarElementoAtividade(atividade) {

    const cartao = document.createElement("li");

    cartao.classList.add("cartao-atividade");

    // Aplicar a classe correspondente ao status

    const classeStatus = obterClasseStatus(atividade.status);

    cartao.classList.add(classeStatus);


    // Título

    const titulo = document.createElement("h3");

    titulo.textContent = atividade.nome;


    // Categoria

    const categoria = document.createElement("p");

    categoria.textContent = "Categoria: " + atividade.categoria;


    // Vagas

    const vagas = document.createElement("p");

    vagas.textContent = "Vagas disponíveis: " + atividade.vagas;


    // Duração

    const duracao = document.createElement("p");

    duracao.textContent = "Duração: " + atividade.duracao + " minutos";


    // Status

    const status = document.createElement("p");

    status.textContent = "Status: " + atividade.status;

    status.classList.add("status-atividade");


    // Informação adicional

    const detalhe = document.createElement("p");

    detalhe.textContent =
        "Esta atividade pertence à categoria " +
        atividade.categoria +
        " e possui duração de " +
        atividade.duracao +
        " minutos.";

    detalhe.hidden = true;

    detalhe.classList.add("detalhe-atividade");


    // Botão para mostrar ou esconder detalhes

    const botaoDetalhes = document.createElement("button");

    botaoDetalhes.type = "button";

    botaoDetalhes.textContent = "Ver detalhes";

    botaoDetalhes.classList.add("botao-detalhes");

    botaoDetalhes.setAttribute("aria-expanded", "false");


    // Identificar a atividade no evento delegado

    botaoDetalhes.dataset.atividade = atividade.nome;


    cartao.append(
        titulo,
        categoria,
        vagas,
        duracao,
        status,
        botaoDetalhes,
        detalhe
    );

    return cartao;
}


// ================================================
// 14. RESUMO DINÂMICO DAS ATIVIDADES
// ================================================

function atualizarResumo(listaFiltrada) {

    // Calcular o total de vagas usando reduce

    const totalVagasFiltradas = listaFiltrada.reduce(
        function(total, atividade) {

            return total + atividade.vagas;

        },
        0
    );


    // Calcular a média dos resultados encontrados

    let mediaVagasFiltradas = 0;

    if (listaFiltrada.length > 0) {

        mediaVagasFiltradas =
            totalVagasFiltradas / listaFiltrada.length;

    }


    // Criar o texto do resumo

    const resumo = document.createElement("p");

    resumo.textContent =
        "Atividades encontradas: " + listaFiltrada.length +
        " | Total de vagas: " + totalVagasFiltradas +
        " | Média de vagas: " + mediaVagasFiltradas.toFixed(1);


    // Substituir o resumo anterior

    areaResumo.replaceChildren(resumo);
}


// ================================================
// 15. FILTRAR E EXIBIR AS ATIVIDADES
// ================================================

function renderizarAtividades() {

    // Ler os valores dos campos

    const termoBusca = controlesAtividades.campoBusca.value
        .trim()
        .toLowerCase();

    // Converter explicitamente o valor digitado para número

    const limiteVagas = Number(controlesAtividades.campoFiltro.value);


    // Filtrar os resultados

    const atividadesFiltradas = resultados.filter(function(atividade) {

        const nomeCorresponde =
            atividade.nome.toLowerCase().includes(termoBusca);

        const vagasCorrespondem =
            atividade.vagas >= limiteVagas;

        return nomeCorresponde && vagasCorrespondem;

    });


    // Limpar os cartões anteriores

    listaAtividades.replaceChildren();


    // Criar novamente os cartões filtrados

    atividadesFiltradas.forEach(function(atividade) {

        const cartao = montarElementoAtividade(atividade);

        listaAtividades.append(cartao);

    });


    // Atualizar o resumo conforme o filtro

    atualizarResumo(atividadesFiltradas);

}


// ================================================
// 16. DELEGAÇÃO DE EVENTOS
// ================================================

function tratarCliqueLista(evento) {

    // Verificar se o elemento clicado é um botão de detalhes

    const botao = evento.target.closest(".botao-detalhes");

    if (botao === null) {
        return;
    }

    // Localizar o cartão correspondente

    const cartao = botao.closest(".cartao-atividade");

    if (cartao === null) {
        return;
    }

    // Localizar o detalhe dentro do cartão

    const detalhe = cartao.querySelector(".detalhe-atividade");

    if (detalhe === null) {
        return;
    }


    // Alternar a exibição

    const estaExpandido =
        botao.getAttribute("aria-expanded") === "true";

    detalhe.hidden = estaExpandido;

    botao.setAttribute("aria-expanded", String(!estaExpandido));

    if (estaExpandido) {

        botao.textContent = "Ver detalhes";

    } else {

        botao.textContent = "Ocultar detalhes";

    }

}


// ================================================
// 17. CRIAR A NAVEGAÇÃO INTERATIVA
// ================================================

function configurarNavegacao() {

    const navegacao = document.querySelector("nav");

    const listaMenu = document.querySelector("nav ul");

    if (navegacao === null || listaMenu === null) {
        return;
    }


    // Identificar a lista de navegação

    listaMenu.id = "lista-navegacao";


    // Criar botão hambúrguer

    const botaoMenu = document.createElement("button");

    botaoMenu.type = "button";

    botaoMenu.classList.add("botao-menu");

    botaoMenu.setAttribute("aria-label", "Abrir menu");

    botaoMenu.setAttribute("aria-expanded", "false");

    botaoMenu.setAttribute("aria-controls", "lista-navegacao");


    // Criar as três barras do hambúrguer

    for (let i = 0; i < 3; i++) {

        const barra = document.createElement("span");

        barra.setAttribute("aria-hidden", "true");

        botaoMenu.append(barra);

    }


    navegacao.insertBefore(botaoMenu, listaMenu);


    // Criar dropdown

    const itemDropdown = document.createElement("li");

    itemDropdown.classList.add("dropdown");


    const linkDropdown = document.createElement("a");

    linkDropdown.href = "#analise";

    linkDropdown.textContent = "Mais opções";


    const submenu = document.createElement("ul");

    submenu.classList.add("dropdown-menu");


    // Criar links do submenu

    const destinos = [
        {
            texto: "Análise de atividades",
            destino: "#analise"
        },
        {
            texto: "Nosso espaço",
            destino: "#espaco"
        }
    ];


    destinos.forEach(function(destino) {

        const item = document.createElement("li");

        const link = document.createElement("a");

        link.href = destino.destino;

        link.textContent = destino.texto;

        item.append(link);

        submenu.append(item);

    });


    itemDropdown.append(linkDropdown, submenu);

    listaMenu.append(itemDropdown);


    // Abrir e fechar o menu pelo botão

    botaoMenu.addEventListener("click", function() {

        const menuAberto =
            botaoMenu.getAttribute("aria-expanded") === "true";

        botaoMenu.setAttribute("aria-expanded", String(!menuAberto));

        botaoMenu.setAttribute(
            "aria-label",
            menuAberto ? "Abrir menu" : "Fechar menu"
        );

        navegacao.classList.toggle("menu-aberto", !menuAberto);

    });


    // Atualizar o item ativo da navegação

    function atualizarItemAtivo() {

        const links = listaMenu.querySelectorAll("a[href^='#']");

        links.forEach(function(link) {

            link.classList.remove("ativo");

            link.removeAttribute("aria-current");

        });


        const destinoAtual = window.location.hash || "#sobre";

        const linkAtual = Array.from(links).find(function(link) {

            return link.getAttribute("href") === destinoAtual;

        });


        if (linkAtual !== undefined) {

            linkAtual.classList.add("ativo");

            linkAtual.setAttribute("aria-current", "location");

        }

    }


    listaMenu.addEventListener("click", function(evento) {

        const link = evento.target.closest("a[href^='#']");

        if (link !== null) {

            atualizarItemAtivo();

            navegacao.classList.remove("menu-aberto");

            botaoMenu.setAttribute("aria-expanded", "false");

            botaoMenu.setAttribute("aria-label", "Abrir menu");

        }

    });


    window.addEventListener("hashchange", atualizarItemAtivo);

    atualizarItemAtivo();

}


// ================================================
// 18. INICIALIZAR OS CONTROLES E EVENTOS
// ================================================

if (
    areaResultados !== null &&
    areaResumo !== null &&
    secaoAnalise !== null
) {

    // Criar os campos de busca e filtro

    controlesAtividades = criarControles();


    // Evento de busca

    controlesAtividades.campoBusca.addEventListener(
        "input",
        renderizarAtividades
    );


    // Evento de filtro por quantidade de vagas

    controlesAtividades.campoFiltro.addEventListener(
        "input",
        renderizarAtividades
    );


    // Delegação de eventos na lista criada pelo JavaScript

    listaAtividades.addEventListener(
        "click",
        tratarCliqueLista
    );


    // Exibir os resultados iniciais

    renderizarAtividades();


    // Configurar navbar, dropdown e hambúrguer

    configurarNavegacao();

}


// ================================================
// 19. CONFERÊNCIA FINAL
// ================================================

console.log("Projeto Academia Box R13 carregado!");

console.log("Total de atividades:", totalAtividades);

console.log("Total de vagas:", totalVagas);

console.log("Média de vagas:", mediaVagas.toFixed(1));

console.log(
    "Atividades com últimas vagas:",
    atividadesUltimasVagas
);
