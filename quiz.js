// Quiz Manager
const QuizManager = {
    currentQuiz: null,
    currentQuestionIndex: 0,
    score: 0,
    selectedDifficulty: 'easy',
    numQuestions: 10,

    // Question types
    questionTypes: ['definition', 'synonym', 'antonym', 'example'],

    // Generate quiz questions
    generateQuiz(difficulty, numQuestions) {
        // Filter words by difficulty
        let availableWords = WORDS_DATABASE;
        if (difficulty !== 'all') {
            availableWords = WORDS_DATABASE.filter(w => w.difficulty === difficulty);
        }

        // Shuffle and select words
        const shuffled = [...availableWords].sort(() => Math.random() - 0.5);
        const selectedWords = shuffled.slice(0, Math.min(numQuestions, shuffled.length));

        // Generate questions
        const questions = selectedWords.map(word => this.generateQuestion(word, availableWords));

        return questions;
    },

    // Generate a single question
    generateQuestion(word, allWords) {
        const questionType = this.questionTypes[Math.floor(Math.random() * this.questionTypes.length)];
        let question = {};

        switch (questionType) {
            case 'definition':
                question = this.generateDefinitionQuestion(word, allWords);
                break;
            case 'synonym':
                question = this.generateSynonymQuestion(word, allWords);
                break;
            case 'antonym':
                question = this.generateAntonymQuestion(word, allWords);
                break;
            case 'example':
                question = this.generateExampleQuestion(word, allWords);
                break;
        }

        return question;
    },

    // Generate definition question
    generateDefinitionQuestion(word, allWords) {
        const otherWords = allWords.filter(w => w.word !== word.word);
        const wrongAnswers = this.getRandomItems(otherWords, 3).map(w => w.definition);
        
        const options = this.shuffleArray([word.definition, ...wrongAnswers]);

        return {
            question: `What is the definition of "${word.word}"?`,
            options: options,
            correctAnswer: word.definition,
            word: word.word
        };
    },

    // Generate synonym question
    generateSynonymQuestion(word, allWords) {
        const correctSynonym = word.synonyms[Math.floor(Math.random() * word.synonyms.length)];
        
        const otherWords = allWords.filter(w => w.word !== word.word);
        const wrongAnswers = [];
        
        while (wrongAnswers.length < 3) {
            const randomWord = otherWords[Math.floor(Math.random() * otherWords.length)];
            const randomSynonym = randomWord.synonyms[Math.floor(Math.random() * randomWord.synonyms.length)];
            if (!wrongAnswers.includes(randomSynonym) && randomSynonym !== correctSynonym) {
                wrongAnswers.push(randomSynonym);
            }
        }

        const options = this.shuffleArray([correctSynonym, ...wrongAnswers]);

        return {
            question: `Which word is a synonym of "${word.word}"?`,
            options: options,
            correctAnswer: correctSynonym,
            word: word.word
        };
    },

    // Generate antonym question
    generateAntonymQuestion(word, allWords) {
        const correctAntonym = word.antonyms[Math.floor(Math.random() * word.antonyms.length)];
        
        const otherWords = allWords.filter(w => w.word !== word.word);
        const wrongAnswers = [];
        
        while (wrongAnswers.length < 3) {
            const randomWord = otherWords[Math.floor(Math.random() * otherWords.length)];
            const randomAntonym = randomWord.antonyms[Math.floor(Math.random() * randomWord.antonyms.length)];
            if (!wrongAnswers.includes(randomAntonym) && randomAntonym !== correctAntonym) {
                wrongAnswers.push(randomAntonym);
            }
        }

        const options = this.shuffleArray([correctAntonym, ...wrongAnswers]);

        return {
            question: `Which word is an antonym of "${word.word}"?`,
            options: options,
            correctAnswer: correctAntonym,
            word: word.word
        };
    },

    // Generate example question
    generateExampleQuestion(word, allWords) {
        const otherWords = allWords.filter(w => w.word !== word.word);
        const wrongAnswers = this.getRandomItems(otherWords, 3).map(w => w.word);
        
        const options = this.shuffleArray([word.word, ...wrongAnswers]);

        // Create fill-in-the-blank from example
        const exampleWithBlank = word.example.replace(new RegExp(word.word, 'gi'), '_____');

        return {
            question: `Fill in the blank: "${exampleWithBlank}"`,
            options: options,
            correctAnswer: word.word,
            word: word.word
        };
    },

    // Helper: Get random items from array
    getRandomItems(array, count) {
        const shuffled = [...array].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, count);
    },

    // Helper: Shuffle array
    shuffleArray(array) {
        return [...array].sort(() => Math.random() - 0.5);
    },

    // Start quiz
    startQuiz() {
        this.currentQuiz = this.generateQuiz(this.selectedDifficulty, this.numQuestions);
        this.currentQuestionIndex = 0;
        this.score = 0;

        // Hide setup, show quiz
        document.getElementById('quiz-setup').style.display = 'none';
        document.getElementById('quiz-active').style.display = 'block';
        document.getElementById('quiz-results').style.display = 'none';

        // Display first question
        this.displayQuestion();
    },

    // Display current question
    displayQuestion() {
        const question = this.currentQuiz[this.currentQuestionIndex];

        // Update progress
        document.getElementById('current-question').textContent = this.currentQuestionIndex + 1;
        document.getElementById('total-questions').textContent = this.currentQuiz.length;
        document.getElementById('current-score').textContent = this.score;

        // Update question text
        document.querySelector('[data-testid="question-text"]').textContent = question.question;

        // Create options
        const optionsList = document.querySelector('[data-testid="options-list"]');
        optionsList.innerHTML = '';

        question.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option-btn';
            button.textContent = option;
            button.dataset.testid = `option-${index}`;
            button.addEventListener('click', () => this.selectAnswer(option, button));
            optionsList.appendChild(button);
        });
    },

    // Select answer
    selectAnswer(selectedAnswer, button) {
        const question = this.currentQuiz[this.currentQuestionIndex];
        const allButtons = document.querySelectorAll('.option-btn');

        // Disable all buttons
        allButtons.forEach(btn => btn.disabled = true);

        // Check if correct
        if (selectedAnswer === question.correctAnswer) {
            button.classList.add('correct');
            this.score++;
            showToast('Correct! ✅');
        } else {
            button.classList.add('incorrect');
            // Highlight correct answer
            allButtons.forEach(btn => {
                if (btn.textContent === question.correctAnswer) {
                    btn.classList.add('correct');
                }
            });
            showToast('Incorrect! ❌');
        }

        // Update score display
        document.getElementById('current-score').textContent = this.score;

        // Move to next question after delay
        setTimeout(() => {
            this.currentQuestionIndex++;
            if (this.currentQuestionIndex < this.currentQuiz.length) {
                this.displayQuestion();
            } else {
                this.showResults();
            }
        }, 1500);
    },

    // Show quiz results
    showResults() {
        const totalQuestions = this.currentQuiz.length;
        const percentage = Math.round((this.score / totalQuestions) * 100);

        // Hide quiz, show results
        document.getElementById('quiz-active').style.display = 'none';
        document.getElementById('quiz-results').style.display = 'block';

        // Update results
        document.getElementById('final-score').textContent = this.score;
        document.getElementById('correct-answers').textContent = `${this.score} / ${totalQuestions}`;
        document.getElementById('percentage').textContent = `${percentage}%`;

        // Feedback message
        let feedback = '';
        if (percentage >= 90) {
            feedback = 'Outstanding! You have an excellent vocabulary! 🌟';
        } else if (percentage >= 70) {
            feedback = 'Great job! You\'re doing really well! 👏';
        } else if (percentage >= 50) {
            feedback = 'Good effort! Keep practicing to improve! 💪';
        } else {
            feedback = 'Keep learning! Practice makes perfect! 📚';
        }

        document.getElementById('feedback-message').textContent = feedback;

        // Save quiz result
        StorageManager.addQuizResult({
            difficulty: this.selectedDifficulty,
            totalQuestions: totalQuestions,
            score: this.score,
            percentage: percentage
        });
    },

    // Quit quiz
    quitQuiz() {
        if (confirm('Are you sure you want to quit the quiz?')) {
            this.resetQuiz();
        }
    },

    // Reset quiz
    resetQuiz() {
        document.getElementById('quiz-setup').style.display = 'block';
        document.getElementById('quiz-active').style.display = 'none';
        document.getElementById('quiz-results').style.display = 'none';
        this.currentQuiz = null;
        this.currentQuestionIndex = 0;
        this.score = 0;
    },

    // Initialize
    init() {
        // Difficulty selector
        document.querySelectorAll('.difficulty-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.difficulty-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.selectedDifficulty = e.target.dataset.difficulty;
            });
        });

        // Number of questions
        document.getElementById('num-questions').addEventListener('change', (e) => {
            this.numQuestions = parseInt(e.target.value);
        });

        // Start quiz button
        document.getElementById('start-quiz-btn').addEventListener('click', () => {
            this.startQuiz();
        });

        // Quit quiz button
        document.getElementById('quit-quiz-btn').addEventListener('click', () => {
            this.quitQuiz();
        });

        // New quiz button
        document.getElementById('new-quiz-btn').addEventListener('click', () => {
            this.resetQuiz();
        });
    }
};