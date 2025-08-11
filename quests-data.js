// Quests System Data for Diagon Alley

window.questData = {
    types: {
        shopping: {
            name: 'Shopping',
            icon: '🛍️',
            description: 'Complete shopping-related objectives'
        },
        exploration: {
            name: 'Exploration',
            icon: '🗺️',
            description: 'Explore different areas and discover secrets'
        },
        collection: {
            name: 'Collection',
            icon: '📦',
            description: 'Gather specific items or sets'
        },
        social: {
            name: 'Social',
            icon: '👥',
            description: 'Interact with other players and NPCs'
        }
    },
    
    difficulties: {
        easy: {
            name: 'Easy',
            color: '#22c55e',
            xpMultiplier: 1.0,
            galleonMultiplier: 1.0
        },
        medium: {
            name: 'Medium',
            color: '#f59e0b',
            xpMultiplier: 1.5,
            galleonMultiplier: 1.5
        },
        hard: {
            name: 'Hard',
            color: '#ef4444',
            xpMultiplier: 2.0,
            galleonMultiplier: 2.0
        }
    },
    
    rewards: {
        xp: [50, 100, 200, 500, 1000],
        galleons: [25, 50, 100, 250, 500],
        items: ['common', 'uncommon', 'rare', 'epic', 'legendary']
    }
};
