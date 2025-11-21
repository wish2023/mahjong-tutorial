// Mahjong Tiles Data Structure
export const TILES = {
    bamboo: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    circle: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    character: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    wind: ['East', 'South', 'West', 'North'],
    dragon: ['Red', 'Green', 'White'],
    flower: ['Spring', 'Summer', 'Autumn', 'Winter', 'Plum', 'Orchid', 'Chrysanthemum', 'Bamboo'],
    animal: ['Cat', 'Mouse', 'Rooster', 'Centipede']
};

// Tile Unicode representations (simplified for web display)
export const TILE_SYMBOLS = {
    bamboo: ['🎋1', '🎋2', '🎋3', '🎋4', '🎋5', '🎋6', '🎋7', '🎋8', '🎋9'],
    circle: ['⭕1', '⭕2', '⭕3', '⭕4', '⭕5', '⭕6', '⭕7', '⭕8', '⭕9'],
    character: ['万1', '万2', '万3', '万4', '万5', '万6', '万7', '万8', '万9'],
    wind: ['🀀\nE', '🀁\nS', '🀂\nW', '🀃\nN'],
    dragon: ['🀄\nR', '🀅\nG', '🀆\nW'],
    flower: ['🌸\n春', '🌺\n夏', '🍂\n秋', '❄️\n冬', '🌸\n梅', '🌸\n兰', '🌼\n菊', '🎋\n竹'],
    animal: ['🐱', '🐭', '🐓', '🦗']
};

// Tile image mapping - maps tile names to image filenames
export const TILE_IMAGES = {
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

/**
 * Check if tile image exists and return path
 * @param {string} suit - The tile suit (bamboo, circle, character, wind, dragon, flower, animal)
 * @param {string|number} value - The tile value
 * @returns {string|null} - Image path or null if no image exists
 */
export function getTileImagePath(suit, value) {
    if (TILE_IMAGES[suit] && TILE_IMAGES[suit][value]) {
        return `tiles/${TILE_IMAGES[suit][value]}`;
    }
    return null;
}

/**
 * Get tile categories organized by type
 * @returns {object} - Organized tile categories
 */
export function getTileCategories() {
    return {
        suits: {
            bamboo: TILES.bamboo,
            circle: TILES.circle,
            character: TILES.character
        },
        honors: {
            wind: TILES.wind,
            dragon: TILES.dragon
        },
        bonus: {
            flower: TILES.flower,
            animal: TILES.animal
        }
    };
}

/**
 * Get total count of all tiles in the game
 * @returns {number} - Total tile count (148 tiles)
 */
export function getTotalTileCount() {
    const counts = {
        suits: 3 * 9 * 4,      // 3 suits × 9 numbers × 4 of each = 108
        winds: 4 * 4,          // 4 winds × 4 of each = 16
        dragons: 3 * 4,        // 3 dragons × 4 of each = 12
        flowers: 8,            // 8 flower/season tiles = 8
        animals: 4             // 4 animal tiles = 4
    };
    return Object.values(counts).reduce((sum, count) => sum + count, 0);
}