/**
 * ScoreCalculator manages Singapore Mahjong scoring system
 * Handles fan calculation, score computation, and interactive calculator UI
 */
export class ScoreCalculator {
    constructor(tileRenderer) {
        this.tileRenderer = tileRenderer;
        this.baseScore = 2;

        // DOM elements for interactive calculator
        this.elements = {
            fanSlider: null,
            fanDisplay: null,
            doublingText: null,
            finalScoreBig: null,
            calcExplanation: null
        };

        // Fan values for different patterns
        this.fanValues = {
            'All Chows': 1,
            'Self-Draw': 1,
            'All Pongs': 2,
            'Pure One Suit': 3,
            'All Honors': 3,
            'Mixed One Suit': 1,
            'Seven Pairs': 2,
            'All Terminals': 4,
            'Little Dragons': 2,
            'Big Dragons': 4,
            'Little Winds': 2,
            'Big Winds': 4
        };
    }

    /**
     * Initialize the interactive score calculator
     */
    initialize() {
        this.initializeDOMElements();
        this.setupEventHandlers();
        this.renderScoringExamples();
        this.updateCalculator(); // Initial calculation
    }

    /**
     * Get references to calculator DOM elements
     */
    initializeDOMElements() {
        this.elements = {
            fanSlider: document.getElementById('fan-slider'),
            fanDisplay: document.getElementById('fan-display'),
            doublingText: document.getElementById('doubling-text'),
            finalScoreBig: document.getElementById('final-score-big'),
            calcExplanation: document.getElementById('calc-explanation')
        };
    }

    /**
     * Set up event handlers for the calculator
     */
    setupEventHandlers() {
        if (this.elements.fanSlider) {
            this.elements.fanSlider.addEventListener('input', () => this.updateCalculator());
        }
    }

    /**
     * Calculate points based on fan count
     * @param {number} fans - Number of fans
     * @returns {number} - Total points
     */
    calculateScore(fans) {
        return this.baseScore * Math.pow(2, fans);
    }

    /**
     * Calculate fan value from hand patterns
     * @param {Array} patterns - Array of pattern names
     * @returns {number} - Total fan value
     */
    calculateFanValue(patterns) {
        return patterns.reduce((total, pattern) => {
            return total + (this.fanValues[pattern] || 0);
        }, 0);
    }

    /**
     * Get fan information for a specific pattern
     * @param {string} pattern - Pattern name
     * @returns {object} - Fan info with description and value
     */
    getFanInfo(pattern) {
        const descriptions = {
            'All Chows': {
                value: 1,
                description: 'Hand contains only sequences (no triplets)',
                example: 'All sets are Chows like 1-2-3, 4-5-6'
            },
            'Self-Draw': {
                value: 1,
                description: 'Won by drawing the winning tile yourself',
                example: 'You drew your winning tile from the wall'
            },
            'All Pongs': {
                value: 2,
                description: 'Hand contains only triplets (no sequences)',
                example: 'All sets are Pongs/Kongs like 3-3-3, 8-8-8-8'
            },
            'Pure One Suit': {
                value: 3,
                description: 'All tiles from the same numbered suit',
                example: 'Only Bamboo tiles, or only Circle tiles'
            },
            'All Honors': {
                value: 3,
                description: 'Hand contains only Wind and Dragon tiles',
                example: 'Only East, South, West, North, Red, Green, White'
            },
            'Mixed One Suit': {
                value: 1,
                description: 'One numbered suit plus honor tiles',
                example: 'Only Bamboo tiles plus some Wind/Dragon tiles'
            }
        };

        return descriptions[pattern] || {
            value: 0,
            description: 'Unknown pattern',
            example: ''
        };
    }

    /**
     * Update the interactive calculator display
     */
    updateCalculator() {
        if (!this.elements.fanSlider) return;

        const fans = parseInt(this.elements.fanSlider.value);

        // Update fan display
        this.updateFanDisplay(fans);

        // Update doubling text
        this.updateDoublingText(fans);

        // Calculate and display score
        const finalScore = this.calculateScore(fans);
        if (this.elements.finalScoreBig) {
            this.elements.finalScoreBig.textContent = finalScore;
        }

        // Update explanation
        this.updateCalculationExplanation(fans, finalScore);
    }

    /**
     * Update fan display text
     * @param {number} fans - Number of fans
     */
    updateFanDisplay(fans) {
        if (!this.elements.fanDisplay) return;

        if (fans === 0) {
            this.elements.fanDisplay.textContent = '0 Fans';
        } else if (fans === 1) {
            this.elements.fanDisplay.textContent = '1 Fan';
        } else {
            this.elements.fanDisplay.textContent = `${fans} Fans`;
        }
    }

    /**
     * Update doubling text
     * @param {number} fans - Number of fans
     */
    updateDoublingText(fans) {
        if (!this.elements.doublingText) return;

        if (fans === 0) {
            this.elements.doublingText.textContent = '0 times (no fans)';
        } else if (fans === 1) {
            this.elements.doublingText.textContent = '1 time';
        } else {
            this.elements.doublingText.textContent = `${fans} times`;
        }
    }

