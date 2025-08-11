// Items System Data for Diagon Alley

window.itemsData = {
    categories: {
        equipment: {
            name: 'Equipment',
            icon: '⚔️',
            description: 'Magical tools and gear that enhance your abilities'
        },
        consumables: {
            name: 'Consumables',
            icon: '🧪',
            description: 'Items that provide temporary effects when used'
        },
        collectibles: {
            name: 'Collectibles',
            icon: '💎',
            description: 'Rare and valuable items for collectors'
        },
        materials: {
            name: 'Materials',
            icon: '🔧',
            description: 'Raw materials for crafting and potion-making'
        }
    },
    
    rarities: {
        common: {
            name: 'Common',
            color: '#9ca3af',
            dropRate: 0.6,
            value: 1.0
        },
        uncommon: {
            name: 'Uncommon',
            color: '#22c55e',
            dropRate: 0.25,
            value: 2.0
        },
        rare: {
            name: 'Rare',
            color: '#3b82f6',
            dropRate: 0.1,
            value: 5.0
        },
        epic: {
            name: 'Epic',
            color: '#9333ea',
            dropRate: 0.04,
            value: 15.0
        },
        legendary: {
            name: 'Legendary',
            color: '#f59e0b',
            dropRate: 0.008,
            value: 50.0
        },
        mythic: {
            name: 'Mythic',
            color: '#ef4444',
            dropRate: 0.002,
            value: 200.0
        }
    },
    
    effects: {
        positive: ['healing', 'energy', 'happiness', 'magic', 'strength', 'speed', 'intelligence'],
        negative: ['poison', 'weakness', 'confusion', 'fear', 'exhaustion', 'madness'],
        neutral: ['transformation', 'levitation', 'invisibility', 'teleportation', 'time']
    }
};
