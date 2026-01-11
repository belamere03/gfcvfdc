// Main App Controller

// Toast notification
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Tab Navigation
function initTabs() {
    const tabs = document.querySelectorAll('.nav-tab');
    const contents = document.querySelectorAll('.tab-content');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs and contents
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab
            tab.classList.add('active');
            
            // Show corresponding content
            const tabName = tab.dataset.tab;
            const content = document.getElementById(tabName);
            content.classList.add('active');
            
            // Update specific sections when switching tabs
            if (tabName === 'progress') {
                updateProgressSection();
            } else if (tabName === 'learned') {
                updateLearnedWordsSection();
            }
        });
    });
}

// Update Progress Section
function updateProgressSection() {
    const stats = StorageManager.getStatistics();
    
    // Update stat cards
    document.querySelector('[data-testid="total-learned"]').textContent = stats.totalLearned;
    document.querySelector('[data-testid="current-streak"]').textContent = stats.streak;
    document.querySelector('[data-testid="quizzes-taken"]').textContent = stats.quizzesTaken;
    document.querySelector('[data-testid="average-score"]').textContent = `${stats.averageScore}%`;
    
    // Update quiz history
    const quizHistory = StorageManager.getQuizHistory();
    const historyList = document.querySelector('[data-testid="quiz-history-list"]');
    
    if (quizHistory.length === 0) {
        historyList.innerHTML = '<p class="empty-state">No quizzes taken yet. Start a quiz to see your history!</p>';
    } else {
        historyList.innerHTML = '';
        quizHistory.slice(0, 10).forEach(quiz => {
            const item = document.createElement('div');
            item.className = 'quiz-history-item';
            
            const date = new Date(quiz.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
            });
            
            item.innerHTML = `
                <div class="quiz-info">
                    <div class="quiz-date">${date}</div>
                    <div class="quiz-details">${quiz.difficulty.toUpperCase()} - ${quiz.totalQuestions} questions</div>
                </div>
                <div class="quiz-score-badge">${quiz.percentage}%</div>
            `;
            
            historyList.appendChild(item);
        });
    }
}

// Update Learned Words Section
function updateLearnedWordsSection(searchQuery = '', difficulty = 'all') {
    const words = StorageManager.searchLearnedWords(searchQuery, difficulty);
    const wordsList = document.querySelector('[data-testid="learned-words-list"]');
    
    if (words.length === 0) {
        if (searchQuery || difficulty !== 'all') {
            wordsList.innerHTML = '<p class="empty-state">No words found matching your filters.</p>';
        } else {
            wordsList.innerHTML = '<p class="empty-state">No words learned yet. Start with today\'s Word of the Day!</p>';
        }
    } else {
        wordsList.innerHTML = '';
        words.forEach(word => {
            const card = document.createElement('div');
            card.className = 'learned-word-card';
            card.dataset.testid = `learned-word-${word.word}`;
            
            card.innerHTML = `
                <div class="learned-word-title">${word.word}</div>
                <div class="learned-word-type">${word.type} • ${word.difficulty}</div>
                <div class="learned-word-definition">${word.definition}</div>
            `;
            
            wordsList.appendChild(card);
        });
    }
}

// Reset Progress
function resetProgress() {
    if (confirm('Are you sure you want to reset all your progress? This cannot be undone.')) {
        StorageManager.resetAll();
        showToast('All progress has been reset.');
        
        // Refresh all sections
        updateProgressSection();
        updateLearnedWordsSection();
        WordOfDayManager.init();
    }
}

// Initialize App
function initApp() {
    // Initialize tab navigation
    initTabs();
    
    // Initialize Word of the Day
    WordOfDayManager.init();
    
    // Initialize Quiz
    QuizManager.init();
    
    // Initialize Progress section
    updateProgressSection();
    
    // Search and filter for learned words
    document.getElementById('search-learned').addEventListener('input', (e) => {
        const query = e.target.value;
        const difficulty = document.getElementById('filter-difficulty').value;
        updateLearnedWordsSection(query, difficulty);
    });
    
    document.getElementById('filter-difficulty').addEventListener('change', (e) => {
        const difficulty = e.target.value;
        const query = document.getElementById('search-learned').value;
        updateLearnedWordsSection(query, difficulty);
    });
    
    // Reset progress button
    document.getElementById('reset-progress-btn').addEventListener('click', () => {
        resetProgress();
    });
    
    // Show welcome message
    const streak = StorageManager.getStreak();
    if (streak.count > 0) {
        showToast(`Welcome back! 🔥 ${streak.count} day streak!`);
    } else {
        showToast('Welcome to Vocabulary Builder! 📚');
    }
}

// Start app when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}