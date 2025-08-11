// Main Game Logic for Diagon Alley - Wizarding World Adventure

// Game State
let gameState = {
    player: {
        name: 'New Wizard',
        level: 1,
        experience: 0,
        experienceToNext: 1000,
        house: 'Unassigned',
        galleons: 100,
        energy: 100,
        maxEnergy: 100,
        energyRegenRate: 1, // per minute
        lastEnergyUpdate: Date.now()
    },
    inventory: {
        items: [],
        equipment: [],
        consumables: [],
        collectibles: []
    },
    achievements: [],
    settings: {
        soundEffects: true,
        backgroundMusic: true,
        animations: true,
        autoSave: true,
        theme: 'classic',
        fontSize: 'medium'
    },
    gameTime: {
        startTime: Date.now(),
        lastSave: Date.now(),
        lastQuest: Date.now()
    },
    jobs: {
        completedToday: 0,
        totalGalleonsEarned: 0,
        workStreak: 0,
        lastWorkDay: null,
        cooldowns: {}
    },
    currentShop: null,
    currentInterface: 'map'
};

// Initialize the game
document.addEventListener('DOMContentLoaded', function() {
    initializeGame();
});

function initializeGame() {
    // Load saved game data
    loadGameData();
    
    // Start loading sequence
    startLoadingSequence();
    
    // Initialize game systems
    initializeGameSystems();
    
    // Set up event listeners
    setupEventListeners();
    
    // Start game loops
    startGameLoops();
}

function startLoadingSequence() {
    const loadingScreen = document.getElementById('loadingScreen');
    const mainInterface = document.getElementById('mainInterface');
    
    // Simulate loading progress
    let progress = 0;
    const progressBar = document.querySelector('.loading-progress');
    
    const loadingInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(loadingInterval);
            
            // Complete loading
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                mainInterface.style.display = 'flex';
                
                // Initialize UI
                updateUI();
                
                // Show welcome message
                showNotification('Welcome to Diagon Alley!', 'success');
            }, 500);
        }
        
        progressBar.style.width = progress + '%';
    }, 200);
}

function initializeGameSystems() {
    // Initialize character system
    initializeCharacterSystem();
    
    // Initialize inventory system
    initializeInventorySystem();
    
    // Initialize shop system
    initializeShopSystem();
    
    // Initialize quest system
    initializeQuestSystem();
    
    // Initialize achievement system
    initializeAchievementSystem();
    
    // Initialize job system
    initializeJobSystem();
}

function setupEventListeners() {
    // Player avatar click event
    document.getElementById('playerAvatar').addEventListener('click', function() {
        toggleCharacter();
    });
    
    // Settings changes
    document.getElementById('soundEffects').addEventListener('change', function() {
        gameState.settings.soundEffects = this.checked;
        saveGameData();
    });
    
    document.getElementById('backgroundMusic').addEventListener('change', function() {
        gameState.settings.backgroundMusic = this.checked;
        saveGameData();
    });
    
    document.getElementById('animations').addEventListener('change', function() {
        gameState.settings.animations = this.checked;
        saveGameData();
    });
    
    document.getElementById('autoSave').addEventListener('change', function() {
        gameState.settings.autoSave = this.checked;
        saveGameData();
    });
    
    document.getElementById('themeSelect').addEventListener('change', function() {
        gameState.settings.theme = this.value;
        applyTheme(this.value);
        saveGameData();
    });
    
    document.getElementById('fontSizeSelect').addEventListener('change', function() {
        gameState.settings.fontSize = this.value;
        applyFontSize(this.value);
        saveGameData();
    });
    
    // Auto-save every 5 minutes
    setInterval(() => {
        if (gameState.settings.autoSave) {
            saveGameData();
        }
    }, 5 * 60 * 1000);
}

function startGameLoops() {
    // Energy regeneration loop
    setInterval(() => {
        regenerateEnergy();
    }, 60 * 1000); // Every minute
    
    // Time update loop
    setInterval(() => {
        updateTimeDisplay();
    }, 1000); // Every second
    
    // Quest availability check
    setInterval(() => {
        checkQuestAvailability();
    }, 30 * 1000); // Every 30 seconds
    
    // Job cooldown update loop
    setInterval(() => {
        updateJobCooldowns();
    }, 1000); // Every second
}

