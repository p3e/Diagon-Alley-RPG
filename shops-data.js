// Comprehensive Shop Data for Diagon Alley

window.shopData = {
    'leaky-cauldron': {
        name: 'The Leaky Cauldron',
        description: 'Historic pub and entrance to Diagon Alley from Muggle London',
        items: [
            {
                id: 'butterbeer',
                name: 'Butterbeer',
                icon: '🍺',
                description: 'Warm, frothy drink with a slight butterscotch taste',
                price: 2,
                rarity: 'common',
                type: 'consumable',
                effects: { energy: 5, happiness: 3 }
            },
            {
                id: 'firewhisky',
                name: 'Firewhisky',
                icon: '🥃',
                description: 'Strong wizarding spirit that burns going down',
                price: 5,
                rarity: 'uncommon',
                type: 'consumable',
                effects: { courage: 5, warmth: 8 }
            },
            {
                id: 'pumpkin-pasties',
                name: 'Pumpkin Pasties',
                icon: '🥧',
                description: 'Delicious pastries filled with spiced pumpkin',
                price: 1,
                rarity: 'common',
                type: 'consumable',
                effects: { energy: 3, satisfaction: 4 }
            },
            {
                id: 'cauldron-cake',
                name: 'Cauldron Cake',
                icon: '🧁',
                description: 'Magical cake that bubbles and steams when eaten',
                price: 3,
                rarity: 'uncommon',
                type: 'consumable',
                effects: { energy: 6, magic: 2 }
            }
        ]
    },

    'flourish-botts': {
        name: 'Flourish & Blotts',
        description: 'Premier magical bookstore and literature emporium',
        items: [
            {
                id: 'standard-book-spells',
                name: 'The Standard Book of Spells',
                icon: '📖',
                description: 'Essential textbook for every young wizard',
                price: 15,
                rarity: 'common',
                type: 'equipment',
                stats: { knowledge: 10, magic: 5 }
            },
            {
                id: 'history-magic',
                name: 'A History of Magic',
                icon: '📚',
                description: 'Comprehensive magical history by Bathilda Bagshot',
                price: 20,
                rarity: 'uncommon',
                type: 'equipment',
                stats: { knowledge: 15, wisdom: 8 }
            },
            {
                id: 'divination-ages',
                name: 'Divination Through the Ages',
                icon: '🔮',
                description: 'Master the art of seeing the future',
                price: 25,
                rarity: 'uncommon',
                type: 'equipment',
                stats: { divination: 12, intuition: 6 }
            },
            {
                id: 'dragon-species',
                name: 'Dragon Species of Great Britain',
                icon: '🐉',
                description: 'Complete guide to magical dragons and their care',
                price: 30,
                rarity: 'rare',
                type: 'equipment',
                stats: { knowledge: 20, creature: 15 }
            },
            {
                id: 'magical-herbs',
                name: 'One Thousand Magical Herbs',
                icon: '🌿',
                description: 'Comprehensive guide to magical botanicals',
                price: 35,
                rarity: 'rare',
                type: 'equipment',
                stats: { herbology: 18, knowledge: 12 }
            },
            {
                id: 'advanced-potions',
                name: 'Advanced Potion-Making',
                icon: '🧪',
                description: 'Libatius Borage\'s masterwork on potion brewing',
                price: 40,
                rarity: 'epic',
                type: 'equipment',
                stats: { potions: 25, knowledge: 15 }
            }
        ]
    },

    'ollivanders': {
        name: 'Ollivanders',
        description: 'Makers of Fine Wands since 382 B.C.',
        items: [
            {
                id: 'holly-phoenix',
                name: 'Holly & Phoenix Feather',
                icon: '🪄',
                description: '11 inches, supple. The wand chooses the wizard.',
                price: 50,
                rarity: 'epic',
                type: 'equipment',
                stats: { magic: 30, power: 25, loyalty: 20 }
            },
            {
                id: 'vine-dragon',
                name: 'Vine & Dragon Heartstring',
                icon: '✨',
                description: '10¾ inches, unyielding. Perfect for charms.',
                price: 45,
                rarity: 'rare',
                type: 'equipment',
                stats: { magic: 25, charms: 20, flexibility: 15 }
            },
            {
                id: 'blackthorn-unicorn',
                name: 'Blackthorn & Unicorn Hair',
                icon: '🌙',
                description: '13 inches, rigid. Powerful and mysterious.',
                price: 55,
                rarity: 'epic',
                type: 'equipment',
                stats: { magic: 35, power: 30, mystery: 25 }
            },
            {
                id: 'elder-thestral',
                name: 'Elder & Thestral Hair',
                icon: '⚡',
                description: '15 inches. The most powerful wand ever made.',
                price: 100,
                rarity: 'legendary',
                type: 'equipment',
                stats: { magic: 50, power: 45, destiny: 40 }
            },
            {
                id: 'rosewood-phoenix',
                name: 'Rosewood & Phoenix Feather',
                icon: '🔥',
                description: '12 inches, flexible. Excellent for healing magic.',
                price: 40,
                rarity: 'rare',
                type: 'equipment',
                stats: { magic: 22, healing: 20, compassion: 15 }
            },
            {
                id: 'oak-dragon',
                name: 'Oak & Dragon Heartstring',
                icon: '🌟',
                description: '11½ inches, quite bendy. Perfect for dueling.',
                price: 48,
                rarity: 'rare',
                type: 'equipment',
                stats: { magic: 28, dueling: 25, strength: 18 }
            }
        ]
    },

    'apothecary': {
        name: 'Apothecary',
        description: 'Potions, ingredients, and magical remedies',
        items: [
            {
                id: 'billywig-stings',
                name: 'Dried Billywig Stings',
                icon: '🍄',
                description: 'Causes giddiness and levitation. Use sparingly!',
                price: 8,
                rarity: 'uncommon',
                type: 'consumable',
                effects: { levitation: 5, giddiness: 3 }
            },
            {
                id: 'lacewing-flies',
                name: 'Lacewing Flies',
                icon: '🦎',
                description: 'Essential ingredient for Polyjuice Potion',
                price: 12,
                rarity: 'rare',
                type: 'consumable',
                effects: { transformation: 8, magic: 4 }
            },
            {
                id: 'moonstone',
                name: 'Moonstone',
                icon: '🌙',
                description: 'Powdered for love potions and healing draughts',
                price: 15,
                rarity: 'uncommon',
                type: 'consumable',
                effects: { love: 6, healing: 4 }
            },
            {
                id: 'boomslang-skin',
                name: 'Boomslang Skin',
                icon: '🐍',
                description: 'Rare ingredient. Handle with extreme care.',
                price: 25,
                rarity: 'epic',
                type: 'consumable',
                effects: { transformation: 15, danger: 10 }
            },
            {
                id: 'acromantula-venom',
                name: 'Acromantula Venom',
                icon: '🕷️',
                description: 'Highly valuable and extremely dangerous',
                price: 50,
                rarity: 'legendary',
                type: 'consumable',
                effects: { poison: 20, value: 25 }
            },
            {
                id: 'fluxweed',
                name: 'Fluxweed',
                icon: '🌸',
                description: 'Must be picked at full moon for potency',
                price: 18,
                rarity: 'rare',
                type: 'consumable',
                effects: { transformation: 12, lunar: 8 }
            },
            {
                id: 'unicorn-hair',
                name: 'Unicorn Hair',
                icon: '🦄',
                description: 'For healing potions and wand cores',
                price: 35,
                rarity: 'epic',
                type: 'consumable',
                effects: { healing: 20, purity: 15 }
            },
            {
                id: 'phoenix-feather',
                name: 'Phoenix Feather',
                icon: '🔥',
                description: 'Rare and powerful magical ingredient',
                price: 75,
                rarity: 'legendary',
                type: 'consumable',
                effects: { rebirth: 30, power: 25 }
            }
        ]
    },

    'eeylops': {
        name: 'Eeylops Owl Emporium',
        description: 'Finest owls for magical post delivery',
        items: [
            {
                id: 'snowy-owl',
                name: 'Snowy Owl',
                icon: '🦉',
                description: 'Like Hedwig! Loyal and intelligent companion.',
                price: 60,
                rarity: 'rare',
                type: 'equipment',
                stats: { loyalty: 25, intelligence: 20, delivery: 30 }
            },
            {
                id: 'tawny-owl',
                name: 'Tawny Owl',
                icon: '🌙',
                description: 'Excellent for nighttime deliveries',
                price: 45,
                rarity: 'uncommon',
                type: 'equipment',
                stats: { stealth: 20, night: 25, delivery: 18 }
            },
            {
                id: 'great-horned-owl',
                name: 'Great Horned Owl',
                icon: '⚡',
                description: 'Fast and reliable postal service',
                price: 55,
                rarity: 'rare',
                type: 'equipment',
                stats: { speed: 30, reliability: 25, delivery: 22 }
            },
            {
                id: 'barn-owl',
                name: 'Barn Owl',
                icon: '🍯',
                description: 'Gentle nature, perfect for beginners',
                price: 35,
                rarity: 'common',
                type: 'equipment',
                stats: { gentleness: 20, training: 15, delivery: 12 }
            },
            {
                id: 'eagle-owl',
                name: 'Eagle Owl',
                icon: '🌟',
                description: 'Majestic and powerful, like Malfoy\'s owl',
                price: 70,
                rarity: 'epic',
                type: 'equipment',
                stats: { majesty: 30, power: 25, delivery: 35 }
            },
            {
                id: 'screech-owl',
                name: 'Screech Owl',
                icon: '🎭',
                description: 'Small but fierce, great personality',
                price: 40,
                rarity: 'uncommon',
                type: 'equipment',
                stats: { fierceness: 18, personality: 20, delivery: 15 }
            }
        ]
    },

    'gringotts': {
        name: 'Gringotts Bank',
        description: 'Wizarding Bank & Vaults - Fortius Quo Fidelius',
        items: [
            {
                id: 'new-vault',
                name: 'Open New Vault',
                icon: '🏛️',
                description: 'Secure your galleons with goblin protection',
                price: 100,
                rarity: 'rare',
                type: 'service',
                effects: { security: 50, storage: 100 }
            },
            {
                id: 'currency-exchange',
                name: 'Currency Exchange',
                icon: '💰',
                description: 'Convert Muggle money to wizard currency',
                price: 20,
                rarity: 'common',
                type: 'service',
                effects: { conversion: 25, convenience: 20 }
            },
            {
                id: 'high-security-vault',
                name: 'High Security Vault',
                icon: '🔐',
                description: 'Maximum protection for valuable items',
                price: 200,
                rarity: 'epic',
                type: 'service',
                effects: { security: 100, protection: 80 }
            },
            {
                id: 'dragon-vault',
                name: 'Dragon-Guarded Vault',
                icon: '🐉',
                description: 'Ultimate security for priceless treasures',
                price: 500,
                rarity: 'legendary',
                type: 'service',
                effects: { security: 200, prestige: 150 }
            },
            {
                id: 'lightning-cart',
                name: 'Lightning-Fast Cart',
                icon: '⚡',
                description: 'Express service to deep vaults',
                price: 50,
                rarity: 'uncommon',
                type: 'service',
                effects: { speed: 40, excitement: 30 }
            },
            {
                id: 'vault-key',
                name: 'Vault Key Service',
                icon: '🔑',
                description: 'Traditional goblin-made keys',
                price: 30,
                rarity: 'common',
                type: 'service',
                effects: { access: 25, tradition: 20 }
            }
        ]
    },

    'menagerie': {
        name: 'Magical Menagerie',
        description: 'Magical creatures and pet supplies',
        items: [
            {
                id: 'kneazle',
                name: 'Kneazle',
                icon: '🐱',
                description: 'Like Crookshanks! Intelligent magical cats.',
                price: 80,
                rarity: 'epic',
                type: 'equipment',
                stats: { intelligence: 30, loyalty: 25, magic: 20 }
            },
            {
                id: 'chocolate-frogs',
                name: 'Chocolate Frogs',
                icon: '🐸',
                description: 'Magical treats that hop around!',
                price: 5,
                rarity: 'common',
                type: 'consumable',
                effects: { happiness: 8, energy: 3, fun: 10 }
            },
            {
                id: 'acromantula',
                name: 'Acromantula',
                icon: '🕷️',
                description: 'Giant magical spiders. Handle with care!',
                price: 150,
                rarity: 'legendary',
                type: 'equipment',
                stats: { danger: 50, power: 40, fear: 35 }
            },
            {
                id: 'corn-snake',
                name: 'Corn Snake',
                icon: '🐍',
                description: 'Non-venomous and friendly companions',
                price: 25,
                rarity: 'common',
                type: 'equipment',
                stats: { friendliness: 20, safety: 25, companionship: 18 }
            },
            {
                id: 'fire-salamander',
                name: 'Fire Salamander',
                icon: '🦎',
                description: 'Thrives in magical flames and heat',
                price: 45,
                rarity: 'uncommon',
                type: 'equipment',
                stats: { fire: 30, heat: 25, magic: 15 }
            },
            {
                id: 'pygmy-puffs',
                name: 'Pygmy Puffs',
                icon: '🐭',
                description: 'Adorable fluffy pink creatures from Weasleys\'',
                price: 35,
                rarity: 'uncommon',
                type: 'equipment',
                stats: { cuteness: 30, fluffiness: 25, happiness: 20 }
            }
        ]
    },

    'twilfitt': {
        name: 'Twilfitt & Tattings',
        description: 'Robes & Formal Wear for the discerning wizard',
        items: [
            {
                id: 'formal-robes',
                name: 'Formal Robes',
                icon: '👗',
                description: 'Elegant robes for special occasions',
                price: 75,
                rarity: 'rare',
                type: 'equipment',
                stats: { style: 30, elegance: 25, defense: 15 }
            },
            {
                id: 'dress-robes',
                name: 'Dress Robes',
                icon: '🎭',
                description: 'Sophisticated attire for formal events',
                price: 90,
                rarity: 'rare',
                type: 'equipment',
                stats: { sophistication: 35, style: 30, charm: 20 }
            },
            {
                id: 'evening-gown',
                name: 'Evening Gown',
                icon: '👸',
                description: 'Stunning gown for magical galas',
                price: 120,
                rarity: 'epic',
                type: 'equipment',
                stats: { beauty: 40, elegance: 35, charm: 30 }
            },
            {
                id: 'tailored-suit',
                name: 'Tailored Suit',
                icon: '🎩',
                description: 'Perfectly fitted wizarding business attire',
                price: 85,
                rarity: 'rare',
                type: 'equipment',
                stats: { professionalism: 30, style: 25, confidence: 20 }
            }
        ]
    },

    'quality-quidditch': {
        name: 'Quality Quidditch Supplies',
        description: 'Brooms & Equipment for the serious Quidditch player',
        items: [
            {
                id: 'nimbus-2000',
                name: 'Nimbus 2000',
                icon: '🏆',
                description: 'Professional racing broom - Harry\'s first!',
                price: 200,
                rarity: 'epic',
                type: 'equipment',
                stats: { speed: 40, agility: 35, racing: 30 }
            },
            {
                id: 'firebolt',
                name: 'Firebolt',
                icon: '🔥',
                description: 'Ultimate racing broom - the fastest available',
                price: 500,
                rarity: 'legendary',
                type: 'equipment',
                stats: { speed: 60, power: 50, prestige: 40 }
            },
            {
                id: 'quaffle',
                name: 'Quaffle',
                icon: '⚽',
                description: 'Standard Quidditch ball for scoring',
                price: 25,
                rarity: 'common',
                type: 'equipment',
                stats: { scoring: 20, durability: 15, game: 25 }
            },
            {
                id: 'bludger',
                name: 'Bludger',
                icon: '🏐',
                description: 'Dangerous ball that attacks players',
                price: 40,
                rarity: 'uncommon',
                type: 'equipment',
                stats: { danger: 30, attack: 25, strategy: 20 }
            },
            {
                id: 'golden-snitch',
                name: 'Golden Snitch',
                icon: '🌟',
                description: 'Tiny golden ball that ends the game',
                price: 100,
                rarity: 'epic',
                type: 'equipment',
                stats: { speed: 50, elusiveness: 45, victory: 40 }
            }
        ]
    },

    'wiseacre': {
        name: 'Wiseacre\'s Wizarding Equipment',
        description: 'Magical instruments and advanced wizarding tools',
        items: [
            {
                id: 'remembrall',
                name: 'Remembrall',
                icon: '🔴',
                description: 'Turns red when you\'ve forgotten something',
                price: 15,
                rarity: 'uncommon',
                type: 'equipment',
                stats: { memory: 20, reminder: 25, help: 15 }
            },
            {
                id: 'secrecy-sensor',
                name: 'Secrecy Sensor',
                icon: '📡',
                description: 'Detects lies and concealment',
                price: 35,
                rarity: 'rare',
                type: 'equipment',
                stats: { detection: 30, truth: 25, security: 20 }
            },
            {
                id: 'marauder-map',
                name: 'Marauder\'s Map',
                icon: '🗺️',
                description: 'Shows everyone\'s location in Hogwarts',
                price: 200,
                rarity: 'legendary',
                type: 'equipment',
                stats: { tracking: 50, knowledge: 40, mischief: 35 }
            },
            {
                id: 'time-turner',
                name: 'Time-Turner',
                icon: '⏰',
                description: 'Allows travel back in time (Ministry approved)',
                price: 1000,
                rarity: 'mythic',
                type: 'equipment',
                stats: { time: 100, power: 80, danger: 60 }
            }
        ]
    },

    'scribbulus': {
        name: 'Scribbulus Writing Implements',
        description: 'Magical writing supplies and enchanted stationery',
        items: [
            {
                id: 'self-inking-quill',
                name: 'Self-Inking Quill',
                icon: '✒️',
                description: 'Never runs out of ink - perfect for essays',
                price: 12,
                rarity: 'common',
                type: 'equipment',
                stats: { convenience: 20, writing: 15, efficiency: 18 }
            },
            {
                id: 'spell-checking-quill',
                name: 'Spell-Checking Quill',
                icon: '🔍',
                description: 'Automatically corrects spelling mistakes',
                price: 25,
                rarity: 'uncommon',
                type: 'equipment',
                stats: { accuracy: 25, learning: 20, help: 18 }
            },
            {
                id: 'parchment-roll',
                name: 'Parchment Roll',
                icon: '📜',
                description: 'High-quality writing surface for important documents',
                price: 8,
                rarity: 'common',
                type: 'consumable',
                effects: { quality: 15, writing: 10, tradition: 12 }
            },
            {
                id: 'enchanted-ink',
                name: 'Enchanted Ink',
                icon: '🖋️',
                description: 'Ink that changes color based on your mood',
                price: 18,
                rarity: 'uncommon',
                type: 'consumable',
                effects: { emotion: 20, creativity: 15, fun: 12 }
            }
        ]
    },

    'potage': {
        name: 'Potage\'s Cauldron Shop',
        description: 'Cauldrons and magical cooking equipment',
        items: [
            {
                id: 'standard-cauldron',
                name: 'Standard Cauldron',
                icon: '🍲',
                description: 'Basic cauldron for beginner potions',
                price: 20,
                rarity: 'common',
                type: 'equipment',
                stats: { brewing: 15, capacity: 20, durability: 18 }
            },
            {
                id: 'pewter-cauldron',
                name: 'Pewter Cauldron',
                icon: '⚗️',
                description: 'Medium-grade cauldron for intermediate potions',
                price: 45,
                rarity: 'uncommon',
                type: 'equipment',
                stats: { brewing: 25, capacity: 30, quality: 22 }
            },
            {
                id: 'brass-cauldron',
                name: 'Brass Cauldron',
                icon: '🥘',
                description: 'High-quality cauldron for advanced potions',
                price: 80,
                rarity: 'rare',
                type: 'equipment',
                stats: { brewing: 35, capacity: 40, precision: 30 }
            },
            {
                id: 'golden-cauldron',
                name: 'Golden Cauldron',
                icon: '🏆',
                description: 'Luxury cauldron for master potioneers',
                price: 150,
                rarity: 'epic',
                type: 'equipment',
                stats: { brewing: 50, capacity: 60, prestige: 40 }
            }
        ]
    },

    'madam-malkins': {
        name: 'Madam Malkin\'s Robes',
        description: 'School uniforms and everyday wizarding wear',
        items: [
            {
                id: 'school-robes',
                name: 'School Robes',
                icon: '🎓',
                description: 'Standard Hogwarts uniform robes',
                price: 30,
                rarity: 'common',
                type: 'equipment',
                stats: { protection: 20, conformity: 25, tradition: 18 }
            },
            {
                id: 'house-scarf',
                name: 'House Scarf',
                icon: '🧣',
                description: 'Woolen scarf in your house colors',
                price: 15,
                rarity: 'common',
                type: 'equipment',
                stats: { warmth: 20, pride: 25, loyalty: 18 }
            },
            {
                id: 'winter-cloak',
                name: 'Winter Cloak',
                icon: '🧥',
                description: 'Heavy cloak for cold weather',
                price: 55,
                rarity: 'uncommon',
                type: 'equipment',
                stats: { warmth: 35, protection: 25, style: 20 }
            },
            {
                id: 'dress-shoes',
                name: 'Dress Shoes',
                icon: '👞',
                description: 'Formal footwear for special occasions',
                price: 25,
                rarity: 'common',
                type: 'equipment',
                stats: { style: 20, comfort: 15, elegance: 18 }
            }
        ]
    },

    'florean-fortescue': {
        name: 'Florean Fortescue\'s Ice Cream Parlor',
        description: 'Magical ice cream and frozen treats',
        items: [
            {
                id: 'chocolate-chip',
                name: 'Chocolate Chip Ice Cream',
                icon: '🍦',
                description: 'Classic vanilla with magical chocolate chips',
                price: 3,
                rarity: 'common',
                type: 'consumable',
                effects: { happiness: 8, energy: 3, satisfaction: 10 }
            },
            {
                id: 'butterbeer-float',
                name: 'Butterbeer Float',
                icon: '🥤',
                description: 'Butterbeer with vanilla ice cream',
                price: 5,
                rarity: 'uncommon',
                type: 'consumable',
                effects: { happiness: 12, energy: 6, magic: 4 }
            },
            {
                id: 'pumpkin-ice',
                name: 'Pumpkin Ice Cream',
                icon: '🎃',
                description: 'Seasonal pumpkin-flavored treat',
                price: 4,
                rarity: 'uncommon',
                type: 'consumable',
                effects: { seasonal: 15, happiness: 10, warmth: 8 }
            },
            {
                id: 'mint-choc-chip',
                name: 'Mint Chocolate Chip',
                icon: '🌿',
                description: 'Refreshing mint with chocolate pieces',
                price: 4,
                rarity: 'uncommon',
                type: 'consumable',
                effects: { refreshment: 12, happiness: 8, energy: 5 }
            }
        ]
    },

    'weasleys-wizard': {
        name: 'Weasleys\' Wizard Wheezes',
        description: 'Joke Shop & Novelties - "Why be you when you can be me?"',
        items: [
            {
                id: 'extendable-ears',
                name: 'Extendable Ears',
                icon: '👂',
                description: 'Listen in on conversations from afar',
                price: 20,
                rarity: 'uncommon',
                type: 'equipment',
                stats: { eavesdropping: 25, stealth: 20, mischief: 30 }
            },
            {
                id: 'puking-pastilles',
                name: 'Puking Pastilles',
                icon: '🤢',
                description: 'Make someone sick (for a short time)',
                price: 15,
                rarity: 'uncommon',
                type: 'consumable',
                effects: { sickness: 20, mischief: 25, revenge: 15 }
            },
            {
                id: 'skiving-snackbox',
                name: 'Skiving Snackbox',
                icon: '📦',
                description: 'Various sweets that cause different symptoms',
                price: 25,
                rarity: 'rare',
                type: 'equipment',
                stats: { deception: 30, variety: 25, mischief: 35 }
            },
            {
                id: 'love-potion',
                name: 'Love Potion',
                icon: '💕',
                description: 'Makes someone fall in love (temporarily)',
                price: 35,
                rarity: 'rare',
                type: 'consumable',
                effects: { love: 40, manipulation: 30, danger: 25 }
            },
            {
                id: 'portable-swamp',
                name: 'Portable Swamp',
                icon: '🌊',
                description: 'Creates a small swamp anywhere',
                price: 45,
                rarity: 'epic',
                type: 'equipment',
                stats: { chaos: 40, fun: 35, destruction: 30 }
            }
        ]
    },

    'sugarplums': {
        name: 'Sugarplum\'s Sweets',
        description: 'Magical confectionery and enchanted treats',
        items: [
            {
                id: 'chocolate-frogs',
                name: 'Chocolate Frogs',
                icon: '🐸',
                description: 'Famous wizarding chocolate that hops around',
                price: 5,
                rarity: 'common',
                type: 'consumable',
                effects: { happiness: 10, energy: 4, fun: 12 }
            },
            {
                id: 'bertie-botts',
                name: 'Bertie Bott\'s Every Flavour Beans',
                icon: '🍬',
                description: 'Every flavor imaginable - some quite horrible!',
                price: 8,
                rarity: 'uncommon',
                type: 'consumable',
                effects: { surprise: 25, fun: 20, risk: 15 }
            },
            {
                id: 'drooble-gum',
                name: 'Drooble\'s Best Blowing Gum',
                icon: '🫧',
                description: 'Creates bright blue bubbles that float',
                price: 3,
                rarity: 'common',
                type: 'consumable',
                effects: { fun: 15, entertainment: 12, bubbles: 20 }
            },
            {
                id: 'fizzing-whizzbee',
                name: 'Fizzing Whizzbee',
                icon: '🍯',
                description: 'Makes you levitate a few inches off the ground',
                price: 12,
                rarity: 'uncommon',
                type: 'consumable',
                effects: { levitation: 20, fun: 18, magic: 15 }
            },
            {
                id: 'pepper-imps',
                name: 'Pepper Imps',
                icon: '🔥',
                description: 'Makes you breathe fire for a short time',
                price: 15,
                rarity: 'rare',
                type: 'consumable',
                effects: { fire: 25, power: 20, danger: 18 }
            }
        ]
    },

    'rosmerta': {
        name: 'Madam Rosmerta\'s',
        description: 'Fine wizarding beverages and spirits',
        items: [
            {
                id: 'butterbeer-premium',
                name: 'Premium Butterbeer',
                icon: '🍺',
                description: 'Highest quality butterbeer, aged to perfection',
                price: 8,
                rarity: 'uncommon',
                type: 'consumable',
                effects: { happiness: 15, warmth: 12, quality: 20 }
            },
            {
                id: 'firewhisky-aged',
                name: 'Aged Firewhisky',
                icon: '🥃',
                description: 'Century-old firewhisky with complex flavors',
                price: 25,
                rarity: 'epic',
                type: 'consumable',
                effects: { sophistication: 30, warmth: 25, prestige: 20 }
            },
            {
                id: 'mead',
                name: 'Honey Mead',
                icon: '🍯',
                description: 'Traditional wizarding mead made with magical honey',
                price: 15,
                rarity: 'uncommon',
                type: 'consumable',
                effects: { tradition: 20, sweetness: 18, warmth: 15 }
            },
            {
                id: 'elderflower-wine',
                name: 'Elderflower Wine',
                icon: '🍷',
                description: 'Delicate wine made from magical elderflowers',
                price: 35,
                rarity: 'rare',
                type: 'consumable',
                effects: { elegance: 25, delicacy: 20, sophistication: 18 }
            },
            {
                id: 'pumpkin-juice',
                name: 'Pumpkin Juice',
                icon: '🎃',
                description: 'Fresh pumpkin juice, a wizarding favorite',
                price: 6,
                rarity: 'common',
                type: 'consumable',
                effects: { health: 12, tradition: 15, refreshment: 10 }
            }
        ]
    }
};

// Shop availability based on player level
window.shopLevels = {
    'leaky-cauldron': 1,
    'flourish-botts': 1,
    'ollivanders': 1,
    'apothecary': 1,
    'eeylops': 1,
    'gringotts': 10,
    'menagerie': 1,
    'twilfitt': 3,
    'quality-quidditch': 5,
    'wiseacre': 7,
    'scribbulus': 2,
    'potage': 2,
    'madam-malkins': 1,
    'florean-fortescue': 1,
    'weasleys-wizard': 3,
    'sugarplums': 1,
    'rosmerta': 4
};

// Shop categories for organization
window.shopCategories = {
    'food': ['leaky-cauldron', 'florean-fortescue', 'sugarplums', 'rosmerta'],
    'equipment': ['ollivanders', 'twilfitt', 'quality-quidditch', 'wiseacre', 'scribbulus', 'potage', 'madam-malkins'],
    'knowledge': ['flourish-botts'],
    'magic': ['apothecary', 'weasleys-wizard'],
    'creatures': ['eeylops', 'menagerie'],
    'services': ['gringotts']
};