    /**
     * Update calculation explanation text
     * @param {number} fans - Number of fans
     * @param {number} finalScore - Calculated final score
     */
    updateCalculationExplanation(fans, finalScore) {
        if (!this.elements.calcExplanation) return;

        if (fans === 0) {
            this.elements.calcExplanation.innerHTML =
                `With <strong>0 fans</strong>, you get the base score only: <strong>${finalScore} points</strong>`;
        } else if (fans === 1) {
            this.elements.calcExplanation.innerHTML =
                `With <strong>1 fan</strong>, you double your base score once: 2 × 2 = <strong>${finalScore} points</strong>`;
        } else {
            const calculation = Array(fans).fill('2').join(' × ');
            this.elements.calcExplanation.innerHTML =
                `With <strong>${fans} fans</strong>, you double ${fans} times: ${calculation} = <strong>${finalScore} points</strong>`;
        }
    }

    /**
     * Render scoring examples with tiles
     */
    renderScoringExamples() {
        if (!this.tileRenderer) return;

        // Example 1: All Chows (1 fan)
        const example1 = document.getElementById('score-example-1');
        if (example1) {
            const chowHand = [
                { suit: 'bamboo', value: 1 }, { suit: 'bamboo', value: 2 }, { suit: 'bamboo', value: 3 },
                { suit: 'circle', value: 4 }, { suit: 'circle', value: 5 }, { suit: 'circle', value: 6 },
                { suit: 'character', value: 2 }, { suit: 'character', value: 3 }, { suit: 'character', value: 4 },
                { suit: 'bamboo', value: 7 }, { suit: 'bamboo', value: 8 }, { suit: 'bamboo', value: 9 },
                { suit: 'circle', value: 2 }, { suit: 'circle', value: 2 }
            ];
            this.tileRenderer.renderHandTiles(example1, chowHand);
        }

        // Example 2: All Pongs (2 fans)
        const example2 = document.getElementById('score-example-2');
        if (example2) {
            const pongHand = [
                { suit: 'bamboo', value: 3 }, { suit: 'bamboo', value: 3 }, { suit: 'bamboo', value: 3 },
                { suit: 'circle', value: 6 }, { suit: 'circle', value: 6 }, { suit: 'circle', value: 6 },
                { suit: 'character', value: 8 }, { suit: 'character', value: 8 }, { suit: 'character', value: 8 },
                { suit: 'dragon', value: 'Red' }, { suit: 'dragon', value: 'Red' }, { suit: 'dragon', value: 'Red' },
                { suit: 'wind', value: 'East' }, { suit: 'wind', value: 'East' }
            ];
            this.tileRenderer.renderHandTiles(example2, pongHand);
        }

        // Example 3: Pure One Suit (3 fans)
        const example3 = document.getElementById('score-example-3');
        if (example3) {
            const pureHand = [
                { suit: 'bamboo', value: 1 }, { suit: 'bamboo', value: 2 }, { suit: 'bamboo', value: 3 },
                { suit: 'bamboo', value: 4 }, { suit: 'bamboo', value: 5 }, { suit: 'bamboo', value: 6 },
                { suit: 'bamboo', value: 7 }, { suit: 'bamboo', value: 8 }, { suit: 'bamboo', value: 9 },
                { suit: 'bamboo', value: 2 }, { suit: 'bamboo', value: 2 }, { suit: 'bamboo', value: 2 },
                { suit: 'bamboo', value: 5 }, { suit: 'bamboo', value: 5 }
            ];
            this.tileRenderer.renderHandTiles(example3, pureHand);
        }
    }

    /**
     * Generate score breakdown for a hand analysis
     * @param {object} handAnalysis - Result from HandValidator.analyzeHand
     * @returns {object} - Score breakdown with detailed information
     */
    generateScoreBreakdown(handAnalysis) {
        if (!handAnalysis.isWinning) {
            return {
                isWinning: false,
                totalFans: 0,
                totalScore: 0,
                patterns: [],
                breakdown: []
            };
        }

        const breakdown = [];
        let totalFans = 0;

        handAnalysis.patterns.forEach(pattern => {
            const fanInfo = this.getFanInfo(pattern);
            breakdown.push({
                pattern: pattern,
                fans: fanInfo.value,
                description: fanInfo.description
            });
            totalFans += fanInfo.value;
        });

        const totalScore = this.calculateScore(totalFans);

        return {
            isWinning: true,
            totalFans: totalFans,
            totalScore: totalScore,
            patterns: handAnalysis.patterns,
            breakdown: breakdown,
            calculation: this.getCalculationSteps(totalFans, totalScore)
        };
    }

    /**
     * Get step-by-step calculation explanation
     * @param {number} fans - Number of fans
     * @param {number} score - Final score
     * @returns {string} - Human-readable calculation steps
     */
    getCalculationSteps(fans, score) {
        if (fans === 0) {
            return `Base score: ${this.baseScore} points (no fans)`;
        } else if (fans === 1) {
            return `Base score: ${this.baseScore} → Double once: ${this.baseScore} × 2 = ${score} points`;
        } else {
            const steps = [];
            let currentScore = this.baseScore;

            for (let i = 0; i < fans; i++) {
                const nextScore = currentScore * 2;
                steps.push(`${currentScore} × 2 = ${nextScore}`);
                currentScore = nextScore;
            }

            return `Base score: ${this.baseScore} → ${steps.join(' → ')} = ${score} points`;
        }
    }

    /**
     * Get all available fan patterns with their values
     * @returns {Array} - Array of fan pattern objects
     */
    getAllFanPatterns() {
        return Object.keys(this.fanValues).map(pattern => ({
            pattern: pattern,
            value: this.fanValues[pattern],
            info: this.getFanInfo(pattern)
        })).sort((a, b) => a.value - b.value);
    }
}