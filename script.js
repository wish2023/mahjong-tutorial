// Mahjong Tiles Data Structure
const TILES = {
    bamboo: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    circle: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    character: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    wind: ['East', 'South', 'West', 'North'],
    dragon: ['Red', 'Green', 'White'],
    flower: ['Spring', 'Summer', 'Autumn', 'Winter', 'Plum', 'Orchid', 'Chrysanthemum', 'Bamboo'],
    animal: ['Cat', 'Mouse', 'Rooster', 'Centipede']
};

// Tile Unicode representations (simplified for web display)
const TILE_SYMBOLS = {
    bamboo: ['🎋1', '🎋2', '🎋3', '🎋4', '🎋5', '🎋6', '🎋7', '🎋8', '🎋9'],
    circle: ['⭕1', '⭕2', '⭕3', '⭕4', '⭕5', '⭕6', '⭕7', '⭕8', '⭕9'],
    character: ['万1', '万2', '万3', '万4', '万5', '万6', '万7', '万8', '万9'],
    wind: ['🀀\nE', '🀁\nS', '🀂\nW', '🀃\nN'],
    dragon: ['🀄\nR', '🀅\nG', '🀆\nW'],
    flower: ['🌸\n春', '🌺\n夏', '🍂\n秋', '❄️\n冬', '🌸\n梅', '🌸\n兰', '🌼\n菊', '🎋\n竹'],
    animal: ['🐱', '🐭', '🐓', '🦗']
};

// Tile image mapping - maps tile names to image filenames
const TILE_IMAGES = {
    animal: {
        'Cat': 'cat.png',
        'Mouse': null,      // No image available yet
        'Rooster': null,    // No image available yet
        'Centipede': null   // No image available yet
    }
    // Add other suit mappings as more images become available
    // bamboo: { ... },
    // circle: { ... },
    // etc.
};

// Function to check if tile image exists and return path
function getTileImagePath(suit, value) {
    if (TILE_IMAGES[suit] && TILE_IMAGES[suit][value]) {
        return `tiles/${TILE_IMAGES[suit][value]}`;
    }
    return null;
}

// Practice hands database
let practiceHands = [];
let currentPracticeIndex = 0;
let practiceScore = { correct: 0, total: 0 };

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    renderAllTiles();
    renderHandExamples();
    renderScoringExamples();
    initializePracticeMode();
    initializeScoreCalculator();
    initializeHomeNavigation();
});

// Navigation System
function initializeNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.content-section');

    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetSection = button.getAttribute('data-section');

            // Update active button
            navButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Update active section
            sections.forEach(section => section.classList.remove('active'));
            document.getElementById(targetSection).classList.add('active');
        });
    });
}

// Home section navigation
function initializeHomeNavigation() {
    const steps = document.querySelectorAll('.step');
    steps.forEach(step => {
        step.addEventListener('click', () => {
            const target = step.getAttribute('data-target');
            const targetButton = document.querySelector(`[data-section="${target}"]`);
            if (targetButton) {
                targetButton.click();
            }
        });
    });
}

// Tile Rendering Functions
function createTileElement(suit, value, index) {
    const tile = document.createElement('div');
    tile.className = `tile ${suit}`;

    // Check if there's an image available for this tile
    const imagePath = getTileImagePath(suit, value);

    if (imagePath) {
        // Create img element for tiles with photos
        const img = document.createElement('img');
        img.src = imagePath;
        img.alt = `${suit} ${value}`;
        img.className = 'tile-image';
        tile.appendChild(img);
    } else {
        // Fall back to Unicode symbols for tiles without photos
        let displayText;
        if (TILE_SYMBOLS[suit] && TILE_SYMBOLS[suit][index] !== undefined) {
            displayText = TILE_SYMBOLS[suit][index];
        } else {
            displayText = value;
        }

        // Handle multiline text (like wind tiles with letter underneath)
        if (displayText.includes('\n')) {
            const parts = displayText.split('\n');
            tile.innerHTML = `<div style="display: flex; flex-direction: column; align-items: center; font-size: 0.9em;">
                <span>${parts[0]}</span>
                <span style="font-size: 0.7em;">${parts[1]}</span>
            </div>`;
        } else {
            tile.textContent = displayText;
        }
    }

    tile.title = `${suit} ${value}`;

    return tile;
}