// Character System
function initializeCharacterSystem() {
    // Set initial character stats
    if (!gameState.player.house || gameState.player.house === 'Unassigned') {
        // Show house selection
        setTimeout(() => {
            showHouseSelection();
        }, 2000);
    }
}

function showHouseSelection() {
    const modalContent = `
        <h2 style="text-align: center; margin-bottom: 20px; color: var(--primary-gold);">Choose Your House</h2>
        <p style="text-align: center; margin-bottom: 30px;">The Sorting Hat will place you in the house that best suits your personality.</p>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div class="house-option" onclick="selectHouse('Gryffindor')">
                <div style="font-size: 48px; margin-bottom: 10px;">🦁</div>
                <h3 style="color: #dc2626;">Gryffindor</h3>
                <p style="font-size: 14px;">Bravery, courage, and determination</p>
            </div>
            <div class="house-option" onclick="selectHouse('Slytherin')">
                <div style="font-size: 48px; margin-bottom: 10px;">🐍</div>
                <h3 style="color: #059669;">Slytherin</h3>
                <p style="font-size: 14px;">Ambition, cunning, and resourcefulness</p>
            </div>
            <div class="house-option" onclick="selectHouse('Ravenclaw')">
                <div style="font-size: 48px; margin-bottom: 10px;">🦅</div>
                <h3 style="color: #1e40af;">Ravenclaw</h3>
                <p style="color: #1e40af;">Wisdom, creativity, and learning</p>
            </div>
            <div class="house-option" onclick="selectHouse('Hufflepuff')">
                <div style="font-size: 48px; margin-bottom: 10px;">🦡</div>
                <h3 style="color: #d97706;">Hufflepuff</h3>
                <p style="font-size: 14px;">Loyalty, patience, and hard work</p>
            </div>
        </div>
    `;
    
    showModal(modalContent);
}

function selectHouse(house) {
    gameState.player.house = house;
    updateUI();
    closeModal();
    
    // Show house-specific welcome message
    const houseMessages = {
        'Gryffindor': 'Welcome to Gryffindor! Your courage will serve you well in Diagon Alley.',
        'Slytherin': 'Welcome to Slytherin! Your ambition will help you succeed in the wizarding world.',
        'Ravenclaw': 'Welcome to Ravenclaw! Your wisdom will guide you to the best magical items.',
        'Hufflepuff': 'Welcome to Hufflepuff! Your loyalty and hard work will be rewarded.'
    };
    
    showNotification(houseMessages[house], 'success');
    
    // Unlock house-specific achievements
    unlockAchievement(`Sorted into ${house}`);
    
    saveGameData();
}

// Inventory System
function initializeInventorySystem() {
    // Add starting items
    if (gameState.inventory.items.length === 0) {
        addItemToInventory({
            id: 'starter-wand',
            name: 'Basic Wand',
            type: 'equipment',
            icon: '🪄',
            description: 'A simple wand for beginners',
            rarity: 'common',
            stats: { magic: 5 }
        });
        
        addItemToInventory({
            id: 'basic-robe',
            name: 'School Robe',
            type: 'equipment',
            icon: '👗',
            description: 'Standard wizarding school attire',
            rarity: 'common',
            stats: { defense: 3 }
        });
    }
}

function addItemToInventory(item) {
    switch (item.type) {
        case 'equipment':
            gameState.inventory.equipment.push(item);
            break;
        case 'consumable':
            gameState.inventory.consumables.push(item);
            break;
        case 'collectible':
            gameState.inventory.collectibles.push(item);
            break;
        default:
            gameState.inventory.items.push(item);
    }
    
    showNotification(`Added ${item.name} to inventory!`, 'success');
    updateInventoryDisplay();
}

// Shop System
function initializeShopSystem() {
    // Initialize shop data
    if (typeof window.shopData === 'undefined') {
        console.error('Shop data not loaded');
        return;
    }
}

