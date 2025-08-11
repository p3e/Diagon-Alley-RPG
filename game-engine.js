// Game Engine for Diagon Alley

window.gameEngine = {
    // Core game systems
    systems: {
        character: null,
        inventory: null,
        shops: null,
        quests: null,
        achievements: null
    },
    
    // Game state management
    state: {
        current: 'loading',
        previous: null,
        transitions: []
    },
    
    // Utility functions
    utils: {
        random: (min, max) => Math.floor(Math.random() * (max - min + 1)) + min,
        clamp: (value, min, max) => Math.min(Math.max(value, min), max),
        lerp: (start, end, factor) => start + (end - start) * factor
    },
    
    // Event system
    events: {
        listeners: {},
        emit: function(event, data) {
            if (this.listeners[event]) {
                this.listeners[event].forEach(callback => callback(data));
            }
        },
        on: function(event, callback) {
            if (!this.listeners[event]) {
                this.listeners[event] = [];
            }
            this.listeners[event].push(callback);
        }
    }
};
