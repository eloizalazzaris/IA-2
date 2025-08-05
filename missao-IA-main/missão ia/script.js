const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Durante a aula, o professor perguntou quais profissões podem se beneficiar do pensamento computacional.",
        alternativas: [
            {
                texto: "Apenas programadores e engenheiros de software.",
                afirmacao: "afirmacao"
            },
            {
                texto: "Diversas áreas, como medicina, arquitetura, direito e até arte podem usar o pensamento computacional.",
                afirmacao: "afirmacao"
            }
        ]
    },
    {
        enunciado: "Uma estudante que quer ser veterinária perguntou se vale a pena aprender programação.",
        alternativas: [
            {
                texto:"Sim, porque o pensamento lógico e o uso de tecnologias pode ajudar na pesquisa e diagnóstico de doenças em animais.",
                afirmacao: "afirmacao"
            },
            {
                texto: "Não, porque programação não tem nada a ver com cuidar de animais.",
                afirmacao: "afirmacao"
            }
        ]
    },
    {
        enunciado: "Um aluno está em dúvida entre seguir a carreira de professor ou desenvolvedor de software. Como o pensamento computacional pode ajudar em ambas?",
        alternativas: [
            {
                texto: "Ajuda apenas na programação, pois professores não usam esse tipo de raciocínio.",
                afirmacao: "afirmacao"
            },
            {
                texto:  "Ajuda os dois: um professor pode planejar melhor suas aulas e resolver problemas de forma mais eficiente, e um desenvolvedor usa para criar sistemas.",
                afirmacao: "afirmacao"
            }
        ]
    },
    {
        enunciado: "A turma discutiu como o mercado de trabalho tem mudado com a tecnologia. O que foi concluído?",
        alternativas: [
            {
                texto: "As profissões do futuro exigem mais criatividade, raciocínio lógico e habilidade com tecnologia.",
                afirmacao: "afirmacao"
            },
            {
                texto: "As profissões do futuro serão todas robóticas e não precisarão mais de humanos.",
                afirmacao: "afirmacao"
            }
        ]
    },
    {
        enunciado: "Durante uma feira de profissões, os alunos visitaram um estande sobre carreiras em tecnologia.",
        alternativas: [
            {
                texto: "Eles aprenderam que não é preciso ser um 'gênio da matemática' para trabalhar com tecnologia — o importante é ter vontade de aprender.",
                afirmacao: "afirmacao"
            },
            {
                texto:"Eles saíram desanimados, porque perceberam que essas profissões são muito difíceis para jovens.",
                afirmacao: "afirmacao"
            }
        ]
    }
];
let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativa = document.createElement("button");
        botaoAlternativa.textContent = alternativa.texto;
        botaoAlternativa.addEventListener("click", () => respostaSelecionada(alternativa))
        caixaAlternativas.appendChild(botaoAlternativa);
    }
}

function respostaSelecionada(opcaoSelecionada){
    const afirmacao
    atual++;
    mostraPergunta();
}
mostraPergunta();