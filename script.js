// --- Konstanta dan Data Game ---

const DRAGON_ELEMENTS = [
    { element: 'Api', color: 'red', power: 12, magic: 8, defense: 5, health: 100, skills: ['Bola Api', 'Napas Bara', 'Dinding Panas', 'Pijaran Hebat'] },
    { element: 'Air', color: 'blue', power: 6, magic: 14, defense: 7, health: 90, skills: ['Tembakan Air', 'Tirai Kabut', 'Penyembuhan Kecil', 'Badai Laut'] },
    { element: 'Kegelapan', color: 'purple', power: 10, magic: 10, defense: 4, health: 95, skills: ['Cakar Bayangan', 'Jebakan Malam', 'Kutukan Lemah', 'Gerhana Total'] },
    { element: 'Petir', color: 'yellow', power: 8, magic: 12, defense: 5, health: 90, skills: ['Jarum Petir', 'Kecepatan Kilat', 'Badai Statis', 'Sambaran Dewa'] },
    { element: 'Batu', color: 'gray', power: 10, magic: 5, defense: 15, health: 120, skills: ['Lontaran Batu', 'Perisai Kerikil', 'Gempa Kecil', 'Tanah Pecah'] },
    { element: 'Es', color: 'cyan', power: 7, magic: 13, defense: 6, health: 95, skills: ['Panah Es', 'Beku Ringan', 'Dinding Es', 'Blizzard'] },
    { element: 'Daun', color: 'green', power: 9, magic: 7, defense: 8, health: 110, skills: ['Cambuk Daun', 'Racun Ringan', 'Fotosintesis', 'Hutan Liar'] },
    { element: 'Angin', color: 'white', power: 7, magic: 11, defense: 5, health: 90, skills: ['Hembusan', 'Topan Kecil', 'Kecepatan Angin', 'Tornado'] },
    { element: 'Lava', color: 'orange', power: 14, magic: 10, defense: 6, health: 105, skills: ['Lontaran Lava', 'Kolam Lava', 'Armor Panas', 'Letusan Gunung'] },
    { element: 'Gravitasi', color: 'black', power: 9, magic: 10, defense: 9, health: 100, skills: ['Tarikan Ringan', 'Tekanan Rendah', 'Medan Gravitasi', 'Lubang Hitam Mini'] },
    { element: 'Kayu', color: 'brown', power: 11, magic: 6, defense: 10, health: 115, skills: ['Tombak Kayu', 'Akar Penjara', 'Regenerasi', 'Hutan Abadi'] },
    { element: 'Racun', color: 'lime', power: 8, magic: 9, defense: 7, health: 100, skills: ['Tusukan Racun', 'Awan Asam', 'Ketahanan Racun', 'Wabah'] }
];

// Tier Level: Tier 1=0, T2=10, T3=25, T4=40, T5=70
const TIER_LEVELS = [0, 10, 25, 40, 70]; 
const TIER_NAMES = ["Naga Muda", "Naga Dewasa", "Naga Agung", "Naga Legenda", "Naga Tertinggi"];
const EVOLVE_EXP_COST = 50; // Persen EXP
const LEVEL_UP_EXP_COST = 30; // Persen EXP

const FOOD_ITEMS = [
    { id: 'small_meat', name: 'Daging Kecil', price: 10000, level_cap: 2, xp_gain: 30 },
    { id: 'medium_meat', name: 'Daging Sedang', price: 20000, level_cap: 15, xp_gain: 50 },
    { id: 'large_meat', name: 'Daging Besar', price: 45000, level_cap: 35, xp_gain: 80 },
    { id: 'mythical_meat', name: 'Daging Mythical', price: 355000, level_cap: 70, xp_gain: 1000 }
];

const SHOP_ITEMS = [
    { id: 'hp_potion', name: 'Health Potion', price: 10000, description: 'Memulihkan 50% HP (dijual di toko: TIDAK)' },
    { id: 'def_potion', name: 'Defense Potion', price: 50000, description: 'Meningkatkan Defense permanen (+5).' },
    { id: 'crit_potion', name: 'Critical Potion', price: 150000, description: 'Meningkatkan Critical Hit Chance.' },
    { id: 'speed_potion', name: 'Speed Potion', price: 250000, description: 'Meningkatkan Kecepatan.' }
];