function renderAllTiles() {
    // Render Bamboo tiles
    const bambooContainer = document.getElementById('bamboo-tiles');
    TILES.bamboo.forEach((num, index) => {
        bambooContainer.appendChild(createTileElement('bamboo', num, index));
    });

    // Render Circle tiles
    const circleContainer = document.getElementById('circle-tiles');
    TILES.circle.forEach((num, index) => {
        circleContainer.appendChild(createTileElement('circle', num, index));
    });

    // Render Character tiles
    const characterContainer = document.getElementById('character-tiles');
    TILES.character.forEach((num, index) => {
        characterContainer.appendChild(createTileElement('character', num, index));
    });

    // Render Wind tiles
    const windContainer = document.getElementById('wind-tiles');
    TILES.wind.forEach((wind, index) => {
        windContainer.appendChild(createTileElement('wind', wind, index));
    });

    // Render Dragon tiles
    const dragonContainer = document.getElementById('dragon-tiles');
    TILES.dragon.forEach((dragon, index) => {
        dragonContainer.appendChild(createTileElement('dragon', dragon, index));
    });

    // Render Flower tiles
    const flowerContainer = document.getElementById('flower-tiles');
    TILES.flower.forEach((flower, index) => {
        flowerContainer.appendChild(createTileElement('flower', flower, index));
    });

    // Render Animal tiles
    const animalContainer = document.getElementById('animal-tiles');
    TILES.animal.forEach((animal, index) => {
        animalContainer.appendChild(createTileElement('animal', animal, index));
    });
}

// Render Hand Examples
function renderHandExamples() {
    // Chow example (sequence)
    const chowContainer = document.getElementById('chow-example');
    [1, 2, 3].forEach(num => {
        chowContainer.appendChild(createTileElement('bamboo', num, num - 1));
    });

    // Pong example (triplet)
    const pongContainer = document.getElementById('pong-example');
    for (let i = 0; i < 3; i++) {
        pongContainer.appendChild(createTileElement('dragon', 'Red', 0));
    }

    // Kong example (quadruplet)
    const kongContainer = document.getElementById('kong-example');
    for (let i = 0; i < 4; i++) {
        kongContainer.appendChild(createTileElement('wind', 'East', 0));
    }
}

