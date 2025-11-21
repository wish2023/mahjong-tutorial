import { TILES } from '../../data/tiles.js';

/**
 * PracticeModeManager handles all practice mode functionality
 * including hand generation, validation, scoring, and UI management
 */
export class PracticeModeManager {
    constructor(tileRenderer) {
        this.tileRenderer = tileRenderer;
        this.practiceHands = [];
        this.currentPracticeIndex = 0;
        this.practiceScore = { correct: 0, total: 0 };

        // DOM elements - will be set during initialization
        this.elements = {
            practiceHand: null,
            questionNumber: null,
            questionsRemaining: null,
            practiceFeedback: null,
            nextPractice: null,
            yesBtn: null,
            noBtn: null,
            hintBtn: null
        };
    }

    /**
     * Initialize practice mode with DOM elements and event handlers
     */
    initialize() {
        this.initializeDOMElements();
        this.generatePracticeHands();
        this.loadPracticeHand(0);
        this.setupEventHandlers();
    }

    /**
     * Get references to DOM elements
     */
    initializeDOMElements() {
        this.elements = {
            practiceHand: document.getElementById('practice-hand'),
            questionNumber: document.getElementById('question-number'),
            questionsRemaining: document.getElementById('questions-remaining'),
            practiceFeedback: document.getElementById('practice-feedback'),
            nextPractice: document.getElementById('next-practice'),
            yesBtn: document.querySelector('.yes-btn'),
            noBtn: document.querySelector('.no-btn'),
            hintBtn: document.querySelector('.hint-btn')
        };
    }

    /**
     * Set up event handlers for practice mode buttons
     */
    setupEventHandlers() {
        if (this.elements.yesBtn) {
            this.elements.yesBtn.addEventListener('click', () => this.checkAnswer(true));
        }
        if (this.elements.noBtn) {
            this.elements.noBtn.addEventListener('click', () => this.checkAnswer(false));
        }
        if (this.elements.hintBtn) {
            this.elements.hintBtn.addEventListener('click', () => this.showHint());
        }
        if (this.elements.nextPractice) {
            this.elements.nextPractice.addEventListener('click', () => this.nextPracticeHand());
        }
    }

    /**
     * Generate a winning hand with various patterns
     * @returns {object} - Hand data with isWinning: true
     */
    generateWinningHand() {
        const hand = [];
        const suits = ['bamboo', 'circle', 'character'];
        const winds = ['East', 'South', 'West', 'North'];
        const dragons = ['Red', 'Green', 'White'];

        // Generate a simple winning hand: 4 sets + 1 pair
        const handType = Math.floor(Math.random() * 5);

        if (handType === 0) {
            // All Chows (sequences) with random suits and positions
            const suit1 = suits[Math.floor(Math.random() * 3)];
            const suit2 = suits[Math.floor(Math.random() * 3)];
            hand.push({ type: 'chow', suit: suit1, start: Math.floor(Math.random() * 7) + 1 });
            hand.push({ type: 'chow', suit: suit1, start: Math.floor(Math.random() * 7) + 1 });
            hand.push({ type: 'chow', suit: suit2, start: Math.floor(Math.random() * 7) + 1 });
            hand.push({ type: 'chow', suit: suit2, start: Math.floor(Math.random() * 7) + 1 });
            hand.push({ type: 'pair', suit: suits[Math.floor(Math.random() * 3)], value: Math.floor(Math.random() * 9) + 1 });
        } else if (handType === 1) {
            // Mix of Chows and Pongs
            const suit1 = suits[Math.floor(Math.random() * 3)];
            const suit2 = suits[Math.floor(Math.random() * 3)];
            hand.push({ type: 'chow', suit: suit1, start: Math.floor(Math.random() * 7) + 1 });
            hand.push({ type: 'pong', suit: suit2, value: Math.floor(Math.random() * 9) + 1 });
            hand.push({ type: 'chow', suit: suits[Math.floor(Math.random() * 3)], start: Math.floor(Math.random() * 7) + 1 });
            hand.push({ type: 'pong', suit: 'dragon', value: dragons[Math.floor(Math.random() * 3)] });
            hand.push({ type: 'pair', suit: 'wind', value: winds[Math.floor(Math.random() * 4)] });
        } else if (handType === 2) {
            // All Pongs
            hand.push({ type: 'pong', suit: suits[0], value: Math.floor(Math.random() * 9) + 1 });
            hand.push({ type: 'pong', suit: suits[1], value: Math.floor(Math.random() * 9) + 1 });
            hand.push({ type: 'pong', suit: suits[2], value: Math.floor(Math.random() * 9) + 1 });
            hand.push({ type: 'pong', suit: 'dragon', value: dragons[Math.floor(Math.random() * 3)] });
            hand.push({ type: 'pair', suit: 'wind', value: winds[Math.floor(Math.random() * 4)] });
        } else if (handType === 3) {
            // Honor tiles heavy
            hand.push({ type: 'pong', suit: 'wind', value: winds[Math.floor(Math.random() * 4)] });
            hand.push({ type: 'pong', suit: 'dragon', value: dragons[Math.floor(Math.random() * 3)] });
            hand.push({ type: 'chow', suit: suits[Math.floor(Math.random() * 3)], start: Math.floor(Math.random() * 7) + 1 });
            hand.push({ type: 'chow', suit: suits[Math.floor(Math.random() * 3)], start: Math.floor(Math.random() * 7) + 1 });
            hand.push({ type: 'pair', suit: 'dragon', value: dragons[Math.floor(Math.random() * 3)] });
        } else {
            // Mixed with Kong
            hand.push({ type: 'kong', suit: suits[Math.floor(Math.random() * 3)], value: Math.floor(Math.random() * 9) + 1 });
            hand.push({ type: 'chow', suit: suits[Math.floor(Math.random() * 3)], start: Math.floor(Math.random() * 7) + 1 });
            hand.push({ type: 'pong', suit: suits[Math.floor(Math.random() * 3)], value: Math.floor(Math.random() * 9) + 1 });
            hand.push({ type: 'pair', suit: suits[Math.floor(Math.random() * 3)], value: Math.floor(Math.random() * 9) + 1 });
        }

        return { hand, isWinning: true };
    }