const STAGES = [
    // Stage 1 (Api - Fire BG)
    ...Array(12).fill(null).map((_, i) => ({ id: `1.${i + 1}`, name: `Api Stage 1-${i + 1}`, bg: 'fire', enemyLvl: i + 1, coinReward: 10000 + i * 500 })),
    // Stage 2 (Es - Ice BG)
    ...Array(18).fill(null).map((_, i) => ({ id: `2.${i + 1}`, name: `Es Stage 2-${i + 1}`, bg: 'ice', enemyLvl: i + 13, coinReward: 25000 + i * 1000 }))
];

const ENEMY_IMAGES = {
    // Ganti dengan path gambar musuh Anda
    'fire': 'images/enemy_fire.png', 
    'ice': 'images/enemy_ice.png',
    'default': 'images/enemy_monster.png'
};

const DRAGON_IMAGES = {
    // Ganti dengan path gambar naga Anda (per Tier)
    'Api': { 1: 'images/fire_t1.png', 2: 'images/fire_t2.png', 3: 'images/fire_t3.png', 4: 'images/fire_t4.png', 5: 'images/fire_t5.png' },
    'Air': { 1: 'images/water_t1.png', 2: 'images/water_t2.png', 3: 'images/water_t3.png', 4: 'images/water_t4.png', 5: 'images/water_t5.png' },
    'Kegelapan': { 1: 'images/dark_t1.png', 2: 'images/dark_t2.png', 3: 'images/dark_t3.png', 4: 'images/dark_t4.png', 5: 'images/dark_t5.png' },
    'Petir': { 1: 'images/lightning_t1.png', 2: 'images/lightning_t2.png', 3: 'images/lightning_t3.png', 4: 'images/lightning_t4.png', 5: 'images/lightning_t5.png' },
    'Batu': { 1: 'images/rock_t1.png', 2: 'images/rock_t2.png', 3: 'images/rock_t3.png', 4: 'images/rock_t4.png', 5: 'images/rock_t5.png' },
    'Es': { 1: 'images/ice_t1.png', 2: 'images/ice_t2.png', 3: 'images/ice_t3.png', 4: 'images/ice_t4.png', 5: 'images/ice_t5.png' },
    'Daun': { 1: 'images/leaf_t1.png', 2: 'images/leaf_t2.png', 3: 'images/leaf_t3.png', 4: 'images/leaf_t4.png', 5: 'images/leaf_t5.png' },
    'Angin': { 1: 'images/wind_t1.png', 2: 'images/wind_t2.png', 3: 'images/wind_t3.png', 4: 'images/wind_t4.png', 5: 'images/wind_t5.png' },
    'Lava': { 1: 'images/lava_t1.png', 2: 'images/lava_t2.png', 3: 'images/lava_t3.png', 4: 'images/lava_t4.png', 5: 'images/lava_t5.png' },
    'Gravitasi': { 1: 'images/gravity_t1.png', 2: 'images/gravity_t2.png', 3: 'images/gravity_t3.png', 4: 'images/gravity_t4.png', 5: 'images/gravity_t5.png' },
    'Kayu': { 1: 'images/wood_t1.png', 2: 'images/wood_t2.png', 3: 'images/wood_t3.png', 4: 'images/wood_t4.png', 5: 'images/wood_t5.png' },
    'Racun': { 1: 'images/poison_t1.png', 2: 'images/poison_t2.png', 3: 'images/poison_t3.png', 4: 'images/poison_t4.png', 5: 'images/poison_t5.png' },
    'Default': { 1: 'images/dragon_default_t1.png', 2: 'images/dragon_default_t2.png', 3: 'images/dragon_default_t3.png', 4: 'images/dragon_default_t4.png', 5: 'images/dragon_default_t5.png' }
};

// --- Variabel Global ---
let gameData = {
    selectedSaveSlot: null,
    saveSlots: { 'slot1': null, 'slot2': null, 'slot3': null }
};
let playerDragon = null;
let currentEnemy = null;
let currentStage = null;
let selectedDragonElement = null;

// --- Inisialisasi Game ---

document.addEventListener('DOMContentLoaded', () => {
    loadGameData();
    renderSaveSlots();
    // Tampilkan prolog
    document.getElementById('prolog-overlay').style.display = 'flex';
});

