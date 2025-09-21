const questions = [
  {
    question: "Quais são os países-membros fundadores do Mercosul e em que ano ele foi criado?",
    flags: ["br", "ar", "py", "uy"], // Códigos ISO das bandeiras
    points: 5, // Pontos para essa pergunta
    answers: {
      A: "Brasil, Argentina, Paraguai, Uruguai e Venezuela (1991)",
      B: "Brasil, Argentina, Paraguai e Uruguai (1991)",
      C: "Brasil, Chile, Argentina, Uruguai e Bolívia (1988)",
      D: "Brasil, Argentina, Uruguai, Venezuela e Chile (1990)"
    },
    correctAnswer: "B"
  },
  {
    question: "Quais são os principais objetivos do Mercosul em termos de integração econômica e comercial?",
    flags: [], // Sem bandeiras
    points: 3, // Pontos para essa pergunta
    answers: {
      A: "Criar uma moeda única entre os países membros",
      B: "Facilitar o comércio e a livre circulação de bens, serviços e pessoas",
      C: "Impor tarifas sobre produtos importados",
      D: "Desenvolver políticas culturais unificadas"
    },
    correctAnswer: "B"
  },
  {
    question: "Qual é a bandeira do país que representa a economia mais forte da América Latina?",
    flags: ["br", "mx", "ar", "cl"], // Bandeiras do Brasil, México, Argentina e Chile
    points: 10, // Pontos para essa pergunta
    answers: {
      A: "Brasil",
      B: "México",
      C: "Argentina",
      D: "Chile"
    },
    correctAnswer: "A"
  },
  {
    question: "Qual é o objetivo do Mercosul com a Tarifa Externa Comum (TEC)?",
    flags: [],
    points: 5,
    answers: {
      A: "Aplicar uma tarifa interna sobre produtos importados",
      B: "Aplicar uma tarifa única sobre produtos importados de fora do bloco",
      C: "Cada país decide sua própria tarifa",
      D: "A TEC não tem importância no bloco"
    },
    correctAnswer: "B"
  },
  {
    question: "Quais são os principais fatores que impulsionaram a globalização nas últimas décadas?",
    flags: [],
    points: 5,
    answers: {
      A: "Avanços tecnológicos e comunicação digital",
      B: "Proliferação de guerras regionais",
      C: "Desinteresse pela cultura local",
      D: "Desglobalização das economias nacionais"
    },
    correctAnswer: "A"
  },
  {
    question: "De que forma a globalização afeta a cultura dos países?",
    flags: [],
    points: 5,
    answers: {
      A: "Reduz a diversidade cultural ao promover uma cultura global uniforme",
      B: "Não tem nenhum impacto na cultura",
      C: "Fortalece tradições locais e a cultura nacional",
      D: "Aumenta as barreiras culturais"
    },
    correctAnswer: "A"
  },
  {
    question: "Qual foi o contexto histórico do Mercosul?",
    flags: [],
    points: 10,
    answers: {
      A: "Criado na Guerra Fria para fortalecer blocos de poder",
      B: "Surgiu no pós-guerra para facilitar o comércio",
      C: "Criado após o fim das ditaduras para integrar a região",
      D: "Foi criado para combater a globalização"
    },
    correctAnswer: "C"
  }
];

let currentQuestionIndex = 0;
let score = 0;

function loadQuestion() {
  const q = questions[currentQuestionIndex];
  document.getElementById("question").textContent = q.question;
  document.getElementById("feedback").textContent = "";
  document.getElementById("next-btn").style.display = "none";

  // Mostrar bandeiras, se houver
  const flagContainer = document.getElementById("flag-container");
  flagContainer.innerHTML = "";
  if (q.flags && q.flags.length > 0) {
    q.flags.forEach(code => {
      const img = document.createElement("img");
      img.src = `https://flagcdn.com/w80/${code}.png`; // API de bandeiras
      img.alt = code.toUpperCase();
      flagContainer.appendChild(img);
    });
  }

  // Carregar alternativas
  Object.keys(q.answers).forEach(letter => {
    const btn = document.querySelector(`.answer-btn[onclick="checkAnswer('${letter}')"]`);
    btn.textContent = `${letter}) ${q.answers[letter]}`;
  });

  // Atualizar pontuação
  document.getElementById("score").textContent = `Pontuação: ${score}`;
}

function checkAnswer(answer) {
  const q = questions[currentQuestionIndex];
  const feedback = document.getElementById("feedback");

  if (answer === q.correctAnswer) {
    feedback.textContent = "✅ Resposta correta!";
    score += q.points;  // Adiciona os pontos ao score
  } else {
    feedback.textContent = `❌ Errado. Resposta correta: ${q.correctAnswer}) ${q.answers[q.correctAnswer]}`;
  }

  document.getElementById("next-btn").style.display = "block";
  document.getElementById("score").textContent = `Pontuação: ${score}`;
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    endGame();
  }
}

function endGame() {
  document.getElementById("question").textContent = `Fim do jogo! Sua pontuação foi: ${score} de ${questions.length * 10}.`;
  document.getElementById("answers").style.display = "none";
  document.getElementById("flag-container").style.display = "none";
}

// Inicializar o jogo
loadQuestion();