    /**
     * Generate a non-winning hand with helpful hints
     * @returns {object} - Hand data with isWinning: false and hint
     */
    generateNonWinningHand() {
        const hand = [];
        const handType = Math.floor(Math.random() * 5);

        if (handType === 0) {
            // Missing one tile to complete a sequence
            hand.push({ type: 'chow', suit: 'bamboo', start: 1 });
            hand.push({ type: 'chow', suit: 'circle', start: 3 });
            hand.push({ type: 'pong', suit: 'character', value: 5 });
            hand.push({ type: 'incomplete', suit: 'bamboo', values: [7, 8] }); // Missing 9
            hand.push({ type: 'pair', suit: 'dragon', value: 'White' });
            return { hand, isWinning: false, hint: 'This hand needs one more tile to complete a sequence!' };
        } else if (handType === 1) {
            // Missing a pair - has 4 sets but no eye
            hand.push({ type: 'chow', suit: 'circle', start: 2 });
            hand.push({ type: 'chow', suit: 'character', start: 4 });
            hand.push({ type: 'pong', suit: 'bamboo', value: 8 });
            hand.push({ type: 'pong', suit: 'wind', value: 'North' });
            hand.push({ type: 'incomplete', suit: 'dragon', values: ['Red'] }); // Only one tile
            return { hand, isWinning: false, hint: 'Remember, you need a pair (2 identical tiles) to win!' };
        } else if (handType === 2) {
            // Too many tiles in one set
            hand.push({ type: 'chow', suit: 'bamboo', start: 3 });
            hand.push({ type: 'chow', suit: 'circle', start: 5 });
            hand.push({ type: 'incomplete', suit: 'character', values: [2, 2] }); // Only 2 tiles
            hand.push({ type: 'pong', suit: 'wind', value: 'South' });
            hand.push({ type: 'pair', suit: 'dragon', value: 'Green' });
            return { hand, isWinning: false, hint: 'Count the tiles in each set - one set is incomplete!' };
        } else if (handType === 3) {
            // Random tiles that don't form proper sets
            hand.push({ type: 'chow', suit: 'bamboo', start: 1 });
            hand.push({ type: 'pong', suit: 'circle', value: 9 });
            hand.push({ type: 'incomplete', suit: 'character', values: [3, 5, 7] }); // Non-consecutive
            hand.push({ type: 'pair', suit: 'wind', value: 'West' });
            hand.push({ type: 'incomplete', suit: 'dragon', values: ['Red'] });
            return { hand, isWinning: false, hint: 'Some tiles don\'t form valid sets (sequences or triplets)!' };
        } else {
            // Almost there but one tile short overall
            hand.push({ type: 'chow', suit: 'circle', start: 6 });
            hand.push({ type: 'pong', suit: 'bamboo', value: 4 });
            hand.push({ type: 'chow', suit: 'character', start: 2 });
            hand.push({ type: 'incomplete', suit: 'wind', values: ['East', 'East'] }); // Only 2 tiles
            hand.push({ type: 'incomplete', suit: 'dragon', values: ['White'] });
            return { hand, isWinning: false, hint: 'This hand doesn\'t have enough tiles for a complete winning structure!' };
        }
    }