function closeProlog() {
    document.getElementById('prolog-overlay').style.display = 'none';
    document.getElementById('home-screen').style.display = 'block';
    
    // Logika jeda 5-10 detik untuk tombol 'Load'
    const loadMsg = document.getElementById('load-msg');
    loadMsg.classList.remove('hidden');
    const delay = Math.floor(Math.random() * (10000 - 5000 + 1)) + 5000;
    
    setTimeout(() => {
        loadMsg.classList.add('hidden');
        renderSaveSlots();
    }, delay); 
}

// --- Manajemen Penyimpanan (Local Storage) ---

function saveGameData() {
    localStorage.setItem('riseOfDragonGameData', JSON.stringify(gameData));
}

function loadGameData() {
    const storedData = localStorage.getItem('riseOfDragonGameData');
    if (storedData) {
        gameData = JSON.parse(storedData);
    }
}

function renderSaveSlots() {
    const slotsContainer = document.getElementById('save-slots');
    slotsContainer.innerHTML = '';
    
    document.getElementById('start-game-btn').classList.add('hidden');
    gameData.selectedSaveSlot = null;

    Object.keys(gameData.saveSlots).forEach(slotKey => {
        const data = gameData.saveSlots[slotKey];
        const slotDiv = document.createElement('div');
        slotDiv.className = 'save-slot';
        slotDiv.dataset.slot = slotKey;
        slotDiv.onclick = () => selectSaveSlot(slotKey);

        const deleteBtn = data ? `<button onclick="deleteSaveSlot('${slotKey}', event)">Hapus</button>` : '';
        
        slotDiv.innerHTML = `
            <h4>${data ? 'LOAD SAVE' : 'SLOT KOSONG'} (${slotKey.toUpperCase()})</h4>
            ${data ? `<p>Naga: ${data.name}</p><p>Level: ${data.level}</p>` : ''}
            ${deleteBtn}
        `;
        slotsContainer.appendChild(slotDiv);
    });
}

function selectSaveSlot(slotKey) {
    document.querySelectorAll('.save-slot').forEach(slot => slot.classList.remove('selected'));
    const slotElement = document.querySelector(`.save-slot[data-slot="${slotKey}"]`);
    slotElement.classList.add('selected');
    gameData.selectedSaveSlot = slotKey;

    if (gameData.saveSlots[slotKey]) {
        document.getElementById('start-game-btn').classList.remove('hidden');
        document.getElementById('new-game-btn').classList.add('hidden');
    } else {
        document.getElementById('start-game-btn').classList.add('hidden');
        document.getElementById('new-game-btn').classList.remove('hidden');
    }
}

function deleteSaveSlot(slotKey, event) {
    event.stopPropagation();
    if (confirm(`Apakah Anda yakin ingin menghapus data di ${slotKey.toUpperCase()}?`)) {
        gameData.saveSlots[slotKey] = null;
        saveGameData();
        renderSaveSlots();
    }
}

function startNewGame() {
    const emptySlot = Object.keys(gameData.saveSlots).find(key => gameData.saveSlots[key] === null);
    if (!emptySlot && !gameData.selectedSaveSlot) {
        alert("Semua slot penyimpanan sudah terisi. Silakan pilih slot kosong atau hapus salah satu untuk memulai game baru.");
        return;
    }
    
    // Jika New Game dipanggil tanpa memilih slot kosong, cari slot kosong pertama
    if (!gameData.selectedSaveSlot || gameData.saveSlots[gameData.selectedSaveSlot]) {
        gameData.selectedSaveSlot = emptySlot;
    }

    if (!gameData.selectedSaveSlot) {
         alert("Silakan pilih slot yang ingin Anda simpan.");
         return;
    }

    document.getElementById('home-screen').classList.add('hidden');
    document.getElementById('dragon-selection-screen').classList.remove('hidden');
    renderDragonSelection();
}

function startGame() {
    if (!gameData.selectedSaveSlot || !gameData.saveSlots[gameData.selectedSaveSlot]) {
        alert("Pilih slot penyimpanan yang valid.");
        return;
    }

    playerDragon = gameData.saveSlots[gameData.selectedSaveSlot];
    
    document.getElementById('home-screen').classList.add('hidden');
    document.getElementById('dragon-selection-screen').classList.add('hidden');
    document.getElementById('main-game-screen').classList.remove('hidden');
    updateMainGameScreen();
}

