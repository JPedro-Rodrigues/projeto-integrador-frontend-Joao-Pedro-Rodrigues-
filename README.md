# Academia Box R13

## 1. Descrição do projeto

A Academia Box R13 é um projeto de desenvolvimento front-end que apresenta informações sobre uma academia localizada no bairro da Torre, em João Pessoa - PB.

O site tem como objetivo apresentar a academia, suas modalidades, planos, espaço físico e informações para pessoas interessadas em realizar uma matrícula.

Além disso, possui um analisador de atividades desenvolvido em JavaScript, que permite consultar a disponibilidade de vagas, pesquisar modalidades e visualizar informações resumidas.

## 2. Tecnologias utilizadas

- **HTML5:** estruturação e organização do conteúdo da página.
- **CSS3:** estilização, layout, responsividade e identidade visual.
- **JavaScript puro:** processamento de dados, classificação de atividades, filtros e interatividade.
- **Git e GitHub:** controle de versão e armazenamento do projeto.

## 3. Capturas de tela

### Versão desktop

![Academia Box R13 - Desktop](assets/images/desktop.png)

## 4. Estrutura de pastas

```text
Projeto-Integrador-Frontend-Joao-Pedro/
│
├── index.html
│
├── css/
│   ├── reset.css
│   └── style.css
│
├── js/
│   └── script.js
│
├── assets/
│   ├── images/
│   │   ├── images.Box.jpg
│   │   ├── desktop.png
│   │   
│   │
│   └── videos/
│       └── BoxVideo.mp4.mp4
│
└── README.md
```

## 5. Como executar o projeto

O projeto pode ser executado localmente de duas maneiras:

**Opção 1 — Navegador**
1. Baixe ou clone o repositório.
2. Abra a pasta do projeto.
3. Execute o arquivo `index.html` em um navegador.

**Opção 2 — Live Server**
1. Abra a pasta do projeto no Visual Studio Code.
2. Instale a extensão Live Server, caso ainda não esteja instalada.
3. Clique com o botão direito no arquivo `index.html`.
4. Selecione a opção "Open with Live Server".

## 6. Mapa dos requisitos

| Requisito | Arquivo | Implementação |
|---|---|---|
| Estrutura HTML5 | index.html | DOCTYPE, html, head e body |
| Título e descrição | index.html | header e seção Sobre |
| Lista de informações | index.html | section#sobre |
| Tabela de planos | index.html | section#sobre |
| Link externo | index.html | section#instagram |
| Imagem com alt | index.html | section#musculacao |
| Elementos semânticos | index.html | header, nav, main, section e footer |
| Formulário | index.html | section#matricula |
| Vídeo | index.html | section#espaco |
| Variáveis CSS | css/style.css | :root |
| Classes reutilizáveis | css/style.css | .destaque, .card e .botao |
| Box model | css/style.css | padding, border e margin |
| Estados dos links | css/style.css | :link, :visited, :hover e :active |
| Navbar com Flexbox | css/style.css | nav e nav > ul |
| Dropdown | css/style.css e js/script.js | .dropdown e configurarNavegacao() |
| Botão hambúrguer | css/style.css e js/script.js | .botao-menu e configurarNavegacao() |
| Responsividade | css/style.css | Media Query |
| Grid e pseudo-classes | css/style.css | main e :nth-child() |
| Cadastro de atividades | js/script.js | Array atividades |
| Condicionais | js/script.js | classificarDisponibilidade() |
| Switch | js/script.js | obterClasseStatus() |
| For...of | js/script.js | Cálculo do total de vagas |
| While | js/script.js | Contagem de atividades |
| Funções e escopo | js/script.js | processarAtividade() e demais funções |
| Conversão de tipos | js/script.js | Number() |
| Map | js/script.js | Processamento dos resultados |
| Filter | js/script.js | Filtro de atividades |
| Reduce | js/script.js | Cálculo do total de vagas |
| Manipulação do DOM | js/script.js | createElement() e textContent |
| Delegação de eventos | js/script.js | tratarCliqueLista() |
| Busca e filtro | js/script.js | renderizarAtividades() |
| Resumo dinâmico | js/script.js | atualizarResumo() |
| Acessibilidade dos controles | js/script.js | aria-expanded e aria-live |
| Integração JavaScript/HTML | index.html e js/script.js | Inclusão do script com defer |

## 7. Autor

**Nome:** João Pedro Rodrigues Fábio

**RGM:** [47866969]

**Curso:** Análise e Desenvolvimento de Sistemas (ADS)


Avaliação em pares - Lucas Eduardo:

O projeto apresenta uma boa organização e atende aos requisitos solicitados nos documentos. Possui uma estrutura HTML bem organizada, CSS para estilização e JavaScript com funcionalidades para análise e exibição das atividades da academia.

Minha avaliação: considero um bom projeto, que demonstra a aplicação dos conteúdos estudados e uma boa integração entre HTML, CSS e JavaScript.

---

Projeto desenvolvido como atividade do Projeto Integrador da disciplina de Desenvolvimento Front-end para Web.