    /**
     * Convert hand structure to array of individual tiles
     * @param {object} handData - Hand data with structured sets
     * @returns {Array} - Array of individual tiles
     */
    convertHandToTiles(handData) {
        const tiles = [];

        handData.hand.forEach(set => {
            if (set.type === 'chow') {
                for (let i = 0; i < 3; i++) {
                    tiles.push({ suit: set.suit, value: set.start + i });
                }
            } else if (set.type === 'pong') {
                for (let i = 0; i < 3; i++) {
                    tiles.push({ suit: set.suit, value: set.value });
                }
            } else if (set.type === 'kong') {
                for (let i = 0; i < 4; i++) {
                    tiles.push({ suit: set.suit, value: set.value });
                }
            } else if (set.type === 'pair') {
                for (let i = 0; i < 2; i++) {
                    tiles.push({ suit: set.suit, value: set.value });
                }
            } else if (set.type === 'incomplete') {
                set.values.forEach(value => {
                    tiles.push({ suit: set.suit, value: value });
                });
            }
        });

        return tiles;
    }

    /**
     * Generate all practice hands (mix of winning and non-winning)
     */
    generatePracticeHands() {
        this.practiceHands = [];

        // Generate 5 winning hands
        for (let i = 0; i < 5; i++) {
            this.practiceHands.push(this.generateWinningHand());
        }

        // Generate 5 non-winning hands
        for (let i = 0; i < 5; i++) {
            this.practiceHands.push(this.generateNonWinningHand());
        }

        // Shuffle the hands
        this.practiceHands = this.shuffleArray(this.practiceHands);
    }

    /**
     * Shuffle array utility function
     * @param {Array} array - Array to shuffle
     * @returns {Array} - Shuffled array
     */
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    /**
     * Load a specific practice hand for display
     * @param {number} index - Index of hand to load
     */
    loadPracticeHand(index) {
        if (!this.practiceHands[index] || !this.elements.practiceHand) return;

        const handData = this.practiceHands[index];
        const tiles = this.convertHandToTiles(handData);

        this.tileRenderer.renderHandTiles(this.elements.practiceHand, tiles);

        // Update progress display
        this.updateProgressDisplay();

        // Reset feedback
        if (this.elements.practiceFeedback) {
            this.elements.practiceFeedback.style.display = 'none';
            this.elements.practiceFeedback.className = 'practice-feedback';
        }

        // Hide next button, show answer buttons
        if (this.elements.nextPractice) {
            this.elements.nextPractice.style.display = 'none';
        }

        this.showAnswerButtons();
    }

    /**
     * Update progress display text
     */
    updateProgressDisplay() {
        const questionNumber = this.currentPracticeIndex + 1;
        const totalQuestions = this.practiceHands.length;
        const questionsRemaining = totalQuestions - questionNumber;

        if (this.elements.questionNumber) {
            this.elements.questionNumber.textContent = `Question ${questionNumber} of ${totalQuestions}`;
        }

        if (this.elements.questionsRemaining) {
            if (questionsRemaining === 0) {
                this.elements.questionsRemaining.textContent = 'Last question!';
            } else if (questionsRemaining === 1) {
                this.elements.questionsRemaining.textContent = '1 question remaining';
            } else {
                this.elements.questionsRemaining.textContent = `${questionsRemaining} questions remaining`;
            }
        }
    }

    /**
     * Show answer buttons (Yes/No/Hint)
     */
    showAnswerButtons() {
        if (this.elements.yesBtn) this.elements.yesBtn.style.display = 'inline-block';
        if (this.elements.noBtn) this.elements.noBtn.style.display = 'inline-block';
        if (this.elements.hintBtn) this.elements.hintBtn.style.display = 'inline-block';
    }