function saveCurrentGame() {
    if (playerDragon) {
        gameData.saveSlots[gameData.selectedSaveSlot] = playerDragon;
        saveGameData();
        alert(`Game disimpan ke ${gameData.selectedSaveSlot.toUpperCase()}!`);
        renderSaveSlots(); 
    }
}

// --- Pemilihan Naga ---

function renderDragonSelection() {
    const list = document.getElementById('dragon-list');
    list.innerHTML = '';
    const confirmBtn = document.getElementById('confirm-dragon-btn');
    confirmBtn.classList.add('hidden');
    confirmBtn.disabled = true;

    DRAGON_ELEMENTS.forEach(d => {
        const card = document.createElement('div');
        card.className = 'dragon-card';
        card.style.borderColor = d.color;
        card.dataset.element = d.element;
        card.onclick = () => selectDragon(d);
        
        const dragonImg = DRAGON_IMAGES[d.element] ? DRAGON_IMAGES[d.element][1] : DRAGON_IMAGES['Default'][1];
        
        card.innerHTML = `
            <img src="${dragonImg}" alt="${d.element} Dragon T1" style="width:100%; height:80px; object-fit:contain;">
            <h4>${d.element}</h4>
        `;
        list.appendChild(card);
    });
}

function selectDragon(dragonData) {
    document.querySelectorAll('.dragon-card').forEach(card => card.classList.remove('selected'));
    const selectedCard = document.querySelector(`.dragon-card[data-element="${dragonData.element}"]`);
    selectedCard.classList.add('selected');

    selectedDragonElement = dragonData;
    
    const confirmBtn = document.getElementById('confirm-dragon-btn');
    confirmBtn.classList.remove('hidden');
    confirmBtn.disabled = false;
    confirmBtn.onclick = () => finalizeDragonSelection();
}

function finalizeDragonSelection() {
    // Buat data naga awal
    playerDragon = {
        name: `${selectedDragonElement.element} ${TIER_NAMES[0]}`, 
        element: selectedDragonElement.element,
        baseElementData: selectedDragonElement, 
        tier: 1,
        level: 0,
        exp: 0, // Persen
        health: selectedDragonElement.health,
        maxHealth: selectedDragonElement.health,
        power: selectedDragonElement.power,
        magic: selectedDragonElement.magic,
        defense: selectedDragonElement.defense,
        // Item wajib ada, termasuk 5 daging kecil awal
        inventory: {
            'small_meat': 5,
            'medium_meat': 0,
            'large_meat': 0,
            'mythical_meat': 0,
            'hp_potion': 0,
            'def_potion': 0,
            'crit_potion': 0,
            'speed_potion': 0,
        },
        coins: 10000 // Uang awal
    };
    
    // Simpan ke slot yang dipilih
    gameData.saveSlots[gameData.selectedSaveSlot] = playerDragon;
    saveGameData();

    // Langsung pindah ke main game
    startGame();
}

// --- Update UI ---

function updateMainGameScreen() {
    if (!playerDragon) return;

    // Stat Naga
    document.getElementById('player-dragon-name').textContent = playerDragon.name;
    document.getElementById('player-dragon-element').textContent = playerDragon.element;
    document.getElementById('player-dragon-tier').textContent = playerDragon.tier;
    document.getElementById('player-dragon-level').textContent = playerDragon.level;
    document.getElementById('player-dragon-power').textContent = Math.floor(playerDragon.power);
    document.getElementById('player-dragon-magic').textContent = Math.floor(playerDragon.magic);
    document.getElementById('player-dragon-defense').textContent = Math.floor(playerDragon.defense);
    document.getElementById('player-coins').textContent = playerDragon.coins.toLocaleString('id-ID');

    // Health Bar
    const healthBar = document.querySelector('.health-bar');
    const healthPercent = (playerDragon.health / playerDragon.maxHealth) * 100;
    document.getElementById('player-dragon-health').textContent = `${Math.round(playerDragon.health)}/${Math.round(playerDragon.maxHealth)}`;
    healthBar.style.background = `linear-gradient(to right, #4CAF50 ${healthPercent}%, #555 ${healthPercent}%)`;

    // EXP Bar
    const expBar = document.querySelector('.exp-bar');
    document.getElementById('player-dragon-exp').textContent = Math.floor(playerDragon.exp);
    expBar.style.background = `linear-gradient(to right, #00bfff ${playerDragon.exp}%, #555 ${playerDragon.exp}%)`;

    // Gambar Naga
    const tierImg = DRAGON_IMAGES[playerDragon.element] ? DRAGON_IMAGES[playerDragon.element][playerDragon.tier] : DRAGON_IMAGES['Default'][playerDragon.tier];
    document.getElementById('player-dragon-image').src = tierImg;
}

