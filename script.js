// script.js
class TriviaGame {
    constructor(userData) {
        this.userData = userData;
        this.questions = [
            // VERDE - Preguntas 1-5
            { question: "¿Cuál es el símbolo químico del elemento que da color verde a las plantas?", options: ["Mg (Magnesio)", "Fe (Hierro)", "Ca (Calcio)", "K (Potasio)"], correct: 0, color: "verde" },
            { question: "¿Qué indicador natural se vuelve verde en medios básicos?", options: ["Jugo de repollo morado", "Cúrcuma", "Té de manzanilla", "Jugo de remolacha"], correct: 0, color: "verde" },
            { question: "¿Qué ion metálico da color verde a la esmeralda?", options: ["Cromo", "Hierro", "Cobre", "Vanadio"], correct: 0, color: "verde" },
            { question: "¿Qué elemento químico da color verde a los fuegos artificiales?", options: ["Bario", "Sodio", "Estroncio", "Litio"], correct: 0, color: "verde" },
            { question: "¿Qué compuesto de níquel se utiliza para dar color verde a la cerámica?", options: ["Óxido de níquel", "Sulfato de níquel", "Cloruro de níquel", "Nitrato de níquel"], correct: 0, color: "verde" },
            // CELESTE - Preguntas 6-10
            { question: "¿Qué compuesto de cobre da el color celeste característico al sulfato de cobre?", options: ["CuSO₄", "CuO", "CuCl₂", "Cu₂O"], correct: 0, color: "celeste" },
            { question: "El color celeste del cielo se debe a la dispersión de la luz por:", options: ["Moléculas de aire", "Vapor de agua", "Partículas de polvo", "Ozono"], correct: 0, color: "celeste" },
            { question: "¿Qué mineral de cobre tiene color celeste característico?", options: ["Crisocola", "Malaquita", "Azurita", "Calcita"], correct: 0, color: "celeste" },
            { question: "¿Qué gas tiene un color celeste pálido en estado líquido?", options: ["Oxígeno", "Nitrógeno", "Hidrógeno", "Cloro"], correct: 0, color: "celeste" },
            { question: "¿Qué compuesto de cobalto se usa para dar color celeste al vidrio?", options: ["Óxido de cobalto", "Sulfato de cobalto", "Cloruro de cobalto", "Nitrato de cobalto"], correct: 0, color: "celeste" },
            // AZUL - Preguntas 11-15
            { question: "¿Qué elemento químico es responsable del color azul en minerales como la azurita?", options: ["Cobre", "Hierro", "Cobalto", "Níquel"], correct: 0, color: "azul" },
            { question: "El color azul de la sangre de algunos moluscos se debe a la presencia de:", options: ["Hemocianina (cobre)", "Hemoglobina (hierro)", "Clorofila (magnesio)", "Melanina (carbono)"], correct: 0, color: "azul" },
            { question: "¿Qué metal da color azul a los fuegos artificiales?", options: ["Cobre", "Sodio", "Calcio", "Estroncio"], correct: 0, color: "azul" },
            { question: "¿Qué mineral de cobre es de color azul intenso?", options: ["Azurita", "Malaquita", "Crisocola", "Calcita"], correct: 0, color: "azul" },
            { question: "¿Qué compuesto de cobalto se usa como pigmento azul en pinturas?", options: ["Azul cobalto", "Azul ultramar", "Azul de Prusia", "Azul de metileno"], correct: 0, color: "azul" },
            // MARRÓN - Preguntas 16-20
            { question: "El color marrón en suelos se debe principalmente a la presencia de:", options: ["Óxidos de hierro", "Carbonato de calcio", "Silicatos de aluminio", "Sulfato de cobre"], correct: 0, color: "marron" },
            { question: "¿Qué óxido de hierro es de color marrón rojizo y se encuentra en el óxido?", options: ["Hematita (Fe₂O₃)", "Magnetita (Fe₃O₄)", "Limonita (FeO(OH))", "Siderita (FeCO₃)"], correct: 0, color: "marron" },
            { question: "¿Qué elemento químico da el característico color marrón al yodo?", options: ["Yodo (I₂)", "Bromo (Br₂)", "Cloro (Cl₂)", "Flúor (F₂)"], correct: 0, color: "marron" },
            { question: "¿Qué mineral de hierro es de color marrón oscuro?", options: ["Limonita", "Hematita", "Magnetita", "Pirita"], correct: 0, color: "marron" },
            { question: "¿Qué compuesto de manganeso da color marrón al vidrio?", options: ["Óxido de manganeso", "Sulfato de manganeso", "Cloruro de manganeso", "Nitrato de manganeso"], correct: 0, color: "marron" },
            // PREGUNTAS MIXTAS - Preguntas 21-25
            { question: "¿Qué color toma el sulfato de cobre anhidro?", options: ["Blanco/gris", "Azul", "Verde", "Marrón"], correct: 0, color: "celeste" },
            { question: "¿Qué color toma el indicador de repollo morado en medio ácido?", options: ["Rojo/rosado", "Verde", "Azul", "Marrón"], correct: 0, color: "marron" },
            { question: "¿Qué color tiene la clorofila?", options: ["Verde", "Roja", "Azul", "Marrón"], correct: 0, color: "verde" },
            { question: "¿Qué color toman los compuestos de cobre en una prueba de llama?", options: ["Verde/azul", "Rojo", "Amarillo", "Violeta"], correct: 0, color: "azul" },
            { question: "¿Qué color tiene el óxido de hierro (III) hidratado?", options: ["Marrón", "Rojo", "Negro", "Amarillo"], correct: 0, color: "marron" }
        ];

        this.currentQuestionIndex = 0;
        this.score = 0;
        this.answered = false;
        this.currentShuffledCorrectIndex = 0;

        this.initElements();
        this.totalQuestionsElement.textContent = this.questions.length;
        this.loadQuestion();
        this.setupEventListeners();
        this.showUserInfo();
    }