function enterShop(shopName) {
    if (gameState.currentInterface === 'shop') return;
    
    gameState.currentShop = shopName;
    gameState.currentInterface = 'shop';
    
    // Hide map
    document.getElementById('alleyMap').style.display = 'none';
    
    // Show shop interface
    const shopInterface = document.getElementById('shopInterface');
    shopInterface.style.display = 'flex';
    
    // Load shop data
    loadShopData(shopName);
    
    // Update UI
    updateUI();
}

function exitShop() {
    if (gameState.currentInterface !== 'shop') return;
    
    gameState.currentShop = null;
    gameState.currentInterface = 'map';
    
    // Hide shop interface
    document.getElementById('shopInterface').style.display = 'none';
    
    // Show map
    document.getElementById('alleyMap').style.display = 'block';
    
    // Update UI
    updateUI();
}

function loadShopData(shopName) {
    const shopData = window.shopData[shopName];
    if (!shopData) return;
    
    // Update shop title and subtitle
    document.getElementById('shopTitle').textContent = shopData.name;
    document.getElementById('shopSubtitle').textContent = shopData.description;
    
    // Load shop items
    const shopContent = document.getElementById('shopContent');
    shopContent.innerHTML = '';
    
    shopData.items.forEach((item, index) => {
        const itemCard = createItemCard(item, index);
        shopContent.appendChild(itemCard);
    });
}

function createItemCard(item, index) {
    const card = document.createElement('div');
    card.className = 'item-card';
    card.style.animationDelay = (index * 0.1) + 's';
    
    card.innerHTML = `
        <div class="item-icon">${item.icon}</div>
        <div class="item-name">${item.name}</div>
        <div class="item-desc">${item.description}</div>
        <div class="item-price">${item.price} Galleons</div>
        <div class="item-rarity rarity-${item.rarity}">${item.rarity}</div>
    `;
    
    card.addEventListener('click', () => {
        interactWithShopItem(item);
    });
    
    return card;
}

function interactWithShopItem(item) {
    if (gameState.player.galleons >= item.price) {
        // Purchase item
        gameState.player.galleons -= item.price;
        addItemToInventory(item);
        
        // Add experience for shopping
        addExperience(10);
        
        // Update UI
        updateUI();
        
        // Show purchase effect
        createPurchaseEffect(event.target);
        
        showNotification(`Purchased ${item.name}!`, 'success');
    } else {
        showNotification('Not enough galleons!', 'error');
    }
}

// Quest System
function initializeQuestSystem() {
    // Initialize daily quests
    if (typeof window.questData === 'undefined') {
        console.error('Quest data not loaded');
        return;
    }
}

function checkQuestAvailability() {
    const now = Date.now();
    const timeSinceLastQuest = now - gameState.gameTime.lastQuest;
    
    // Check if enough time has passed for new quests (every 4 hours)
    if (timeSinceLastQuest >= 4 * 60 * 60 * 1000) {
        generateNewQuests();
        gameState.gameTime.lastQuest = now;
    }
}

function generateNewQuests() {
    // Generate 3 random daily quests
    const questTypes = ['shopping', 'exploration', 'collection', 'social'];
    const newQuests = [];
    
    for (let i = 0; i < 3; i++) {
        const questType = questTypes[Math.floor(Math.random() * questTypes.length)];
        const quest = generateQuest(questType);
        newQuests.push(quest);
    }
    
    // Store new quests
    gameState.dailyQuests = newQuests;
    
    showNotification('New daily quests available!', 'info');
}

function generateQuest(type) {
    const questTemplates = {
        shopping: {
            name: 'Shop Explorer',
            description: 'Visit {count} different shops in Diagon Alley',
            type: 'shopping',
            target: Math.floor(Math.random() * 3) + 2,
            reward: { galleons: 50, experience: 100 }
        },
        exploration: {
            name: 'Alley Wanderer',
            description: 'Spend {count} minutes exploring Diagon Alley',
            type: 'exploration',
            target: Math.floor(Math.random() * 10) + 5,
            reward: { galleons: 30, experience: 75 }
        },
        collection: {
            name: 'Item Collector',
            description: 'Collect {count} magical items',
            type: 'collection',
            target: Math.floor(Math.random() * 5) + 3,
            reward: { galleons: 40, experience: 80 }
        }
    };
    
    return questTemplates[type];
}