// --- Mekanisme Evolusi dan Level ---

function checkEvolve() {
    const nextTier = playerDragon.tier + 1;
    const evolveStatus = document.getElementById('evolve-status');
    const evolveBtn = document.getElementById('evolve-btn');

    if (playerDragon.tier === 5) {
        evolveStatus.textContent = "Naga Anda sudah mencapai Tier Tertinggi (Tier 5)!";
        evolveBtn.disabled = true;
        return;
    }

    const requiredLevel = TIER_LEVELS[nextTier - 1];
    
    if (playerDragon.level >= requiredLevel) {
        evolveStatus.innerHTML = `Naga Anda siap berevolusi menjadi **Tier ${nextTier}**! <br> Biaya EXP: **${EVOLVE_EXP_COST}%**`;
        evolveBtn.disabled = playerDragon.exp < EVOLVE_EXP_COST;
    } else {
        evolveStatus.textContent = `Naga Anda mencapai Level ${playerDragon.level}. Perlu Level ${requiredLevel} dan ${EVOLVE_EXP_COST}% EXP untuk Tier ${nextTier}.`;
        evolveBtn.disabled = true;
    }
}

function evolveDragon() {
    const nextTier = playerDragon.tier + 1;
    const requiredLevel = TIER_LEVELS[nextTier - 1];

    if (playerDragon.tier < 5 && playerDragon.exp >= EVOLVE_EXP_COST && playerDragon.level >= requiredLevel) {
        
        playerDragon.exp -= EVOLVE_EXP_COST;
        playerDragon.tier = nextTier;
        
        // Perubahan Stat saat Naik Tier
        playerDragon.maxHealth = Math.floor(playerDragon.maxHealth * 1.25); // +25% Max HP
        playerDragon.health = playerDragon.maxHealth;
        playerDragon.defense = Math.floor(playerDragon.defense * 1.15); // +15% Defense
        playerDragon.magic = Math.floor(playerDragon.magic * 1.15); // +15% Magic
        
        // Perubahan Nama
        playerDragon.name = `${playerDragon.element} ${TIER_NAMES[nextTier - 1]}`;

        alert(`🎉 Selamat! ${playerDragon.name} berevolusi menjadi **Tier ${playerDragon.tier}**! Kekuatan bertambah!`);
        closeEvolveMenu();
        updateMainGameScreen();
        saveCurrentGame();
    } else {
        alert("Persyaratan evolusi (Level dan EXP) belum terpenuhi.");
    }
}

function gainExp(amount) {
    if (playerDragon.level >= TIER_LEVELS[4]) {
         playerDragon.exp = Math.min(playerDragon.exp + amount, LEVEL_UP_EXP_COST - 1); // Stop EXP at max level cap
    } else {
        playerDragon.exp += amount;
        
        // Cek Level Up
        while (playerDragon.exp >= LEVEL_UP_EXP_COST) {
            if (playerDragon.level < TIER_LEVELS[4]) { 
                levelUp();
            } else {
                playerDragon.exp = LEVEL_UP_EXP_COST - 1; // Maksimal EXP saat level cap
                break;
            }
        }
    }
    playerDragon.exp = Math.round(Math.min(playerDragon.exp, 100));
    updateMainGameScreen();
}

function levelUp() {
    playerDragon.exp -= LEVEL_UP_EXP_COST;
    playerDragon.level += 1;
    
    // Peningkatan Stat per Level (dibulatkan ke bawah)
    playerDragon.maxHealth += 5;
    playerDragon.health += 5;
    playerDragon.power += 1 + (playerDragon.baseElementData.power * 0.05); // Bonus 5% dari power dasar
    playerDragon.magic += 1 + (playerDragon.baseElementData.magic * 0.05);
    playerDragon.defense += 1 + (playerDragon.baseElementData.defense * 0.05);
    
    // Log level up
    console.log(`Level Up! New Level: ${playerDragon.level}`);
}

// --- Mekanisme Makanan (Feeding) ---