    initElements() {
        this.questionText = document.getElementById('question-text');
        this.optionsContainer = document.getElementById('options-container');
        this.scoreElement = document.getElementById('score');
        this.currentQuestionElement = document.getElementById('current-question');
        this.totalQuestionsElement = document.getElementById('total-questions');
        this.feedbackContainer = document.getElementById('feedback-container');
        this.feedbackMessage = document.getElementById('feedback-message');
        this.nextButton = document.getElementById('next-btn');
        this.restartButton = document.getElementById('restart-btn');
        this.restartOnErrorButton = document.getElementById('restart-on-error-btn');
        this.userGreeting = document.getElementById('user-greeting');
    }

    showUserInfo() {
        if (this.userGreeting) {
            this.userGreeting.innerHTML = `👨‍🎓 ${this.userData.nombre} | 📚 ${this.userData.grado} | 🏫 ${this.userData.institucion}`;
        }
    }

    shuffleOptions(options, correctIndex) {
        const optionsWithIndex = options.map((option, index) => ({ text: option, originalIndex: index }));
        for (let i = optionsWithIndex.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [optionsWithIndex[i], optionsWithIndex[j]] = [optionsWithIndex[j], optionsWithIndex[i]];
        }
        const newCorrectIndex = optionsWithIndex.findIndex(item => item.originalIndex === correctIndex);
        return { shuffledOptions: optionsWithIndex.map(item => item.text), newCorrectIndex: newCorrectIndex };
    }

    loadQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        const shuffled = this.shuffleOptions(question.options, question.correct);
        const shuffledOptions = shuffled.shuffledOptions;
        this.currentShuffledCorrectIndex = shuffled.newCorrectIndex;
        
        this.questionText.textContent = question.question;
        this.currentQuestionElement.textContent = this.currentQuestionIndex + 1;
        this.optionsContainer.innerHTML = '';
        