// Achievement System
function initializeAchievementSystem() {
    // Check for initial achievements
    checkInitialAchievements();
}

function checkInitialAchievements() {
    // First visit achievement
    unlockAchievement('First Steps');
    
    // House selection achievement
    if (gameState.player.house !== 'Unassigned') {
        unlockAchievement(`Sorted into ${gameState.player.house}`);
    }
}

function unlockAchievement(achievementName) {
    if (gameState.achievements.includes(achievementName)) return;
    
    gameState.achievements.push(achievementName);
    
    // Show achievement notification
    showNotification(`Achievement Unlocked: ${achievementName}!`, 'success');
    
    // Add experience for achievement
    addExperience(50);
    
    // Save game
    saveGameData();
}

// Job System
function initializeJobSystem() {
    // Initialize job data if it doesn't exist
    if (!gameState.jobs) {
        gameState.jobs = {
            completedToday: 0,
            totalGalleonsEarned: 0,
            workStreak: 0,
            lastWorkDay: null,
            cooldowns: {}
        };
    }
    
    // Check if it's a new day for work streak
    checkWorkStreak();
    
    // Update job statistics display
    updateJobStatistics();
}

function workJob(jobType) {
    const now = Date.now();
    const cooldownTime = 5 * 60 * 1000; // 5 minutes cooldown
    const lastWorkTime = gameState.jobs.cooldowns[jobType] || 0;
    
    if (now - lastWorkTime < cooldownTime) {
        const remainingTime = Math.ceil((cooldownTime - (now - lastWorkTime)) / 1000);
        showNotification(`⏰ This job is on cooldown. Try again in ${remainingTime} seconds.`, 'info');
        return;
    }
    
    // Check if player has enough energy
    if (gameState.player.energy < 5) {
        showNotification('💤 You need at least 5 energy to work. Rest and regenerate energy first.', 'error');
        showNotification('💤 You need at least 5 energy to work. Rest and regenerate energy first.', 'error');
        return;
    }
    
    // Complete the job
    gameState.player.galleons += 1;
    gameState.player.energy -= 5;
    gameState.player.experience += 10;
    
    // Update job statistics
    gameState.jobs.completedToday += 1;
    gameState.jobs.totalGalleonsEarned += 1;
    gameState.jobs.cooldowns[jobType] = now;
    
    // Check for level up
    if (gameState.player.experience >= gameState.player.experienceToNext) {
        levelUp();
    }
    
    // Check for achievements
    checkJobAchievements();
    
    // Update UI
    updateUI();
    updateJobStatistics();
    
    // Show success notification
    showNotification(`💼 Job completed! You earned 1 Galleon and 10 XP.`, 'success');
    
    // Save game
    saveGameData();
}

function checkWorkStreak() {
    const today = new Date().toDateString();
    const lastWorkDay = gameState.jobs.lastWorkDay;
    
    if (lastWorkDay !== today) {
        if (lastWorkDay && isConsecutiveDay(lastWorkDay, today)) {
            gameState.jobs.workStreak += 1;
        } else {
            gameState.jobs.workStreak = 1;
        }
        gameState.jobs.lastWorkDay = today;
        gameState.jobs.completedToday = 0;
    }
}

function isConsecutiveDay(lastDay, currentDay) {
    const last = new Date(lastDay);
    const current = new Date(currentDay);
    const diffTime = current - last;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays === 1;
}

function checkJobAchievements() {
    // Check for job completion achievements
    if (gameState.jobs.completedToday === 1 && !gameState.achievements.includes('First Job')) {
        unlockAchievement('First Job');
    }
    
    if (gameState.jobs.completedToday === 5 && !gameState.achievements.includes('Hard Worker')) {
        unlockAchievement('Hard Worker');
    }
    
    if (gameState.jobs.totalGalleonsEarned >= 10 && !gameState.achievements.includes('Galleon Collector')) {
        unlockAchievement('Galleon Collector');
    }
    
    if (gameState.jobs.workStreak >= 3 && !gameState.achievements.includes('Dedicated Worker')) {
        unlockAchievement('Dedicated Worker');
    }
}