function showFeedingMenu() {
    const menu = document.getElementById('feeding-menu');
    const foodInv = document.getElementById('food-inventory');
    foodInv.innerHTML = '';
    
    FOOD_ITEMS.forEach(food => {
        const count = playerDragon.inventory[food.id] || 0;
        const foodCard = document.createElement('div');
        foodCard.className = 'food-card';
        
        let feedButton = `<button onclick="feedDragon('${food.id}')" ${count === 0 ? 'disabled' : ''}>Beri Makan</button>`;
        
        if (playerDragon.level >= food.level_cap) {
            feedButton = `<button disabled style="background-color:#999;">CAP</button>`;
        }
        
        foodCard.innerHTML = `
            <p><strong>${food.name}</strong></p>
            <p>Stok: ${count}</p>
            <p>Level Cap: ${food.level_cap === 70 ? 'MAX' : food.level_cap}</p>
            ${feedButton}
        `;
        foodInv.appendChild(foodCard);
    });

    menu.classList.remove('hidden');
}

function closeFeedingMenu() {
    document.getElementById('feeding-menu').classList.add('hidden');
}

function feedDragon(foodId) {
    if ((playerDragon.inventory[foodId] || 0) > 0) {
        const food = FOOD_ITEMS.find(f => f.id === foodId);
        if (!food) return;

        if (playerDragon.level >= food.level_cap) {
            alert(`Level naga (${playerDragon.level}) sudah mencapai level cap (${food.level_cap}).`);
            return;
        }
        
        playerDragon.inventory[foodId] -= 1;
        
        let levelsToGain = 0;
        let expGained = 0;
        
        if (foodId === 'mythical_meat') {
            const currentLvl = playerDragon.level;
            const maxLvl = food.level_cap;

            if (currentLvl <= 20) {
                // Naik sampai 40
                levelsToGain = Math.min(40 - currentLvl, maxLvl - currentLvl);
            } else if (currentLvl > 20 && currentLvl < 41) {
                // Naik sampai 40 (jika lvl 21, naik 19 level)
                levelsToGain = Math.min(40 - currentLvl, maxLvl - currentLvl);
            } else if (currentLvl >= 41 && currentLvl < maxLvl) {
                // Naik 2 level
                levelsToGain = Math.min(2, maxLvl - currentLvl);
            }

            for (let i = 0; i < levelsToGain; i++) {
                levelUp();
            }
            alert(`${playerDragon.name} melahap ${food.name} dan naik **${levelsToGain}** Level!`);

        } else {
            // Gain EXP biasa
            expGained = food.xp_gain;
            gainExp(expGained);
            alert(`${playerDragon.name} diberi ${food.name} dan mendapatkan ${expGained}% EXP.`);
        }

        closeFeedingMenu();
        showFeedingMenu(); 
        updateMainGameScreen();
        saveCurrentGame();
    } else {
        alert("Makanan tidak cukup.");
    }
}


// --- Mekanisme Toko (Shop) ---

function showShop() {
    const menu = document.getElementById('shop-menu');
    const shopItems = document.getElementById('shop-items');
    shopItems.innerHTML = '';

    const itemsForSale = [...FOOD_ITEMS.filter(f => f.id !== 'small_meat'), ...SHOP_ITEMS.filter(item => item.id !== 'hp_potion')]; 

    itemsForSale.forEach(item => {
        const itemCard = document.createElement('div');
        itemCard.className = 'item-card';
        itemCard.innerHTML = `
            <p><strong>${item.name}</strong></p>
            <p>Harga: ${item.price.toLocaleString('id-ID')} Coin</p>
            <p>${item.description || `Level Cap: ${item.level_cap || 'N/A'}`}</p>
            <button onclick="buyItem('${item.id}', ${item.price})">Beli</button>
        `;
        shopItems.appendChild(itemCard);
    });
    
    menu.classList.remove('hidden');
}

function closeShop() {
    document.getElementById('shop-menu').classList.add('hidden');
    updateMainGameScreen();
}

function buyItem(itemId, price) {
    if (playerDragon.coins >= price) {
        playerDragon.coins -= price;
        playerDragon.inventory[itemId] = (playerDragon.inventory[itemId] || 0) + 1;
        alert(`Berhasil membeli 1 ${FOOD_ITEMS.find(i => i.id === itemId)?.name || SHOP_ITEMS.find(i => i.id === itemId)?.name}! Coin tersisa: ${playerDragon.coins.toLocaleString('id-ID')}`);
        closeShop();
        showShop(); 
        saveCurrentGame();
    } else {
        alert("Coin tidak cukup untuk membeli item ini.");
    }
}