    /**
     * Hide answer buttons
     */
    hideAnswerButtons() {
        if (this.elements.yesBtn) this.elements.yesBtn.style.display = 'none';
        if (this.elements.noBtn) this.elements.noBtn.style.display = 'none';
        if (this.elements.hintBtn) this.elements.hintBtn.style.display = 'none';
    }

    /**
     * Check user's answer and provide feedback
     * @param {boolean} userAnswer - User's answer (true for winning, false for not winning)
     */
    checkAnswer(userAnswer) {
        const handData = this.practiceHands[this.currentPracticeIndex];
        const isCorrect = userAnswer === handData.isWinning;

        this.practiceScore.total++;
        if (isCorrect) {
            this.practiceScore.correct++;
        }

        this.showFeedback(isCorrect, handData);
        this.hideAnswerButtons();

        if (this.elements.nextPractice) {
            this.elements.nextPractice.style.display = 'inline-block';
        }
    }

    /**
     * Display feedback for user's answer
     * @param {boolean} isCorrect - Whether the answer was correct
     * @param {object} handData - The hand data for context
     */
    showFeedback(isCorrect, handData) {
        if (!this.elements.practiceFeedback) return;

        this.elements.practiceFeedback.style.display = 'block';

        if (isCorrect) {
            this.elements.practiceFeedback.className = 'practice-feedback feedback-correct';
            this.elements.practiceFeedback.innerHTML = `
                ✓ Correct! ${handData.isWinning ? 'This is indeed a winning hand!' : 'This hand is not complete yet.'}
                <br><small>Score: ${this.practiceScore.correct}/${this.practiceScore.total}</small>
            `;
        } else {
            this.elements.practiceFeedback.className = 'practice-feedback feedback-incorrect';
            this.elements.practiceFeedback.innerHTML = `
                ✗ Not quite. ${handData.isWinning ? 'This is actually a winning hand!' : 'This hand is missing a tile to complete.'}
                ${handData.hint ? '<br>' + handData.hint : ''}
                <br><small>Score: ${this.practiceScore.correct}/${this.practiceScore.total}</small>
            `;
        }
    }

    /**
     * Show hint for current hand
     */
    showHint() {
        const handData = this.practiceHands[this.currentPracticeIndex];

        if (!this.elements.practiceFeedback) return;

        this.elements.practiceFeedback.style.display = 'block';
        this.elements.practiceFeedback.className = 'practice-feedback feedback-hint';

        if (handData.isWinning) {
            this.elements.practiceFeedback.innerHTML = `
                💡 Hint: Try to identify the four sets (Chows or Pongs) and the pair in this hand.
                Remember: A winning hand has 4 sets + 1 pair (14 tiles total).
            `;
        } else {
            this.elements.practiceFeedback.innerHTML = `
                💡 Hint: ${handData.hint || 'Check if all sets are complete. Count the tiles carefully!'}
            `;
        }
    }

    /**
     * Move to next practice hand or end session
     */
    nextPracticeHand() {
        this.currentPracticeIndex++;

        if (this.currentPracticeIndex >= this.practiceHands.length) {
            // End of practice session
            this.showFinalResults();
        } else {
            this.loadPracticeHand(this.currentPracticeIndex);
        }
    }

    /**
     * Show final practice results
     */
    showFinalResults() {
        if (!this.elements.practiceFeedback || !this.elements.nextPractice) return;

        this.elements.practiceFeedback.style.display = 'block';
        this.elements.practiceFeedback.className = 'practice-feedback feedback-correct';
        this.elements.practiceFeedback.innerHTML = `
            <h3>Practice Complete!</h3>
            <p>Final Score: ${this.practiceScore.correct}/${this.practiceScore.total} (${Math.round(this.practiceScore.correct/this.practiceScore.total*100)}%)</p>
            <button class="btn" onclick="window.practiceManager.resetPractice()">Start New Practice</button>
        `;
        this.elements.nextPractice.style.display = 'none';
    }

    /**
     * Reset practice session
     */
    resetPractice() {
        this.currentPracticeIndex = 0;
        this.practiceScore = { correct: 0, total: 0 };
        this.generatePracticeHands();
        this.loadPracticeHand(0);
    }
}