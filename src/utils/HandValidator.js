/**
 * HandValidator utility class for validating Mahjong winning hands
 * Implements Singapore Mahjong rules for hand validation
 */
export class HandValidator {
    /**
     * Check if a hand is a winning hand (4 sets + 1 pair = 14 tiles)
     * @param {Array} tiles - Array of tile objects with {suit, value} properties
     * @returns {object} - Validation result with isWinning boolean and details
     */
    static isWinningHand(tiles) {
        if (!tiles || tiles.length !== 14) {
            return {
                isWinning: false,
                reason: `Invalid hand size: ${tiles?.length || 0} tiles (need exactly 14)`
            };
        }

        // Group tiles by suit and value for analysis
        const groupedTiles = this.groupTilesBySuitAndValue(tiles);

        // Try to find a valid winning structure (4 sets + 1 pair)
        const result = this.findWinningStructure(groupedTiles);

        if (result.isWinning) {
            return {
                isWinning: true,
                structure: result.structure,
                sets: result.sets,
                pair: result.pair
            };
        }

        return {
            isWinning: false,
            reason: result.reason || 'No valid winning structure found'
        };
    }

    /**
     * Group tiles by suit and value for easier analysis
     * @param {Array} tiles - Array of tile objects
     * @returns {object} - Grouped tiles by suit
     */
    static groupTilesBySuitAndValue(tiles) {
        const grouped = {};

        tiles.forEach(tile => {
            if (!grouped[tile.suit]) {
                grouped[tile.suit] = {};
            }
            if (!grouped[tile.suit][tile.value]) {
                grouped[tile.suit][tile.value] = 0;
            }
            grouped[tile.suit][tile.value]++;
        });

        return grouped;
    }

    /**
     * Find a valid winning structure (recursive backtracking)
     * @param {object} groupedTiles - Tiles grouped by suit and value
     * @returns {object} - Structure analysis result
     */
    static findWinningStructure(groupedTiles) {
        // Create a working copy
        const workingTiles = JSON.parse(JSON.stringify(groupedTiles));
        const sets = [];
        let pair = null;

        // First, try to find a pair (eye)
        for (const suit in workingTiles) {
            for (const value in workingTiles[suit]) {
                if (workingTiles[suit][value] >= 2) {
                    // Try this as the pair
                    workingTiles[suit][value] -= 2;
                    pair = { type: 'pair', suit, value, tiles: [{suit, value}, {suit, value}] };

                    // Try to complete the hand with 4 sets
                    const result = this.findSets(workingTiles, sets, 4);
                    if (result.success) {
                        return {
                            isWinning: true,
                            structure: '4-4-4-4-2',
                            sets: result.sets,
                            pair: pair
                        };
                    }

                    // Backtrack
                    workingTiles[suit][value] += 2;
                    pair = null;
                    sets.length = 0;
                }
            }
        }

        return {
            isWinning: false,
            reason: 'Cannot form 4 sets and 1 pair structure'
        };
    }

    /**
     * Recursively find sets (Chows, Pongs, Kongs)
     * @param {object} tiles - Available tiles
     * @param {Array} foundSets - Sets found so far
     * @param {number} setsNeeded - Number of sets still needed
     * @returns {object} - Search result
     */
    static findSets(tiles, foundSets, setsNeeded) {
        if (setsNeeded === 0) {
            // Check if all tiles are used
            const tilesRemaining = this.countRemainingTiles(tiles);
            if (tilesRemaining === 0) {
                return { success: true, sets: [...foundSets] };
            }
            return { success: false };
        }

        // Try to form a Pong/Kong first (easier)
        for (const suit in tiles) {
            for (const value in tiles[suit]) {
                const count = tiles[suit][value];

                // Try Kong (4 identical tiles)
                if (count >= 4) {
                    tiles[suit][value] -= 4;
                    foundSets.push({
                        type: 'kong',
                        suit,
                        value,
                        tiles: Array(4).fill({suit, value})
                    });

                    const result = this.findSets(tiles, foundSets, setsNeeded - 1);
                    if (result.success) {
                        return result;
                    }

                    // Backtrack
                    tiles[suit][value] += 4;
                    foundSets.pop();
                }

                // Try Pong (3 identical tiles)
                if (count >= 3) {
                    tiles[suit][value] -= 3;
                    foundSets.push({
                        type: 'pong',
                        suit,
                        value,
                        tiles: Array(3).fill({suit, value})
                    });

                    const result = this.findSets(tiles, foundSets, setsNeeded - 1);
                    if (result.success) {
                        return result;
                    }

                    // Backtrack
                    tiles[suit][value] += 3;
                    foundSets.pop();
                }
            }
        }

        // Try to form Chows (sequences) for numbered suits only
        const numberedSuits = ['bamboo', 'circle', 'character'];
        for (const suit of numberedSuits) {
            if (!tiles[suit]) continue;

            // Check for sequences starting at each position
            for (let start = 1; start <= 7; start++) {
                if (tiles[suit][start] >= 1 &&
                    tiles[suit][start + 1] >= 1 &&
                    tiles[suit][start + 2] >= 1) {

                    // Form a Chow
                    tiles[suit][start]--;
                    tiles[suit][start + 1]--;
                    tiles[suit][start + 2]--;

                    foundSets.push({
                        type: 'chow',
                        suit,
                        start,
                        tiles: [
                            {suit, value: start},
                            {suit, value: start + 1},
                            {suit, value: start + 2}
                        ]
                    });

                    const result = this.findSets(tiles, foundSets, setsNeeded - 1);
                    if (result.success) {
                        return result;
                    }

                    // Backtrack
                    tiles[suit][start]++;
                    tiles[suit][start + 1]++;
                    tiles[suit][start + 2]++;
                    foundSets.pop();
                }
            }
        }

        return { success: false };
    }