// --- Menu Eksplorasi ---

function showExploration() {
    const menu = document.getElementById('exploration-menu');
    const stageList = document.getElementById('stage-list');
    stageList.innerHTML = '';

    STAGES.forEach(stage => {
        const stageCard = document.createElement('div');
        stageCard.className = 'stage-card';
        
        // Hanya stage 1.1 sampai 2.1 yang bisa diakses (Stage 1.12 dan 2.1 harus diakses)
        const stageNum = parseFloat(stage.id);
        const maxAccessibleStage = 2.1;
        const isDisabled = stageNum > maxAccessibleStage;
        
        stageCard.innerHTML = `
            <p><strong>${stage.name}</strong></p>
            <p>Musuh Lvl: ${stage.enemyLvl}</p>
            <p>Hadiah: ${stage.coinReward.toLocaleString('id-ID')} Coin</p>
            <button onclick="startBattle('${stage.id}')" ${isDisabled ? 'disabled' : ''}>${isDisabled ? 'Terkunci' : 'Lawan'}</button>
        `;
        stageList.appendChild(stageCard);
    });

    menu.classList.remove('hidden');
}

function closeExploration() {
    document.getElementById('exploration-menu').classList.add('hidden');
}

// --- Mekanisme Pertarungan (Battle) ---

function startBattle(stageId) {
    currentStage = STAGES.find(s => s.id === stageId);
    if (!currentStage) return;

    closeExploration();
    document.getElementById('main-game-screen').classList.add('hidden');
    document.getElementById('battle-screen').classList.remove('hidden');
    
    // Tentukan Stat Musuh
    const enemyLvl = currentStage.enemyLvl;
    const baseHP = 50 + enemyLvl * 10;
    currentEnemy = {
        name: `Monster ${currentStage.bg} Lv.${enemyLvl}`,
        health: baseHP,
        maxHealth: baseHP,
        power: 5 + enemyLvl * 1.5,
        defense: 2 + enemyLvl * 0.8,
        img: ENEMY_IMAGES[currentStage.bg] || ENEMY_IMAGES.default
    };

    // Set Battle Background
    const battleBgDiv = document.getElementById('battle-background');
    if (currentStage.bg === 'fire') {
        battleBgDiv.style.backgroundImage = 'url("images/battle_fire_bg.jpg")'; 
    } else if (currentStage.bg === 'ice') {
        battleBgDiv.style.backgroundImage = 'url("images/battle_ice_bg.jpg")'; 
    } else {
         battleBgDiv.style.backgroundImage = 'url("images/battle_default.jpg")'; 
    }

    // Set Image dan Stat Musuh
    document.getElementById('enemy-image').src = currentEnemy.img;
    document.getElementById('player-battle-image').src = document.getElementById('player-dragon-image').src;
    document.getElementById('enemy-name').textContent = currentEnemy.name;
    
    renderBattleSkills();
    document.getElementById('battle-log').innerHTML = '<p>Pertarungan dimulai! Pilih aksi Anda.</p>';
    updateBattleUI(); 
}

function renderBattleSkills() {
    const skillsDiv = document.getElementById('player-skills');
    skillsDiv.innerHTML = '';
    
    const skills = playerDragon.baseElementData.skills; 
    
    skills.forEach(skill => {
        const button = document.createElement('button');
        button.textContent = skill;
        button.onclick = () => playerTurn(skill);
        skillsDiv.appendChild(button);
    });
}

function playerTurn(skill) {
    const log = document.getElementById('battle-log');
    
    // Disable actions during turn
    document.getElementById('battle-actions').style.pointerEvents = 'none';

    // Logika Serangan
    let attackStat = playerDragon.power;
    let attackType = 'Fisik';
    
    // Anggap skill 1 & 3 adalah Fisik (Power), skill 2 & 4 adalah Magis (Magic)
    if (playerDragon.baseElementData.skills.indexOf(skill) % 2 !== 0) {
        attackStat = playerDragon.magic;
        attackType = 'Magis';
    }

    let baseDamage = Math.max(1, attackStat - (currentEnemy.defense * 0.5));
    let skillMultiplier = 1.0 + (playerDragon.baseElementData.skills.indexOf(skill) * 0.2); 
    let damage = Math.floor(baseDamage * skillMultiplier * (1 + Math.random() * 0.3));

    currentEnemy.health -= damage;
    currentEnemy.health = Math.max(0, currentEnemy.health);

    log.innerHTML += `<p>Anda menggunakan **${skill}**! Musuh menerima **${damage}** kerusakan ${attackType}.</p>`;

    if (currentEnemy.health <= 0) {
        updateBattleUI();
        endBattle(true);
        return;
    }

    updateBattleUI();
    
    setTimeout(enemyTurn, 1500);
}