function updateJobStatistics() {
    const jobsCompletedToday = document.getElementById('jobs-completed-today');
    const totalGalleonsEarned = document.getElementById('total-galleons-earned');
    const workStreak = document.getElementById('work-streak');
    
    if (jobsCompletedToday) jobsCompletedToday.textContent = gameState.jobs.completedToday;
    if (totalGalleonsEarned) totalGalleonsEarned.textContent = gameState.jobs.totalGalleonsEarned;
    if (workStreak) workStreak.textContent = gameState.jobs.workStreak;
    
    // Update cooldown displays
    updateJobCooldowns();
}

function updateJobCooldowns() {
    const now = Date.now();
    const cooldownTime = 5 * 60 * 1000; // 5 minutes
    
    Object.keys(gameState.jobs.cooldowns).forEach(jobType => {
        const cooldownElement = document.getElementById(`${jobType}-cooldown`);
        if (cooldownElement) {
            const lastWorkTime = gameState.jobs.cooldowns[jobType];
            const timeRemaining = cooldownTime - (now - lastWorkTime);
            
            if (timeRemaining > 0) {
                const minutes = Math.floor(timeRemaining / 60000);
                const seconds = Math.floor((timeRemaining % 60000) / 1000);
                cooldownElement.textContent = `⏰ Cooldown: ${minutes}:${seconds.toString().padStart(2, '0')}`;
                
                // Add cooldown class to job card
                const jobCard = cooldownElement.closest('.job-card');
                if (jobCard) {
                    jobCard.classList.add('cooldown');
                }
            } else {
                cooldownElement.textContent = '';
                const jobCard = cooldownElement.closest('.job-card');
                if (jobCard) {
                    jobCard.classList.remove('cooldown');
                }
            }
        }
    });
}

// Game Mechanics
function regenerateEnergy() {
    const now = Date.now();
    const timeDiff = now - gameState.player.lastEnergyUpdate;
    const minutesPassed = timeDiff / (1000 * 60);
    
    if (minutesPassed >= 1) {
        const energyToAdd = Math.floor(minutesPassed * gameState.player.energyRegenRate);
        gameState.player.energy = Math.min(gameState.player.maxEnergy, gameState.player.energy + energyToAdd);
        gameState.player.lastEnergyUpdate = now;
        
        updateUI();
    }
}

function addExperience(amount) {
    gameState.player.experience += amount;
    
    // Check for level up
    while (gameState.player.experience >= gameState.player.experienceToNext) {
        levelUp();
    }
    
    updateUI();
}

function levelUp() {
    gameState.player.level++;
    gameState.player.experience -= gameState.player.experienceToNext;
    gameState.player.experienceToNext = Math.floor(gameState.player.experienceToNext * 1.5);
    gameState.player.maxEnergy += 10;
    gameState.player.energy = gameState.player.maxEnergy;
    
    // Unlock new content based on level
    unlockLevelContent(gameState.player.level);
    
    showNotification(`Level Up! You are now level ${gameState.player.level}!`, 'success');
    
    // Save game
    saveGameData();
}

function unlockLevelContent(level) {
    // Unlock new shops at certain levels
    const levelUnlocks = {
        3: 'weasleys-wizard',
        5: 'quality-quidditch',
        7: 'wiseacre',
        10: 'gringotts'
    };
    
    if (levelUnlocks[level]) {
        unlockShop(levelUnlocks[level]);
    }
}

function unlockShop(shopName) {
    // Mark shop as unlocked
    if (!gameState.unlockedShops) gameState.unlockedShops = [];
    if (!gameState.unlockedShops.includes(shopName)) {
        gameState.unlockedShops.push(shopName);
        showNotification(`New shop unlocked: ${shopName}!`, 'info');
    }
}

