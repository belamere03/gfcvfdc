// LocalStorage Manager
const StorageManager = {
    // Keys
    KEYS: {
        LEARNED_WORDS: 'vocab_learned_words',
        QUIZ_HISTORY: 'vocab_quiz_history',
        STREAK: 'vocab_streak',
        LAST_VISIT: 'vocab_last_visit',
        CURRENT_WORD_INDEX: 'vocab_current_word_index'
    },

    // Get learned words
    getLearnedWords() {
        const data = localStorage.getItem(this.KEYS.LEARNED_WORDS);
        return data ? JSON.parse(data) : [];
    },

    // Add learned word
    addLearnedWord(word) {
        const learned = this.getLearnedWords();
        
        // Check if word already exists
        const exists = learned.some(w => w.word === word.word);
        if (!exists) {
            learned.push({
                ...word,
                learnedDate: new Date().toISOString()
            });
            localStorage.setItem(this.KEYS.LEARNED_WORDS, JSON.stringify(learned));
            return true;
        }
        return false;
    },

    // Check if word is learned
    isWordLearned(word) {
        const learned = this.getLearnedWords();
        return learned.some(w => w.word === word);
    },

    // Get quiz history
    getQuizHistory() {
        const data = localStorage.getItem(this.KEYS.QUIZ_HISTORY);
        return data ? JSON.parse(data) : [];
    },

    // Add quiz result
    addQuizResult(result) {
        const history = this.getQuizHistory();
        history.unshift({
            ...result,
            date: new Date().toISOString()
        });
        
        // Keep only last 50 quiz results
        if (history.length > 50) {
            history.pop();
        }
        
        localStorage.setItem(this.KEYS.QUIZ_HISTORY, JSON.stringify(history));
    },

    // Get streak data
    getStreak() {
        const data = localStorage.getItem(this.KEYS.STREAK);
        return data ? JSON.parse(data) : { count: 0, lastDate: null };
    },

    // Update streak
    updateStreak() {
        const streak = this.getStreak();
        const today = new Date().toDateString();
        const lastVisit = streak.lastDate ? new Date(streak.lastDate).toDateString() : null;
        
        if (lastVisit === today) {
            // Already visited today
            return streak.count;
        }
        
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toDateString();
        
        if (lastVisit === yesterdayStr) {
            // Consecutive day
            streak.count++;
        } else if (lastVisit !== today) {
            // Streak broken
            streak.count = 1;
        }
        
        streak.lastDate = new Date().toISOString();
        localStorage.setItem(this.KEYS.STREAK, JSON.stringify(streak));
        return streak.count;
    },

    // Get current word index
    getCurrentWordIndex() {
        const data = localStorage.getItem(this.KEYS.CURRENT_WORD_INDEX);
        return data ? parseInt(data) : 0;
    },

    // Set current word index
    setCurrentWordIndex(index) {
        localStorage.setItem(this.KEYS.CURRENT_WORD_INDEX, index.toString());
    },

    // Get statistics
    getStatistics() {
        const learned = this.getLearnedWords();
        const quizHistory = this.getQuizHistory();
        const streak = this.getStreak();
        
        let totalScore = 0;
        let totalQuestions = 0;
        
        quizHistory.forEach(quiz => {
            totalScore += quiz.score;
            totalQuestions += quiz.totalQuestions;
        });
        
        const averageScore = quizHistory.length > 0 
            ? Math.round((totalScore / totalQuestions) * 100) 
            : 0;
        
        return {
            totalLearned: learned.length,
            streak: streak.count,
            quizzesTaken: quizHistory.length,
            averageScore: averageScore
        };
    },

    // Reset all data
    resetAll() {
        Object.values(this.KEYS).forEach(key => {
            localStorage.removeItem(key);
        });
    },

    // Search learned words
    searchLearnedWords(query, difficulty = 'all') {
        let words = this.getLearnedWords();
        
        // Filter by difficulty
        if (difficulty !== 'all') {
            words = words.filter(w => w.difficulty === difficulty);
        }
        
        // Filter by search query
        if (query) {
            const lowerQuery = query.toLowerCase();
            words = words.filter(w => 
                w.word.toLowerCase().includes(lowerQuery) ||
                w.definition.toLowerCase().includes(lowerQuery)
            );
        }
        
        return words;
    }
};