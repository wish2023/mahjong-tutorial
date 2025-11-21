/**
 * Main Application Entry Point
 * Initializes and coordinates all modules and components
 */

// Import all modules and components
import { TileRenderer } from './components/TileRenderer.js';
import { NavigationManager } from './components/NavigationManager.js';
import { PracticeModeManager } from './modules/practice/PracticeModeManager.js';
import { ScoreCalculator } from './modules/scoring/ScoreCalculator.js';
import { HandValidator } from './utils/HandValidator.js';

/**
 * Main Application class that orchestrates all components
 */
class MahjongLearningApp {
    constructor() {
        // Core components
        this.tileRenderer = null;
        this.navigationManager = null;
        this.practiceManager = null;
        this.scoreCalculator = null;

        // Application state
        this.isInitialized = false;
        this.currentSection = null;

        // Bind methods
        this.initialize = this.initialize.bind(this);
        this.onSectionChange = this.onSectionChange.bind(this);
        this.handleTileClick = this.handleTileClick.bind(this);
    }

    /**
     * Initialize the entire application
     */
    async initialize() {
        try {
            console.log('🀄 Initializing Mahjong Learning App...');

            // Initialize core components
            await this.initializeComponents();

            // Set up section-specific initializations
            this.setupSectionHandlers();

            // Set up global event listeners
            this.setupGlobalEventListeners();

            // Mark as initialized
            this.isInitialized = true;

            console.log('✅ Mahjong Learning App initialized successfully!');

            // Log initialization summary
            this.logInitializationSummary();

        } catch (error) {
            console.error('❌ Failed to initialize Mahjong Learning App:', error);
            this.handleInitializationError(error);
        }
    }

    /**
     * Initialize all core components
     */
    async initializeComponents() {
        // Initialize TileRenderer
        this.tileRenderer = new TileRenderer();
        this.tileRenderer.setTileClickCallback(this.handleTileClick);

        // Initialize NavigationManager
        this.navigationManager = new NavigationManager();
        this.navigationManager.initialize();
        this.navigationManager.setupBrowserNavigation();

        // Initialize PracticeModeManager
        this.practiceManager = new PracticeModeManager(this.tileRenderer);

        // Initialize ScoreCalculator
        this.scoreCalculator = new ScoreCalculator(this.tileRenderer);

        // Render initial content that's always visible
        this.renderStaticContent();
    }

    /**
     * Render content that doesn't depend on section changes
     */
    renderStaticContent() {
        // Render all tiles in the tiles section
        this.tileRenderer.renderAllTiles();

        // Render hand examples in winning hands section
        this.tileRenderer.renderHandExamples();
    }

    /**
     * Set up section-specific handlers and lazy loading
     */
    setupSectionHandlers() {
        // Home section - no special initialization needed

        // Tiles section - already rendered in renderStaticContent

        // Winning hands section - already rendered in renderStaticContent

        // Practice section - initialize when accessed
        this.navigationManager.onSectionChange('practice', () => {
            if (!this.practiceManager.isInitialized) {
                this.practiceManager.initialize();
                console.log('🎯 Practice mode initialized');
            }
        });

        // Scoring section - initialize when accessed
        this.navigationManager.onSectionChange('scoring', () => {
            this.scoreCalculator.initialize();
            console.log('🔢 Score calculator initialized');
        });

        // Gameplay section - no special initialization needed

        // Set up general section change handler
        this.navigationManager.onSectionChange('*', this.onSectionChange);
    }