        shuffledOptions.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option-btn';
            button.setAttribute('data-color', question.color);
            button.textContent = option;
            button.addEventListener('click', (event) => this.checkAnswer(index, event));
            this.optionsContainer.appendChild(button);
        });

        this.answered = false;
        this.nextButton.classList.add('hidden');
        this.restartButton.classList.add('hidden');
        this.restartOnErrorButton.classList.add('hidden');
        this.feedbackContainer.classList.add('hidden');
        this.nextButton.disabled = false;
    }

    checkAnswer(selectedIndex, event) {
        if (this.answered) return;
        const question = this.questions[this.currentQuestionIndex];
        const buttons = document.querySelectorAll('.option-btn');
        this.answered = true;

        buttons.forEach(button => { button.disabled = true; });

        if (selectedIndex === this.currentShuffledCorrectIndex) {
            buttons[selectedIndex].classList.add('correct');
            this.score += 10;
            this.scoreElement.textContent = this.score;
            this.showFeedback(`¡Correcto! 🎉 +10 puntos`, question.color);
            
            if (this.currentQuestionIndex < this.questions.length - 1) {
                this.nextButton.classList.remove('hidden');
                this.nextButton.disabled = false;
            } else {
                this.showGameOver();
            }
            this.restartOnErrorButton.classList.add('hidden');
        } else {
            buttons[selectedIndex].classList.add('incorrect');
            buttons[this.currentShuffledCorrectIndex].classList.add('correct');
            const correctAnswerText = question.options[question.correct];
            this.showFeedback(`❌ Incorrecto. La respuesta correcta era: ${correctAnswerText}`, question.color);
            this.restartOnErrorButton.classList.remove('hidden');
            this.nextButton.classList.add('hidden');
            this.nextButton.disabled = true;
        }
    }

    showFeedback(message, colorClass) {
        this.feedbackMessage.textContent = message;
        this.feedbackContainer.className = `feedback ${colorClass}`;
        this.feedbackContainer.classList.remove('hidden');
    }

    showGameOver() {
        this.nextButton.classList.add('hidden');
        this.restartOnErrorButton.classList.add('hidden');
        this.restartButton.classList.remove('hidden');
        const totalPossible = this.questions.length * 10;
        const percentage = Math.round((this.score / totalPossible) * 100);
        this.showFeedback(`🎮 ¡Juego terminado, ${this.userData.nombre}! Puntuación final: ${this.score}/${totalPossible} (${percentage}%) 🎮`, 'marron');
    }

    nextQuestion() {
        if (this.currentQuestionIndex < this.questions.length - 1) {
            this.currentQuestionIndex++;
            this.loadQuestion();
            this.nextButton.disabled = false;
        }
    }

    restartGame() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.answered = false;
        this.scoreElement.textContent = this.score;
        this.restartButton.classList.add('hidden');
        this.restartOnErrorButton.classList.add('hidden');
        this.nextButton.classList.add('hidden');
        this.feedbackContainer.classList.add('hidden');
        this.nextButton.disabled = false;
        this.loadQuestion();
    }

    setupEventListeners() {
        this.nextButton.addEventListener('click', () => this.nextQuestion());
        this.restartButton.addEventListener('click', () => this.restartGame());
        this.restartOnErrorButton.addEventListener('click', () => this.restartGame());
    }
}

// Manejo del registro
const modal = document.getElementById('register-modal');
const gameContainer = document.getElementById('game-container');
const registerForm = document.getElementById('register-form');
let currentGame = null;

function validateForm(nombre, grado, institucion) {
    let isValid = true;
    if (!nombre.trim()) {
        document.getElementById('nombre-error').style.display = 'block';
        document.getElementById('nombre').classList.add('error');
        isValid = false;
    } else {
        document.getElementById('nombre-error').style.display = 'none';
        document.getElementById('nombre').classList.remove('error');
    }
    if (!grado.trim()) {
        document.getElementById('grado-error').style.display = 'block';
        document.getElementById('grado').classList.add('error');
        isValid = false;
    } else {
        document.getElementById('grado-error').style.display = 'none';
        document.getElementById('grado').classList.remove('error');
    }
    if (!institucion.trim()) {
        document.getElementById('institucion-error').style.display = 'block';
        document.getElementById('institucion').classList.add('error');
        isValid = false;
    } else {
        document.getElementById('institucion-error').style.display = 'none';
        document.getElementById('institucion').classList.remove('error');
    }
    return isValid;
}

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value;
    const grado = document.getElementById('grado').value;
    const institucion = document.getElementById('institucion').value;
    
    if (validateForm(nombre, grado, institucion)) {
        const userData = { nombre, grado, institucion };
        localStorage.setItem('triviaUser', JSON.stringify(userData));
        modal.style.display = 'none';
        gameContainer.style.display = 'block';
        currentGame = new TriviaGame(userData);
    }
});

document.getElementById('logout-btn')?.addEventListener('click', () => {
    localStorage.removeItem('triviaUser');
    if (currentGame) {
        currentGame = null;
    }
    gameContainer.style.display = 'none';
    modal.style.display = 'flex';
    registerForm.reset();
});

// Verificar si hay usuario guardado
const savedUser = localStorage.getItem('triviaUser');
if (savedUser) {
    const userData = JSON.parse(savedUser);
    modal.style.display = 'none';
    gameContainer.style.display = 'block';
    currentGame = new TriviaGame(userData);
}