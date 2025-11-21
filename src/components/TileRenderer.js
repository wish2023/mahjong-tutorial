import { TILES, TILE_SYMBOLS, getTileImagePath } from '../data/tiles.js';

/**
 * TileRenderer class handles all tile rendering functionality
 * Provides methods to create individual tiles and render collections
 */
export class TileRenderer {
    constructor() {
        this.tileClickCallback = null;
    }

    /**
     * Set callback function for tile click events
     * @param {function} callback - Function to call when a tile is clicked
     */
    setTileClickCallback(callback) {
        this.tileClickCallback = callback;
    }

    /**
     * Create a single tile DOM element
     * @param {string} suit - The tile suit (bamboo, circle, character, wind, dragon, flower, animal)
     * @param {string|number} value - The tile value
     * @param {number} index - The index for symbol lookup
     * @returns {HTMLElement} - The created tile element
     */
    createTileElement(suit, value, index) {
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

        // Add click event if callback is set
        if (this.tileClickCallback) {
            tile.addEventListener('click', () => {
                this.tileClickCallback({ suit, value, element: tile });
            });
        }

        return tile;
    }

    /**
     * Render all tiles in their respective containers
     * Assumes the HTML containers exist with the expected IDs
     */
    renderAllTiles() {
        // Render Bamboo tiles
        const bambooContainer = document.getElementById('bamboo-tiles');
        if (bambooContainer) {
            bambooContainer.innerHTML = '';
            TILES.bamboo.forEach((num, index) => {
                bambooContainer.appendChild(this.createTileElement('bamboo', num, index));
            });
        }

        // Render Circle tiles
        const circleContainer = document.getElementById('circle-tiles');
        if (circleContainer) {
            circleContainer.innerHTML = '';
            TILES.circle.forEach((num, index) => {
                circleContainer.appendChild(this.createTileElement('circle', num, index));
            });
        }

        // Render Character tiles
        const characterContainer = document.getElementById('character-tiles');
        if (characterContainer) {
            characterContainer.innerHTML = '';
            TILES.character.forEach((num, index) => {
                characterContainer.appendChild(this.createTileElement('character', num, index));
            });
        }

        // Render Wind tiles
        const windContainer = document.getElementById('wind-tiles');
        if (windContainer) {
            windContainer.innerHTML = '';
            TILES.wind.forEach((wind, index) => {
                windContainer.appendChild(this.createTileElement('wind', wind, index));
            });
        }

        // Render Dragon tiles
        const dragonContainer = document.getElementById('dragon-tiles');
        if (dragonContainer) {
            dragonContainer.innerHTML = '';
            TILES.dragon.forEach((dragon, index) => {
                dragonContainer.appendChild(this.createTileElement('dragon', dragon, index));
            });
        }

        // Render Flower tiles
        const flowerContainer = document.getElementById('flower-tiles');
        if (flowerContainer) {
            flowerContainer.innerHTML = '';
            TILES.flower.forEach((flower, index) => {
                flowerContainer.appendChild(this.createTileElement('flower', flower, index));
            });
        }

        // Render Animal tiles
        const animalContainer = document.getElementById('animal-tiles');
        if (animalContainer) {
            animalContainer.innerHTML = '';
            TILES.animal.forEach((animal, index) => {
                animalContainer.appendChild(this.createTileElement('animal', animal, index));
            });
        }
    }

    /**
     * Render a collection of tiles in a container
     * @param {HTMLElement} container - The container element to render tiles in
     * @param {Array} tiles - Array of tile objects with {suit, value} properties
     */
    renderHandTiles(container, tiles) {
        container.innerHTML = '';

        tiles.forEach(tile => {
            let index;
            if (typeof tile.value === 'number') {
                index = tile.value - 1;
            } else {
                index = TILES[tile.suit].indexOf(tile.value);
            }
            container.appendChild(this.createTileElement(tile.suit, tile.value, index));
        });
    }

    /**
     * Render example hands for the winning hands section
     */
    renderHandExamples() {
        // Chow example (sequence)
        const chowContainer = document.getElementById('chow-example');
        if (chowContainer) {
            const chowTiles = [1, 2, 3].map(num => ({ suit: 'bamboo', value: num }));
            this.renderHandTiles(chowContainer, chowTiles);
        }

        // Pong example (triplet)
        const pongContainer = document.getElementById('pong-example');
        if (pongContainer) {
            const pongTiles = Array(3).fill({ suit: 'dragon', value: 'Red' });
            this.renderHandTiles(pongContainer, pongTiles);
        }

        // Kong example (quadruplet)
        const kongContainer = document.getElementById('kong-example');
        if (kongContainer) {
            const kongTiles = Array(4).fill({ suit: 'wind', value: 'East' });
            this.renderHandTiles(kongContainer, kongTiles);
        }
    }

    /**
     * Render scoring examples for the scoring section
     */
    renderScoringExamples() {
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
            this.renderHandTiles(example1, chowHand);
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
            this.renderHandTiles(example2, pongHand);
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
            this.renderHandTiles(example3, pureHand);
        }
    }
}