/**
 * NavigationManager handles section navigation and routing
 * Manages active sections, navigation buttons, and smooth transitions
 */
export class NavigationManager {
    constructor() {
        this.navButtons = [];
        this.sections = [];
        this.currentSection = null;

        // Callbacks for section changes
        this.sectionChangeCallbacks = new Map();
    }

    /**
     * Initialize the navigation system
     */
    initialize() {
        this.initializeElements();
        this.setupNavigationHandlers();
        this.setupHomeNavigation();
        this.activateDefaultSection();
    }

    /**
     * Get references to navigation elements
     */
    initializeElements() {
        this.navButtons = document.querySelectorAll('.nav-btn');
        this.sections = document.querySelectorAll('.content-section');
    }

    /**
     * Set up event handlers for navigation buttons
     */
    setupNavigationHandlers() {
        this.navButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const targetSection = button.getAttribute('data-section');
                this.navigateToSection(targetSection);
            });
        });
    }

    /**
     * Set up home section step navigation
     */
    setupHomeNavigation() {
        const steps = document.querySelectorAll('.step');
        steps.forEach(step => {
            step.addEventListener('click', () => {
                const target = step.getAttribute('data-target');
                if (target) {
                    this.navigateToSection(target);
                }
            });
        });
    }

    /**
     * Navigate to a specific section
     * @param {string} sectionId - ID of the section to navigate to
     */
    navigateToSection(sectionId) {
        if (!sectionId) return;

        // Find target section and button
        const targetSection = document.getElementById(sectionId);
        const targetButton = document.querySelector(`[data-section="${sectionId}"]`);

        if (!targetSection || !targetButton) {
            console.warn(`Section or button not found: ${sectionId}`);
            return;
        }

        // Update active button
        this.updateActiveButton(targetButton);

        // Update active section
        this.updateActiveSection(targetSection, sectionId);

        // Store current section
        this.currentSection = sectionId;

        // Trigger section change callbacks
        this.triggerSectionChangeCallback(sectionId);

        // Update URL hash (optional - for bookmarkable URLs)
        this.updateUrlHash(sectionId);
    }

    /**
     * Update active navigation button
     * @param {HTMLElement} targetButton - Button to make active
     */
    updateActiveButton(targetButton) {
        this.navButtons.forEach(btn => btn.classList.remove('active'));
        targetButton.classList.add('active');
    }

    /**
     * Update active section with smooth transition
     * @param {HTMLElement} targetSection - Section to make active
     * @param {string} sectionId - Section ID for analytics
     */
    updateActiveSection(targetSection, sectionId) {
        // Hide all sections
        this.sections.forEach(section => {
            section.classList.remove('active');
        });

        // Show target section with animation
        setTimeout(() => {
            targetSection.classList.add('active');
        }, 50); // Small delay for smooth transition

        // Scroll to top of new section
        this.scrollToTop();
    }

    /**
     * Activate the default section (usually home)
     */
    activateDefaultSection() {
        // Check URL hash first
        const hash = window.location.hash.substring(1);
        if (hash && document.getElementById(hash)) {
            this.navigateToSection(hash);
        } else {
            // Default to home section
            this.navigateToSection('home');
        }
    }

    /**
     * Update URL hash for bookmarkable URLs
     * @param {string} sectionId - Section ID to add to URL
     */
    updateUrlHash(sectionId) {
        if (history.pushState) {
            history.pushState(null, null, `#${sectionId}`);
        } else {
            window.location.hash = sectionId;
        }
    }

    /**
     * Scroll smoothly to the top of the page
     */
    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    /**
     * Register a callback for section changes
     * @param {string} sectionId - Section ID to listen for
     * @param {function} callback - Function to call when section becomes active
     */
    onSectionChange(sectionId, callback) {
        if (!this.sectionChangeCallbacks.has(sectionId)) {
            this.sectionChangeCallbacks.set(sectionId, []);
        }
        this.sectionChangeCallbacks.get(sectionId).push(callback);
    }

    /**
     * Trigger callbacks for section changes
     * @param {string} sectionId - Section that became active
     */
    triggerSectionChangeCallback(sectionId) {
        const callbacks = this.sectionChangeCallbacks.get(sectionId);
        if (callbacks) {
            callbacks.forEach(callback => {
                try {
                    callback(sectionId);
                } catch (error) {
                    console.error(`Error in section change callback for ${sectionId}:`, error);
                }
            });
        }
    }

    /**
     * Get current active section ID
     * @returns {string} - Current section ID
     */
    getCurrentSection() {
        return this.currentSection;
    }

    /**
     * Check if a section is currently active
     * @param {string} sectionId - Section ID to check
     * @returns {boolean} - True if section is active
     */
    isSectionActive(sectionId) {
        return this.currentSection === sectionId;
    }

    /**
     * Get all available sections
     * @returns {Array} - Array of section objects with id and title
     */
    getAvailableSections() {
        return Array.from(this.sections).map(section => ({
            id: section.id,
            title: section.querySelector('h2')?.textContent || section.id,
            element: section
        }));
    }

    /**
     * Set up browser back/forward button handling
     */
    setupBrowserNavigation() {
        window.addEventListener('popstate', (event) => {
            const hash = window.location.hash.substring(1);
            if (hash && document.getElementById(hash)) {
                this.navigateToSection(hash);
            } else {
                this.navigateToSection('home');
            }
        });
    }

    /**
     * Add a new section dynamically
     * @param {string} sectionId - ID of the new section
     * @param {string} buttonText - Text for the navigation button
     * @param {HTMLElement} sectionElement - The section element
     */
    addSection(sectionId, buttonText, sectionElement) {
        // Add button to navigation
        const nav = document.querySelector('.main-nav');
        if (nav) {
            const button = document.createElement('button');
            button.className = 'nav-btn';
            button.setAttribute('data-section', sectionId);
            button.textContent = buttonText;

            button.addEventListener('click', () => {
                this.navigateToSection(sectionId);
            });

            nav.appendChild(button);
            this.navButtons = document.querySelectorAll('.nav-btn'); // Refresh list
        }

        // Add section to main content
        const main = document.querySelector('main');
        if (main) {
            main.appendChild(sectionElement);
            this.sections = document.querySelectorAll('.content-section'); // Refresh list
        }
    }

    /**
     * Remove a section dynamically
     * @param {string} sectionId - ID of the section to remove
     */
    removeSection(sectionId) {
        // Remove button
        const button = document.querySelector(`[data-section="${sectionId}"]`);
        if (button) {
            button.remove();
        }

        // Remove section
        const section = document.getElementById(sectionId);
        if (section) {
            section.remove();
        }

        // If this was the current section, navigate to home
        if (this.currentSection === sectionId) {
            this.navigateToSection('home');
        }

        // Refresh element lists
        this.initializeElements();
    }

    /**
     * Enable or disable a navigation button
     * @param {string} sectionId - Section ID
     * @param {boolean} enabled - Whether to enable the button
     */
    setSectionEnabled(sectionId, enabled) {
        const button = document.querySelector(`[data-section="${sectionId}"]`);
        if (button) {
            button.disabled = !enabled;
            button.style.opacity = enabled ? '1' : '0.5';
        }
    }

    /**
     * Highlight a navigation button (e.g., for notifications)
     * @param {string} sectionId - Section ID
     * @param {boolean} highlight - Whether to highlight
     */
    highlightSection(sectionId, highlight = true) {
        const button = document.querySelector(`[data-section="${sectionId}"]`);
        if (button) {
            if (highlight) {
                button.classList.add('highlight');
            } else {
                button.classList.remove('highlight');
            }
        }
    }
}