// Hand Generation and Validation
function generateWinningHand() {
    const hand = [];
    const suits = ['bamboo', 'circle', 'character'];
    const winds = ['East', 'South', 'West', 'North'];
    const dragons = ['Red', 'Green', 'White'];

    // Generate a simple winning hand: 4 sets + 1 pair
    // Let's create different types of winning hands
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

function generateNonWinningHand() {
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

function convertHandToTiles(handData) {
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

function renderHandTiles(container, tiles) {
    container.innerHTML = '';

    tiles.forEach(tile => {
        let index;
        if (typeof tile.value === 'number') {
            index = tile.value - 1;
        } else {
            index = TILES[tile.suit].indexOf(tile.value);
        }
        container.appendChild(createTileElement(tile.suit, tile.value, index));
    });
}

// Practice Mode
function initializePracticeMode() {
    generatePracticeHands();
    loadPracticeHand(0);

    const yesBtn = document.querySelector('.yes-btn');
    const noBtn = document.querySelector('.no-btn');
    const hintBtn = document.querySelector('.hint-btn');
    const nextBtn = document.getElementById('next-practice');

    yesBtn.addEventListener('click', () => checkAnswer(true));
    noBtn.addEventListener('click', () => checkAnswer(false));
    hintBtn.addEventListener('click', showHint);
    nextBtn.addEventListener('click', nextPracticeHand);
}

function generatePracticeHands() {
    practiceHands = [];

    // Generate 5 winning hands
    for (let i = 0; i < 5; i++) {
        practiceHands.push(generateWinningHand());
    }

    // Generate 5 non-winning hands
    for (let i = 0; i < 5; i++) {
        practiceHands.push(generateNonWinningHand());
    }

    // Shuffle the hands
    practiceHands = shuffleArray(practiceHands);
}

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function loadPracticeHand(index) {
    const handData = practiceHands[index];
    const tiles = convertHandToTiles(handData);
    const container = document.getElementById('practice-hand');

    renderHandTiles(container, tiles);

    // Update progress display
    updateProgressDisplay();

    // Reset feedback
    const feedback = document.getElementById('practice-feedback');
    feedback.style.display = 'none';
    feedback.className = 'practice-feedback';

    // Hide next button
    document.getElementById('next-practice').style.display = 'none';

    // Show answer buttons
    document.querySelector('.yes-btn').style.display = 'inline-block';
    document.querySelector('.no-btn').style.display = 'inline-block';
    document.querySelector('.hint-btn').style.display = 'inline-block';
}

function updateProgressDisplay() {
    const questionNumber = currentPracticeIndex + 1;
    const totalQuestions = practiceHands.length;
    const questionsRemaining = totalQuestions - questionNumber;

    const questionNumberEl = document.getElementById('question-number');
    const questionsRemainingEl = document.getElementById('questions-remaining');

    if (questionNumberEl) {
        questionNumberEl.textContent = `Question ${questionNumber} of ${totalQuestions}`;
    }

    if (questionsRemainingEl) {
        if (questionsRemaining === 0) {
            questionsRemainingEl.textContent = 'Last question!';
        } else if (questionsRemaining === 1) {
            questionsRemainingEl.textContent = '1 question remaining';
        } else {
            questionsRemainingEl.textContent = `${questionsRemaining} questions remaining`;
        }
    }
}

function checkAnswer(userAnswer) {
    const handData = practiceHands[currentPracticeIndex];
    const feedback = document.getElementById('practice-feedback');
    const isCorrect = userAnswer === handData.isWinning;

    practiceScore.total++;
    if (isCorrect) {
        practiceScore.correct++;
    }

    feedback.style.display = 'block';

    if (isCorrect) {
        feedback.className = 'practice-feedback feedback-correct';
        feedback.innerHTML = `
            ✓ Correct! ${handData.isWinning ? 'This is indeed a winning hand!' : 'This hand is not complete yet.'}
            <br><small>Score: ${practiceScore.correct}/${practiceScore.total}</small>
        `;
    } else {
        feedback.className = 'practice-feedback feedback-incorrect';
        feedback.innerHTML = `
            ✗ Not quite. ${handData.isWinning ? 'This is actually a winning hand!' : 'This hand is missing a tile to complete.'}
            ${handData.hint ? '<br>' + handData.hint : ''}
            <br><small>Score: ${practiceScore.correct}/${practiceScore.total}</small>
        `;
    }

    // Hide answer buttons, show next button
    document.querySelector('.yes-btn').style.display = 'none';
    document.querySelector('.no-btn').style.display = 'none';
    document.querySelector('.hint-btn').style.display = 'none';
    document.getElementById('next-practice').style.display = 'inline-block';
}

function showHint() {
    const handData = practiceHands[currentPracticeIndex];
    const feedback = document.getElementById('practice-feedback');

    feedback.style.display = 'block';
    feedback.className = 'practice-feedback feedback-hint';

    if (handData.isWinning) {
        feedback.innerHTML = `
            💡 Hint: Try to identify the four sets (Chows or Pongs) and the pair in this hand.
            Remember: A winning hand has 4 sets + 1 pair (14 tiles total).
        `;
    } else {
        feedback.innerHTML = `
            💡 Hint: ${handData.hint || 'Check if all sets are complete. Count the tiles carefully!'}
        `;
    }
}

function nextPracticeHand() {
    currentPracticeIndex++;

    if (currentPracticeIndex >= practiceHands.length) {
        // End of practice session
        const feedback = document.getElementById('practice-feedback');
        feedback.style.display = 'block';
        feedback.className = 'practice-feedback feedback-correct';
        feedback.innerHTML = `
            <h3>Practice Complete!</h3>
            <p>Final Score: ${practiceScore.correct}/${practiceScore.total} (${Math.round(practiceScore.correct/practiceScore.total*100)}%)</p>
            <button class="btn" onclick="resetPractice()">Start New Practice</button>
        `;
        document.getElementById('next-practice').style.display = 'none';
    } else {
        loadPracticeHand(currentPracticeIndex);
    }
}

function resetPractice() {
    currentPracticeIndex = 0;
    practiceScore = { correct: 0, total: 0 };
    generatePracticeHands();
    loadPracticeHand(0);
}

// Render Scoring Examples
function renderScoringExamples() {
    // Example 1: All Chows (1 fan)
    const example1 = document.getElementById('score-example-1');
    const chowHand = [
        { suit: 'bamboo', value: 1 }, { suit: 'bamboo', value: 2 }, { suit: 'bamboo', value: 3 },
        { suit: 'circle', value: 4 }, { suit: 'circle', value: 5 }, { suit: 'circle', value: 6 },
        { suit: 'character', value: 2 }, { suit: 'character', value: 3 }, { suit: 'character', value: 4 },
        { suit: 'bamboo', value: 7 }, { suit: 'bamboo', value: 8 }, { suit: 'bamboo', value: 9 },
        { suit: 'circle', value: 2 }, { suit: 'circle', value: 2 }
    ];
    renderHandTiles(example1, chowHand);

    // Example 2: All Pongs (2 fans)
    const example2 = document.getElementById('score-example-2');
    const pongHand = [
        { suit: 'bamboo', value: 3 }, { suit: 'bamboo', value: 3 }, { suit: 'bamboo', value: 3 },
        { suit: 'circle', value: 6 }, { suit: 'circle', value: 6 }, { suit: 'circle', value: 6 },
        { suit: 'character', value: 8 }, { suit: 'character', value: 8 }, { suit: 'character', value: 8 },
        { suit: 'dragon', value: 'Red' }, { suit: 'dragon', value: 'Red' }, { suit: 'dragon', value: 'Red' },
        { suit: 'wind', value: 'East' }, { suit: 'wind', value: 'East' }
    ];
    renderHandTiles(example2, pongHand);

    // Example 3: Pure One Suit (3 fans)
    const example3 = document.getElementById('score-example-3');
    const pureHand = [
        { suit: 'bamboo', value: 1 }, { suit: 'bamboo', value: 2 }, { suit: 'bamboo', value: 3 },
        { suit: 'bamboo', value: 4 }, { suit: 'bamboo', value: 5 }, { suit: 'bamboo', value: 6 },
        { suit: 'bamboo', value: 7 }, { suit: 'bamboo', value: 8 }, { suit: 'bamboo', value: 9 },
        { suit: 'bamboo', value: 2 }, { suit: 'bamboo', value: 2 }, { suit: 'bamboo', value: 2 },
        { suit: 'bamboo', value: 5 }, { suit: 'bamboo', value: 5 }
    ];
    renderHandTiles(example3, pureHand);
}

// Interactive Score Calculator
function initializeScoreCalculator() {
    const slider = document.getElementById('fan-slider');
    const fanDisplay = document.getElementById('fan-display');
    const doublingText = document.getElementById('doubling-text');
    const finalScoreBig = document.getElementById('final-score-big');
    const calcExplanation = document.getElementById('calc-explanation');

    if (!slider) return; // Exit if calculator elements don't exist

    function updateCalculator() {
        const fans = parseInt(slider.value);

        // Update fan display
        if (fans === 0) {
            fanDisplay.textContent = '0 Fans';
        } else if (fans === 1) {
            fanDisplay.textContent = '1 Fan';
        } else {
            fanDisplay.textContent = `${fans} Fans`;
        }

        // Update doubling text
        if (fans === 0) {
            doublingText.textContent = '0 times (no fans)';
        } else if (fans === 1) {
            doublingText.textContent = '1 time';
        } else {
            doublingText.textContent = `${fans} times`;
        }

        // Calculate score
        const baseScore = 2;
        const finalScore = baseScore * Math.pow(2, fans);
        finalScoreBig.textContent = finalScore;

        // Update explanation
        if (fans === 0) {
            calcExplanation.innerHTML = `With <strong>0 fans</strong>, you get the base score only: <strong>${finalScore} points</strong>`;
        } else if (fans === 1) {
            calcExplanation.innerHTML = `With <strong>1 fan</strong>, you double your base score once: 2 × 2 = <strong>${finalScore} points</strong>`;
        } else {
            const calculation = Array(fans).fill('2').join(' × ');
            calcExplanation.innerHTML = `With <strong>${fans} fans</strong>, you double ${fans} times: ${calculation} = <strong>${finalScore} points</strong>`;
        }
    }

    slider.addEventListener('input', updateCalculator);

    // Initial calculation
    updateCalculator();
}

// Utility Functions
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add tile hover effects with sound (optional - can be enhanced with actual sounds)
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('tile')) {
        e.target.style.transform = 'scale(1.15) rotateY(15deg)';
        setTimeout(() => {
            e.target.style.transform = '';
        }, 200);
    }
});

console.log('Mahjong Learning App Initialized!');
console.log('Practice hands generated:', practiceHands.length);