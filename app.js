// Security Awareness Quiz — app logic.
// Questions live in questions.js so new languages are easy to add.

const UI_TEXT = {
  en: {
    tagline: "Can you spot the scam? Ten questions, instant feedback.",
    questionOf: (current, total) => `Question ${current} of ${total}`,
    correct: "✅ Correct!",
    wrong: "❌ Not quite.",
    next: "Next question →",
    seeResult: "See my result →",
    resultTitle: "Your result",
    score: (score, total) => `${score} / ${total}`,
    messages: [
      "Keep practicing — scammers count on people being in a hurry. Slow down, check the sender, and verify through official channels.",
      "Good instincts. A few more habits — unique passwords, MFA everywhere, prompt updates — and you will be hard to fool.",
      "Excellent. You spot the tricks and know the safe habits. Share what you know with family and colleagues."
    ],
    restart: "↺ Play again"
  },
  pt: {
    tagline: "Você consegue identificar o golpe? Dez perguntas, retorno imediato.",
    questionOf: (current, total) => `Pergunta ${current} de ${total}`,
    correct: "✅ Correto!",
    wrong: "❌ Não exatamente.",
    next: "Próxima pergunta →",
    seeResult: "Ver meu resultado →",
    resultTitle: "Seu resultado",
    score: (score, total) => `${score} / ${total}`,
    messages: [
      "Continue praticando — golpistas contam com a pressa das pessoas. Vá com calma, confira o remetente e confirme por canais oficiais.",
      "Bons instintos. Mais alguns hábitos — senhas únicas, MFA em tudo, atualizações em dia — e será difícil enganar você.",
      "Excelente. Você identifica os truques e conhece os hábitos seguros. Compartilhe o que sabe com família e colegas."
    ],
    restart: "↺ Jogar novamente"
  },
  fr: {
    tagline: "Saurez-vous repérer l'arnaque ? Dix questions, retour immédiat.",
    questionOf: (current, total) => `Question ${current} sur ${total}`,
    correct: "✅ Correct !",
    wrong: "❌ Pas tout à fait.",
    next: "Question suivante →",
    seeResult: "Voir mon résultat →",
    resultTitle: "Votre résultat",
    score: (score, total) => `${score} / ${total}`,
    messages: [
      "Continuez à vous entraîner — les escrocs comptent sur la précipitation. Prenez votre temps, vérifiez l'expéditeur et confirmez par les canaux officiels.",
      "Bons réflexes. Encore quelques habitudes — mots de passe uniques, MFA partout, mises à jour rapides — et vous serez difficile à tromper.",
      "Excellent. Vous repérez les pièges et connaissez les bons réflexes. Partagez ce que vous savez avec votre famille et vos collègues."
    ],
    restart: "↺ Rejouer"
  },
  es: {
    tagline: "¿Puedes detectar la estafa? Diez preguntas, respuesta inmediata.",
    questionOf: (current, total) => `Pregunta ${current} de ${total}`,
    correct: "✅ ¡Correcto!",
    wrong: "❌ No exactamente.",
    next: "Siguiente pregunta →",
    seeResult: "Ver mi resultado →",
    resultTitle: "Tu resultado",
    score: (score, total) => `${score} / ${total}`,
    messages: [
      "Sigue practicando: los estafadores cuentan con que la gente tiene prisa. Ve con calma, comprueba el remitente y confirma por canales oficiales.",
      "Buenos instintos. Unos hábitos más — contraseñas únicas, MFA en todo, actualizaciones al día — y será difícil engañarte.",
      "Excelente. Detectas los trucos y conoces los hábitos seguros. Comparte lo que sabes con tu familia y colegas."
    ],
    restart: "↺ Jugar de nuevo"
  }
};

let language = "en";
let currentQuestion = 0;
let score = 0;
let answered = false;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const tagline = document.getElementById("tagline");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const questionText = document.getElementById("question-text");
const optionsBox = document.getElementById("options");
const feedback = document.getElementById("feedback");
const feedbackTitle = document.getElementById("feedback-title");
const feedbackText = document.getElementById("feedback-text");
const nextBtn = document.getElementById("next-btn");

document.querySelectorAll(".language-btn").forEach((button) => {
  button.addEventListener("click", () => startQuiz(button.dataset.lang));
});

nextBtn.addEventListener("click", () => {
  currentQuestion += 1;
  if (currentQuestion < QUESTIONS[language].length) {
    showQuestion();
  } else {
    showResult();
  }
});

document.getElementById("restart-btn").addEventListener("click", () => {
  resultScreen.hidden = true;
  startScreen.hidden = false;
});

function startQuiz(lang) {
  language = lang;
  currentQuestion = 0;
  score = 0;
  const htmlLang = { en: "en", pt: "pt-BR", fr: "fr", es: "es" };
  document.documentElement.lang = htmlLang[lang] || "en";
  tagline.textContent = UI_TEXT[language].tagline;
  startScreen.hidden = true;
  resultScreen.hidden = true;
  quizScreen.hidden = false;
  showQuestion();
}

function showQuestion() {
  answered = false;
  const questions = QUESTIONS[language];
  const item = questions[currentQuestion];
  const text = UI_TEXT[language];

  progressBar.style.width = `${(currentQuestion / questions.length) * 100}%`;
  progressText.textContent = text.questionOf(currentQuestion + 1, questions.length);
  questionText.textContent = item.question;
  feedback.hidden = true;
  optionsBox.innerHTML = "";

  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option-btn";
    button.textContent = option;
    button.addEventListener("click", () => chooseAnswer(index, button));
    optionsBox.appendChild(button);
  });
}

function chooseAnswer(index, chosenButton) {
  if (answered) return;
  answered = true;

  const item = QUESTIONS[language][currentQuestion];
  const text = UI_TEXT[language];
  const isCorrect = index === item.answer;
  if (isCorrect) score += 1;

  // Mark the correct option green and a wrong choice red.
  const buttons = optionsBox.querySelectorAll(".option-btn");
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === item.answer) button.classList.add("correct");
  });
  if (!isCorrect) chosenButton.classList.add("wrong");

  feedbackTitle.textContent = isCorrect ? text.correct : text.wrong;
  feedbackText.textContent = item.explanation;
  const isLast = currentQuestion === QUESTIONS[language].length - 1;
  nextBtn.textContent = isLast ? text.seeResult : text.next;
  feedback.hidden = false;
  nextBtn.focus();
}

function showResult() {
  const text = UI_TEXT[language];
  const total = QUESTIONS[language].length;
  progressBar.style.width = "100%";
  quizScreen.hidden = true;
  resultScreen.hidden = false;

  document.getElementById("result-title").textContent = text.resultTitle;
  document.getElementById("score-text").textContent = text.score(score, total);

  const ratio = score / total;
  const messageIndex = ratio < 0.5 ? 0 : ratio < 0.9 ? 1 : 2;
  document.getElementById("result-message").textContent = text.messages[messageIndex];
  document.getElementById("restart-btn").textContent = text.restart;
}
