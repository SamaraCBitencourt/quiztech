const questions = [
  
  
  
  {
    question: "Qual atributo é usado para definir um texto alternativo em uma imagem, caso ela não carregue?",
    answers: [
      { id: 1, text: "title", correct: false },
      { id: 2, text: "alt", correct: true },
      { id: 3, text: "description", correct: false },
      { id: 4, text: "src-alt", correct: false },
    ],
  },
  {
    question: "Como você aplica uma cor de fundo azul a um elemento em CSS?",
    answers: [
      { id: 1, text: "background: blue;", correct: false },
      { id: 2, text: "bgcolor: blue;", correct: false },
      { id: 3, text: "color: blue;", correct: false },
      { id: 4, text: "background-color: blue;", correct: true },
    ],
  },
  {
    question: "Qual propriedade CSS controla o tamanho do texto?",
    answers: [
      { id: 1, text: "text-size", correct: false },
      { id: 2, text: "font-size", correct: true },
      { id: 3, text: "size-text", correct: false },
      { id: 4, text: "text-font", correct: false },
    ],
  },
   {
    question: "Qual valor da propriedade position fixa um elemento na tela, mesmo com rolagem?",
    answers: [
      { id: 1, text: "relative", correct: false },
      { id: 2, text: "static", correct: false },
      { id: 3, text: "fixed", correct: true },
      { id: 4, text: "absolute", correct: false },
    ],
  },
   {
    question: "Qual palavra-chave é usada para declarar uma variável em JavaScript (ES6)?",
    answers: [
      { id: 1, text: "def", correct: false },
      { id: 2, text: "int", correct: false },
      { id: 3, text: "let", correct: true },
      { id: 4, text: "define", correct: false },
    ],
  },
   {
    question: "Qual método é usado para adicionar um item ao final de um array em JavaScript?",
    answers: [
      { id: 1, text: "push()", correct: true },
      { id: 2, text: "add()", correct: false },
      { id: 3, text: "append()", correct: false },
      { id: 4, text: "insert()", correct: false },
    ],
  },
   {
    question: "O que === compara em JavaScript?",
    answers: [
      { id: 1, text: "Apenas o valor", correct: false },
      { id: 2, text: "Apenas o tipo", correct: false },
      { id: 3, text: "Valor e tipo", correct: true },
      { id: 4, text: "Apenas objetos", correct: false },
    ],
  },
   {
    question: "Qual evento JavaScript é disparado quando um botão é clicado?",
    answers: [
      { id: 1, text: "onpress", correct: false },
      { id: 2, text: "onclick", correct: true },
      { id: 3, text: "onchange", correct: false },
      { id: 4, text: "onhover", correct: false },
    ],
  },
   {
    question: "Qual atributo HTML é usado para especificar o endereço de destino de um link?",
    answers: [
      { id: 1, text: "src", correct: false },
      { id: 2, text: "action", correct: false },
      { id: 3, text: "href", correct: true },
      { id: 4, text: "link", correct: false },
    ],
  },
   {
    question: "Para qual finalidade serve a tag <label> no HTML?",
    answers: [
      { id: 1, text: "Criar botões", correct: false },
      { id: 2, text: "Aplicar estilos CSS", correct: false },
      { id: 3, text: "Rotular elementos de formulário", correct: true },
      { id: 4, text: "Inserir links externos", correct: false },
    ],
  },
   {
    question: "Qual atributo HTML é usado para tornar obrigatório o preenchimento de um campo de formulário?",
    answers: [
      { id: 1, text: "required", correct: true },
      { id: 2, text: "mandatory", correct: false },
      { id: 3, text: "mustfill", correct: false },
      { id: 4, text: "validate", correct: false },
    ],
  },
   {
    question: "Qual unidade em CSS é relativa ao tamanho da fonte do elemento pai?",
    answers: [
      { id: 1, text: "px", correct: false },
      { id: 2, text: "%", correct: false },
      { id: 3, text: "em", correct: true },
      { id: 4, text: "vh", correct: false },
    ],
  },
   {
    question: "Qual propriedade CSS é usada para deixar um texto em negrito?",
    answers: [
      { id: 1, text: "font-weight", correct: true },
      { id: 2, text: "font-darkier", correct: false },
      { id: 3, text: "bold", correct: false },
      { id: 4, text: "text-transform", correct: false },
    ],
  },
   {
    question: "Qual propriedade CSS define a largura de um elemento?",
    answers: [
      { id: 1, text: "width", correct: true },
      { id: 2, text: "size", correct: false },
      { id: 3, text: "padding", correct: false },
      { id: 4, text: "spacing", correct: false },
    ],
  },
  {
    question: "Qual valor da propriedade display oculta completamente um elemento na página?",
    answers: [
      { id: 1, text: "none", correct: true },
      { id: 2, text: "invisible", correct: false },
      { id: 3, text: "hide", correct: false },
      { id: 4, text: "hidden", correct: false },
    ],
  },
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Próxima";
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);

    button.dataset.id = answer.id;

    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  answers = questions[currentQuestionIndex].answers;
  const correctAnswer = answers.filter((answer) => answer.correct == true)[0];
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.id == correctAnswer.id;
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }
  Array.from(answerButtons.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}
function showScore() {
  resetState();

  const totalQuestions = questions.length;
  const percentage = (score / totalQuestions) * 100;
  let message = "";

  if (percentage >= 80) {
    message = "Excelente!";
  } else if (percentage >= 50) {
    message = "Bom desempenho!";
  } else {
    message = "Precisa melhorar.";
  }

 questionElement.innerHTML = `
  ${playerName}, você acertou ${score} de ${totalQuestions}!<br>
  Porcentagem de acerto: ${percentage.toFixed(1)}%<br>
  ${message}
`;

  nextButton.innerHTML = "Jogar novamente";
  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

let playerName = localStorage.getItem("playerName") || "Jogador";

startQuiz();
