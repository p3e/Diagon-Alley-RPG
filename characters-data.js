// Character System Data for Diagon Alley

window.characterData = {
    houses: {
        gryffindor: {
            name: 'Gryffindor',
            symbol: '🦁',
            colors: ['#dc2626', '#fbbf24'],
            traits: ['Bravery', 'Courage', 'Determination', 'Chivalry'],
            founder: 'Godric Gryffindor',
            description: 'Where dwell the brave at heart, their daring, nerve, and chivalry set Gryffindors apart.',
            bonuses: {
                courage: 10,
                bravery: 10,
                dueling: 5
            }
        },
        slytherin: {
            name: 'Slytherin',
            symbol: '🐍',
            colors: ['#059669', '#10b981'],
            traits: ['Ambition', 'Cunning', 'Resourcefulness', 'Leadership'],
            founder: 'Salazar Slytherin',
            description: 'Or perhaps in Slytherin, you\'ll make your real friends, those cunning folk use any means.',
            bonuses: {
                ambition: 10,
                cunning: 10,
                leadership: 5
            }
        },
        ravenclaw: {
            name: 'Ravenclaw',
            symbol: '🦅',
            colors: ['#1e40af', '#3b82f6'],
            traits: ['Wisdom', 'Creativity', 'Learning', 'Intelligence'],
            founder: 'Rowena Ravenclaw',
            description: 'Wit beyond measure is man\'s greatest treasure.',
            bonuses: {
                wisdom: 10,
                intelligence: 10,
                knowledge: 5
            }
        },
        hufflepuff: {
            name: 'Hufflepuff',
            symbol: '🦡',
            colors: ['#d97706', '#f59e0b'],
            traits: ['Loyalty', 'Patience', 'Hard Work', 'Fair Play'],
            founder: 'Helga Hufflepuff',
            description: 'Where they are just and loyal, those patient Hufflepuffs are true and unafraid of toil.',
            bonuses: {
                loyalty: 10,
                patience: 10,
                herbology: 5
            }
        }
    },
    
    stats: {
        primary: ['Charms', 'Transfiguration', 'Potions', 'Herbology', 'Defense', 'Flying'],
        secondary: ['Intelligence', 'Wisdom', 'Courage', 'Ambition', 'Loyalty', 'Creativity'],
        magical: ['Magic Power', 'Spell Accuracy', 'Wand Compatibility', 'Magical Resistance']
    },
    
    levels: {
        requirements: [0, 1000, 2500, 5000, 10000, 20000, 35000, 55000, 80000, 120000],
        rewards: {
            energy: [100, 110, 120, 130, 140, 150, 160, 170, 180, 190],
            galleons: [100, 150, 200, 300, 400, 500, 600, 700, 800, 1000]
        }
    }
};