// UI Functions
function updateUI() {
    // Update player info
    document.getElementById('playerName').textContent = gameState.player.name;
    document.getElementById('playerLevel').textContent = gameState.player.level;
    document.getElementById('playerHouse').textContent = gameState.player.house;
    
    // Update stats
    document.getElementById('galleons').textContent = gameState.player.galleons;
    document.getElementById('energy').textContent = gameState.player.energy;
    document.getElementById('experience').textContent = gameState.player.experience;
    
    // Update time display
    updateTimeDisplay();
    
    // Update character interface if open
    if (gameState.currentInterface === 'character') {
        updateCharacterInterface();
    }
    
    // Update inventory interface if open
    if (gameState.currentInterface === 'inventory') {
        updateInventoryDisplay();
    }
}

function updateTimeDisplay() {
    const now = Date.now();
    const gameTime = now - gameState.gameTime.startTime;
    const hours = Math.floor(gameTime / (1000 * 60 * 60));
    const minutes = Math.floor((gameTime % (1000 * 60 * 60)) / (1000 * 60));
    
    document.getElementById('timeRemaining').textContent = 
        `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
}

function updateCharacterInterface() {
    // Update character stats display
    const statBars = document.querySelectorAll('.stat-fill');
    const statValues = document.querySelectorAll('.stat-value');
    
    // This would be populated from actual character stats
    // For now, using placeholder values
}

function updateInventoryDisplay() {
    // This would update the inventory grid
    // Implementation depends on current tab
}

// Interface Toggle Functions
function toggleInventory() {
    if (gameState.currentInterface === 'inventory') {
        closeInventory();
    } else {
        openInventory();
    }
}

function openInventory() {
    if (gameState.currentInterface === 'inventory') return;
    
    gameState.currentInterface = 'inventory';
    hideAllInterfaces();
    
    const inventoryInterface = document.getElementById('inventoryInterface');
    inventoryInterface.style.display = 'flex';
    
    // Load inventory data
    updateInventoryDisplay();
}

function closeInventory() {
    if (gameState.currentInterface !== 'inventory') return;
    
    gameState.currentInterface = 'map';
    hideAllInterfaces();
    
    document.getElementById('alleyMap').style.display = 'block';
}

function toggleCharacter() {
    if (gameState.currentInterface === 'character') {
        closeCharacter();
    } else {
        openCharacter();
    }
}

function openCharacter() {
    if (gameState.currentInterface === 'character') return;
    
    gameState.currentInterface = 'character';
    hideAllInterfaces();
    
    const characterInterface = document.getElementById('characterInterface');
    characterInterface.style.display = 'flex';
    
    // Update character display
    updateCharacterInterface();
}

function closeCharacter() {
    if (gameState.currentInterface !== 'character') return;
    
    gameState.currentInterface = 'map';
    hideAllInterfaces();
    
    document.getElementById('alleyMap').style.display = 'block';
}

function toggleSettings() {
    if (gameState.currentInterface === 'settings') {
        closeSettings();
    } else {
        openSettings();
    }
}

function openSettings() {
    if (gameState.currentInterface === 'settings') return;
    
    gameState.currentInterface = 'settings';
    hideAllInterfaces();
    
    const settingsInterface = document.getElementById('settingsInterface');
    settingsInterface.style.display = 'flex';
    
    // Load current settings
    loadSettingsDisplay();
}

function closeSettings() {
    if (gameState.currentInterface !== 'settings') return;
    
    gameState.currentInterface = 'map';
    hideAllInterfaces();
    
    document.getElementById('alleyMap').style.display = 'block';
}

function toggleHelp() {
    if (gameState.currentInterface === 'help') {
        closeHelp();
    } else {
        openHelp();
    }
}

function openHelp() {
    if (gameState.currentInterface === 'help') return;
    
    gameState.currentInterface = 'help';
    hideAllInterfaces();
    
    const helpInterface = document.getElementById('helpInterface');
    helpInterface.style.display = 'flex';
}

function closeHelp() {
    if (gameState.currentInterface !== 'help') return;
    
    gameState.currentInterface = 'map';
    hideAllInterfaces();
    
    document.getElementById('alleyMap').style.display = 'block';
}

function toggleJobs() {
    if (gameState.currentInterface === 'jobs') {
        closeJobs();
    } else {
        openJobs();
    }
}

function openJobs() {
    if (gameState.currentInterface === 'jobs') return;
    
    gameState.currentInterface = 'jobs';
    hideAllInterfaces();
    
    const jobsInterface = document.getElementById('jobsInterface');
    jobsInterface.style.display = 'flex';
    
    // Update job statistics
    updateJobStatistics();
}

function closeJobs() {
    if (gameState.currentInterface !== 'jobs') return;
    
    gameState.currentInterface = 'map';
    hideAllInterfaces();
    
    document.getElementById('alleyMap').style.display = 'block';
}

function hideAllInterfaces() {
    const interfaces = [
        'alleyMap',
        'shopInterface',
        'characterInterface',
        'inventoryInterface',
        'jobsInterface',
        'settingsInterface',
        'helpInterface'
    ];
    
    interfaces.forEach(interfaceId => {
        const element = document.getElementById(interfaceId);
        if (element) {
            element.style.display = 'none';
        }
    });
}

// Utility Functions
function showNotification(message, type = 'info') {
    const notificationContainer = document.getElementById('notificationContainer');
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notificationContainer.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

function showModal(content) {
    const modalOverlay = document.getElementById('modalOverlay');
    const modalContent = document.getElementById('modalContent');
    
    modalContent.innerHTML = content;
    modalOverlay.style.display = 'flex';
}

function closeModal() {
    const modalOverlay = document.getElementById('modalOverlay');
    modalOverlay.style.display = 'none';
}

function createPurchaseEffect(element) {
    // Create magical sparkle effect
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 12; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background: var(--primary-gold);
            border-radius: 50%;
            left: ${centerX}px;
            top: ${centerY}px;
            pointer-events: none;
            z-index: 1000;
        `;
        
        document.body.appendChild(sparkle);
        
        const angle = (i / 12) * Math.PI * 2;
        const distance = 50 + Math.random() * 30;
        const endX = centerX + Math.cos(angle) * distance;
        const endY = centerY + Math.sin(angle) * distance;
        
        sparkle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${endX - centerX}px, ${endY - centerY}px) scale(0)`, opacity: 0 }
        ], {
            duration: 800,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
        }).onfinish = () => sparkle.remove();
    }
}

// Settings Functions
function loadSettingsDisplay() {
    document.getElementById('soundEffects').checked = gameState.settings.soundEffects;
    document.getElementById('backgroundMusic').checked = gameState.settings.backgroundMusic;
    document.getElementById('animations').checked = gameState.settings.animations;
    document.getElementById('autoSave').checked = gameState.settings.autoSave;
    document.getElementById('themeSelect').value = gameState.settings.theme;
    document.getElementById('fontSizeSelect').value = gameState.settings.fontSize;
}

function applyTheme(theme) {
    document.body.className = `theme-${theme}`;
}

function applyFontSize(size) {
    const sizes = {
        small: '14px',
        medium: '16px',
        large: '18px'
    };
    
    document.body.style.fontSize = sizes[size];
}

// Game Save/Load Functions
function saveGame() {
    saveGameData();
    showNotification('Game saved successfully!', 'success');
}

function saveGameData() {
    try {
        localStorage.setItem('diagonAlleySave', JSON.stringify(gameState));
        gameState.gameTime.lastSave = Date.now();
    } catch (error) {
        console.error('Failed to save game:', error);
        showNotification('Failed to save game!', 'error');
    }
}

function loadGameData() {
    try {
        const savedData = localStorage.getItem('diagonAlleySave');
        if (savedData) {
            const loadedState = JSON.parse(savedData);
            
            // Merge loaded state with current state
            Object.assign(gameState, loadedState);
            
            // Ensure required properties exist
            if (!gameState.inventory) gameState.inventory = { items: [], equipment: [], consumables: [], collectibles: [] };
            if (!gameState.achievements) gameState.achievements = [];
            if (!gameState.jobs) gameState.jobs = {
                completedToday: 0,
                totalGalleonsEarned: 0,
                workStreak: 0,
                lastWorkDay: null,
                cooldowns: {}
            };
            if (!gameState.settings) gameState.settings = {
                soundEffects: true,
                backgroundMusic: true,
                animations: true,
                autoSave: true,
                theme: 'classic',
                fontSize: 'medium'
            };
            
            showNotification('Game loaded successfully!', 'success');
        }
    } catch (error) {
        console.error('Failed to load game:', error);
        showNotification('Failed to load game!', 'error');
    }
}

function resetGame() {
    if (confirm('Are you sure you want to reset your game? This action cannot be undone.')) {
        // Clear saved data
        localStorage.removeItem('diagonAlleySave');
        
        // Reset game state
        gameState = {
            player: {
                name: 'New Wizard',
                level: 1,
                experience: 0,
                experienceToNext: 1000,
                house: 'Unassigned',
                galleons: 100,
                energy: 100,
                maxEnergy: 100,
                energyRegenRate: 1,
                lastEnergyUpdate: Date.now()
            },
            inventory: {
                items: [],
                equipment: [],
                consumables: [],
                collectibles: []
            },
            achievements: [],
            settings: {
                soundEffects: true,
                backgroundMusic: true,
                animations: true,
                autoSave: true,
                theme: 'classic',
                fontSize: 'medium'
            },
            gameTime: {
                startTime: Date.now(),
                lastSave: Date.now(),
                lastQuest: Date.now()
            },
            jobs: {
                completedToday: 0,
                totalGalleonsEarned: 0,
                workStreak: 0,
                lastWorkDay: null,
                cooldowns: {}
            },
            currentShop: null,
            currentInterface: 'map'
        };
        
        // Reinitialize systems
        initializeGameSystems();
        
        // Update UI
        updateUI();
        
        // Show reset message
        showNotification('Game reset successfully!', 'success');
        
        // Return to map
        hideAllInterfaces();
        document.getElementById('alleyMap').style.display = 'block';
    }
}

// Inventory Tab Functions
function switchInventoryTab(tabName) {
    // Update active tab button
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Load tab content
    loadInventoryTab(tabName);
}

function loadInventoryTab(tabName) {
    const inventoryGrid = document.getElementById('inventoryGrid');
    inventoryGrid.innerHTML = '';
    
    let items = [];
    switch (tabName) {
        case 'items':
            items = gameState.inventory.items;
            break;
        case 'equipment':
            items = gameState.inventory.equipment;
            break;
        case 'consumables':
            items = gameState.inventory.consumables;
            break;
        case 'collectibles':
            items = gameState.inventory.collectibles;
            break;
    }
    
    // Display items
    items.forEach(item => {
        const itemElement = createInventoryItemElement(item);
        inventoryGrid.appendChild(itemElement);
    });
}

function createInventoryItemElement(item) {
    const itemElement = document.createElement('div');
    itemElement.className = 'inventory-item';
    itemElement.innerHTML = `
        <div class="item-icon">${item.icon}</div>
        <div class="item-name">${item.name}</div>
        <div class="item-rarity rarity-${item.rarity}">${item.rarity}</div>
    `;
    
    itemElement.addEventListener('click', () => {
        showItemDetails(item);
    });
    
    return itemElement;
}

function showItemDetails(item) {
    const modalContent = `
        <h2 style="text-align: center; margin-bottom: 20px; color: var(--primary-gold);">${item.name}</h2>
        <div style="text-align: center; font-size: 48px; margin-bottom: 20px;">${item.icon}</div>
        <p style="margin-bottom: 15px;"><strong>Type:</strong> ${item.type}</p>
        <p style="margin-bottom: 15px;"><strong>Rarity:</strong> ${item.rarity}</p>
        <p style="margin-bottom: 20px;">${item.description}</p>
        ${item.stats ? `<div style="margin-bottom: 20px;"><strong>Stats:</strong><br>${Object.entries(item.stats).map(([stat, value]) => `${stat}: ${value}`).join('<br>')}</div>` : ''}
    `;
    
    showModal(modalContent);
}

// Global event listeners
document.addEventListener('click', function(event) {
    // Close modal when clicking outside
    if (event.target.id === 'modalOverlay') {
        closeModal();
    }
});

// Export functions for use in other modules
window.gameFunctions = {
    enterShop,
    exitShop,
    toggleInventory,
    toggleCharacter,
    toggleSettings,
    toggleHelp,
    saveGame,
    resetGame,
    switchInventoryTab
};