    /**
     * Count remaining tiles in the grouped structure
     * @param {object} tiles - Grouped tiles
     * @returns {number} - Total number of remaining tiles
     */
    static countRemainingTiles(tiles) {
        let count = 0;
        for (const suit in tiles) {
            for (const value in tiles[suit]) {
                count += tiles[suit][value];
            }
        }
        return count;
    }

    /**
     * Analyze hand patterns to identify special combinations
     * @param {object} validationResult - Result from isWinningHand
     * @returns {Array} - Array of pattern names
     */
    static analyzeHandPatterns(validationResult) {
        if (!validationResult.isWinning) {
            return [];
        }

        const patterns = [];
        const { sets, pair } = validationResult;

        // Check for "All Chows"
        const allChows = sets.every(set => set.type === 'chow');
        if (allChows) {
            patterns.push('All Chows');
        }

        // Check for "All Pongs"
        const allPongs = sets.every(set => set.type === 'pong' || set.type === 'kong');
        if (allPongs) {
            patterns.push('All Pongs');
        }

        // Check for "Pure One Suit"
        const suits = new Set();
        sets.forEach(set => suits.add(set.suit));
        if (pair) suits.add(pair.suit);

        if (suits.size === 1 && !suits.has('wind') && !suits.has('dragon')) {
            patterns.push('Pure One Suit');
        }

        // Check for "All Honors" (only wind and dragon tiles)
        const honorSuits = ['wind', 'dragon'];
        const allHonors = Array.from(suits).every(suit => honorSuits.includes(suit));
        if (allHonors && suits.size <= 2) {
            patterns.push('All Honors');
        }

        // Check for "Mixed One Suit" (one numbered suit + honors)
        const numberedSuits = ['bamboo', 'circle', 'character'];
        const hasOneNumberedSuit = Array.from(suits).filter(suit => numberedSuits.includes(suit)).length === 1;
        const hasHonors = Array.from(suits).some(suit => honorSuits.includes(suit));

        if (hasOneNumberedSuit && hasHonors) {
            patterns.push('Mixed One Suit');
        }

        return patterns;
    }

    /**
     * Calculate fan value based on hand patterns
     * @param {Array} patterns - Array of pattern names
     * @returns {number} - Total fan value
     */
    static calculateFanValue(patterns) {
        const fanValues = {
            'All Chows': 1,
            'All Pongs': 2,
            'Pure One Suit': 3,
            'All Honors': 3,
            'Mixed One Suit': 1
        };

        return patterns.reduce((total, pattern) => {
            return total + (fanValues[pattern] || 0);
        }, 0);
    }

    /**
     * Comprehensive hand analysis
     * @param {Array} tiles - Array of tile objects
     * @returns {object} - Complete analysis including validation, patterns, and fan value
     */
    static analyzeHand(tiles) {
        const validation = this.isWinningHand(tiles);

        if (!validation.isWinning) {
            return {
                ...validation,
                patterns: [],
                fanValue: 0
            };
        }

        const patterns = this.analyzeHandPatterns(validation);
        const fanValue = this.calculateFanValue(patterns);

        return {
            ...validation,
            patterns,
            fanValue
        };
    }
}