    /**
     * Set up global event listeners
     */
    setupGlobalEventListeners() {
        // Tile click animations
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('tile')) {
                this.animateTileClick(e.target);
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardShortcuts(e);
        });

        // Window resize handler for responsive adjustments
        window.addEventListener('resize', () => {
            this.handleWindowResize();
        });

        // Global error handler
        window.addEventListener('error', (e) => {
            console.error('Global error:', e.error);
            this.showErrorToast('An error occurred. Please refresh the page.');
        });
    }

    /**
     * Handle section changes
     * @param {string} sectionId - ID of the section that became active
     */
    onSectionChange(sectionId) {
        this.currentSection = sectionId;
        console.log(`📍 Navigated to section: ${sectionId}`);

        // Update page title
        this.updatePageTitle(sectionId);

        // Track analytics (if implemented)
        this.trackSectionView(sectionId);
    }

    /**
     * Handle tile clicks with enhanced feedback
     * @param {object} tileData - Tile data from click event
     */
    handleTileClick(tileData) {
        console.log('🀄 Tile clicked:', tileData);

        // Add visual feedback
        this.showTileInfo(tileData);

        // Play sound effect (if audio is enabled)
        this.playTileClickSound();
    }

    /**
     * Animate tile click
     * @param {HTMLElement} tileElement - The tile that was clicked
     */
    animateTileClick(tileElement) {
        tileElement.style.transform = 'scale(1.15) rotateY(15deg)';
        tileElement.style.zIndex = '100';

        setTimeout(() => {
            tileElement.style.transform = '';
            tileElement.style.zIndex = '';
        }, 200);
    }

    /**
     * Handle keyboard shortcuts
     * @param {KeyboardEvent} e - Keyboard event
     */
    handleKeyboardShortcuts(e) {
        // Number keys 1-6 for navigation
        if (e.key >= '1' && e.key <= '6' && !e.ctrlKey && !e.altKey) {
            const sections = ['home', 'tiles', 'hands', 'practice', 'gameplay', 'scoring'];
            const index = parseInt(e.key) - 1;
            if (sections[index]) {
                this.navigationManager.navigateToSection(sections[index]);
            }
        }

        // Escape key to go home
        if (e.key === 'Escape') {
            this.navigationManager.navigateToSection('home');
        }

        // H key for help (future enhancement)
        if (e.key.toLowerCase() === 'h' && e.ctrlKey) {
            e.preventDefault();
            this.showHelp();
        }
    }

    /**
     * Handle window resize events
     */
    handleWindowResize() {
        // Debounce resize events
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => {
            console.log('📱 Window resized, adjusting layout');
            // Trigger any responsive adjustments here
        }, 250);
    }

    /**
     * Update page title based on current section
     * @param {string} sectionId - Current section ID
     */
    updatePageTitle(sectionId) {
        const titles = {
            home: 'Learn Singapore Mahjong',
            tiles: 'Mahjong Tiles - Learn Singapore Mahjong',
            hands: 'Winning Hands - Learn Singapore Mahjong',
            practice: 'Practice Mode - Learn Singapore Mahjong',
            gameplay: 'Gameplay - Learn Singapore Mahjong',
            scoring: 'Scoring System - Learn Singapore Mahjong'
        };

        document.title = titles[sectionId] || 'Learn Singapore Mahjong';
    }

    /**
     * Show tile information tooltip or modal
     * @param {object} tileData - Tile information
     */
    showTileInfo(tileData) {
        // Simple console log for now - could be enhanced with tooltips
        console.log(`Tile Info: ${tileData.suit} ${tileData.value}`);

        // Create temporary info display
        const info = document.createElement('div');
        info.className = 'tile-info-popup';
        info.textContent = `${tileData.suit} ${tileData.value}`;
        info.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0,0,0,0.8);
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 5px;
            z-index: 1000;
            pointer-events: none;
        `;

        document.body.appendChild(info);
        setTimeout(() => info.remove(), 1000);
    }

    /**
     * Play tile click sound (placeholder)
     */
    playTileClickSound() {
        // Placeholder for audio functionality
        // Could implement Web Audio API here
    }

    /**
     * Show help modal (placeholder)
     */
    showHelp() {
        alert('Keyboard shortcuts:\n1-6: Navigate sections\nEsc: Go home\nCtrl+H: Show this help');
    }

    /**
     * Track section views for analytics
     * @param {string} sectionId - Section ID
     */
    trackSectionView(sectionId) {
        // Placeholder for analytics tracking
        console.log(`Analytics: Section view - ${sectionId}`);
    }

    /**
     * Show error toast notification
     * @param {string} message - Error message
     */
    showErrorToast(message) {
        const toast = document.createElement('div');
        toast.className = 'error-toast';
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #e74c3c;
            color: white;
            padding: 1rem;
            border-radius: 5px;
            z-index: 1000;
        `;

        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 5000);
    }

    /**
     * Handle initialization errors
     * @param {Error} error - The initialization error
     */
    handleInitializationError(error) {
        const errorMessage = 'Failed to initialize the application. Please refresh the page.';
        this.showErrorToast(errorMessage);

        // Show basic error UI
        document.body.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: #e74c3c;">
                <h1>🀄 Mahjong Learning App</h1>
                <p>${errorMessage}</p>
                <button onclick="window.location.reload()">Refresh Page</button>
            </div>
        `;
    }

    /**
     * Log initialization summary
     */
    logInitializationSummary() {
        console.group('🀄 Mahjong Learning App - Initialization Summary');
        console.log('✅ TileRenderer: Ready');
        console.log('✅ NavigationManager: Ready');
        console.log('✅ PracticeModeManager: Ready (lazy-loaded)');
        console.log('✅ ScoreCalculator: Ready (lazy-loaded)');
        console.log('✅ HandValidator: Available');
        console.log('✅ Event Listeners: Active');
        console.log('✅ Keyboard Shortcuts: Active (1-6, Esc, Ctrl+H)');
        console.groupEnd();
    }

    /**
     * Get application status and debug info
     */
    getStatus() {
        return {
            initialized: this.isInitialized,
            currentSection: this.currentSection,
            components: {
                tileRenderer: !!this.tileRenderer,
                navigationManager: !!this.navigationManager,
                practiceManager: !!this.practiceManager,
                scoreCalculator: !!this.scoreCalculator
            }
        };
    }

    /**
     * Public API for external access
     */
    getAPI() {
        return {
            navigateTo: (sectionId) => this.navigationManager?.navigateToSection(sectionId),
            validateHand: (tiles) => HandValidator.analyzeHand(tiles),
            calculateScore: (fans) => this.scoreCalculator?.calculateScore(fans),
            resetPractice: () => this.practiceManager?.resetPractice(),
            getStatus: () => this.getStatus()
        };
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', async () => {
    // Create global app instance
    const app = new MahjongLearningApp();

    // Make app available globally for debugging
    window.mahjongApp = app;
    window.practiceManager = app.practiceManager; // For backward compatibility

    // Initialize the application
    await app.initialize();

    // Expose public API
    window.mahjongAPI = app.getAPI();
});

// Export for module usage
export default MahjongLearningApp;