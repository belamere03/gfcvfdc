// Word of the Day Manager
const WordOfDayManager = {
    // Get word of the day based on date
    getWordOfDay() {
        // Use stored index or calculate based on date
        const storedIndex = StorageManager.getCurrentWordIndex();
        const word = WORDS_DATABASE[storedIndex % WORDS_DATABASE.length];
        return word;
    },

    // Get next word
    getNextWord() {
        const currentIndex = StorageManager.getCurrentWordIndex();
        const nextIndex = (currentIndex + 1) % WORDS_DATABASE.length;
        StorageManager.setCurrentWordIndex(nextIndex);
        return WORDS_DATABASE[nextIndex];
    },

    // Display word on UI
    displayWord(word) {
        // Update word title and pronunciation
        document.querySelector('[data-testid="word-title"]').textContent = word.word;
        document.querySelector('[data-testid="word-pronunciation"]').textContent = word.pronunciation;
        
        // Update word type
        const typeElement = document.querySelector('[data-testid="word-type"]');
        typeElement.textContent = word.type;
        
        // Update difficulty
        const difficultyElement = document.querySelector('[data-testid="word-difficulty"]');
        difficultyElement.textContent = word.difficulty.toUpperCase();
        difficultyElement.className = `word-difficulty ${word.difficulty}`;
        
        // Update definition
        document.querySelector('[data-testid="word-definition"]').textContent = word.definition;
        
        // Update example
        document.querySelector('[data-testid="word-example"]').textContent = word.example;
        
        // Update synonyms
        const synonymsContainer = document.querySelector('[data-testid="word-synonyms"]');
        synonymsContainer.innerHTML = '';
        word.synonyms.forEach(syn => {
            const tag = document.createElement('span');
            tag.className = 'tag';
            tag.textContent = syn;
            synonymsContainer.appendChild(tag);
        });
        
        // Update antonyms
        const antonymsContainer = document.querySelector('[data-testid="word-antonyms"]');
        antonymsContainer.innerHTML = '';
        word.antonyms.forEach(ant => {
            const tag = document.createElement('span');
            tag.className = 'tag';
            tag.textContent = ant;
            antonymsContainer.appendChild(tag);
        });
        
        // Update button state
        const markLearnedBtn = document.getElementById('mark-learned-btn');
        if (StorageManager.isWordLearned(word.word)) {
            markLearnedBtn.textContent = '✓ Already Learned';
            markLearnedBtn.disabled = true;
        } else {
            markLearnedBtn.textContent = '✓ Mark as Learned';
            markLearnedBtn.disabled = false;
        }
    },

    // Mark word as learned
    markAsLearned() {
        const word = this.getWordOfDay();
        const added = StorageManager.addLearnedWord(word);
        
        if (added) {
            this.displayWord(word);
            showToast('Word marked as learned! 🎉');
            
            // Update streak
            StorageManager.updateStreak();
        } else {
            showToast('This word is already in your learned list.');
        }
    },

    // Initialize
    init() {
        // Update streak on load
        StorageManager.updateStreak();
        
        // Display initial word
        const word = this.getWordOfDay();
        this.displayWord(word);
        
        // Event listeners
        document.getElementById('mark-learned-btn').addEventListener('click', () => {
            this.markAsLearned();
        });
        
        document.getElementById('next-word-btn').addEventListener('click', () => {
            const nextWord = this.getNextWord();
            this.displayWord(nextWord);
        });
    }
};