function enemyTurn() {
    const log = document.getElementById('battle-log');
    
    // Logika Serangan Musuh
    const damage = Math.max(1, currentEnemy.power - (playerDragon.defense * 0.5));
    playerDragon.health -= damage;
    playerDragon.health = Math.max(0, playerDragon.health);

    log.innerHTML += `<p>Musuh menyerang! Anda menerima **${Math.floor(damage)}** kerusakan.</p>`;

    if (playerDragon.health <= 0) {
        updateBattleUI();
        endBattle(false);
        return;
    }
    
    updateBattleUI();
    // Enable actions for next player turn
    document.getElementById('battle-actions').style.pointerEvents = 'auto';
}

function updateBattleUI() {
    if (!currentEnemy) return;

    // Update HP musuh (Health Bar)
    const enemyHealthText = document.getElementById('enemy-health');
    const enemyHealthBarDiv = enemyHealthText.parentElement; 
    
    const currentHealth = Math.max(0, currentEnemy.health);
    const percentage = (currentHealth / currentEnemy.maxHealth) * 100;

    enemyHealthText.textContent = `${Math.round(currentHealth)}/${currentEnemy.maxHealth}`;
    enemyHealthBarDiv.style.background = `linear-gradient(to right, #ff4500 ${percentage}%, #555 ${percentage}%)`;
    
    // Update HP pemain di layar utama (stat bar)
    updateMainGameScreen();
}

function endBattle(isWin) {
    document.getElementById('battle-actions').style.pointerEvents = 'auto'; // Reset
    document.getElementById('battle-screen').classList.add('hidden');
    document.getElementById('main-game-screen').classList.remove('hidden');
    
    if (isWin) {
        const expGain = Math.floor(20 + Math.random() * 10); 
        playerDragon.coins += currentStage.coinReward;
        playerDragon.inventory['hp_potion'] += 1; 
        gainExp(expGain);

        alert(`🎉 KEMENANGAN! Anda mendapatkan ${currentStage.coinReward.toLocaleString('id-ID')} Coin dan ${expGain}% EXP! Anda juga mendapat 1 Health Potion!`);
    } else {
        alert("😭 KEKALAHAN! Naga Anda pingsan. HP dipulihkan, tapi Anda tidak mendapatkan hadiah.");
        playerDragon.health = playerDragon.maxHealth; 
    }
    
    currentEnemy = null;
    currentStage = null;
    updateMainGameScreen();
    saveCurrentGame();
}

// --- Menu Pop-up Lainnya ---

function showSkillMenu() {
    alert(`Skills ${playerDragon.element}:\n1. ${playerDragon.baseElementData.skills[0]}\n2. ${playerDragon.baseElementData.skills[1]}\n3. ${playerDragon.baseElementData.skills[2]}\n4. ${playerDragon.baseElementData.skills[3]}\n\n(Implementasi rincian efek skill di luar lingkup demo ini)`);
}

function showEvolveMenu() {
    checkEvolve();
    document.getElementById('evolve-menu').classList.remove('hidden');
}

function closeEvolveMenu() {
    document.getElementById('evolve-menu').classList.add('hidden');
}

function useItemInBattle() {
    // Logika penggunaan item (Hanya HP Potion yang relevan di sini)
    if (playerDragon.inventory['hp_potion'] > 0) {
        const restoredHP = Math.floor(playerDragon.maxHealth * 0.5);
        playerDragon.health = Math.min(playerDragon.maxHealth, playerDragon.health + restoredHP);
        playerDragon.inventory['hp_potion'] -= 1;
        alert(`Anda menggunakan Health Potion! Pulih ${restoredHP} HP.`);
        updateBattleUI();
        // Lanjutkan giliran musuh atau tunggu aksi selanjutnya
        setTimeout(enemyTurn, 1000); 
    } else {
        alert("Health Potion tidak tersedia!");
    }
}