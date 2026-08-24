// ============================================
// ZOMBIE CLICKER - OYUN MOTOR
// ============================================

class ZombieClickerGame {
    constructor() {
        // Oyun Durumu
        this.gameState = {
            kills: 0,
            totalKills: 0,
            gold: 0,
            totalGold: 0,
            playerLevel: 1,
            killsPerSecond: 0,
            damage: 1,
            goldMultiplier: 1,
            criticalChance: 0,
            criticalDamage: 1.5,
            autoClickRate: 0,
            sessionStartTime: Date.now()
        };

        // Zombi Sağlığı
        this.zombieState = {
            maxHP: 100,
            currentHP: 100
        };

        // Yükseltmeler
        this.upgrades = {
            damageBoost: {
                name: "💪 Hasar Artışı",
                baseCost: 50,
                level: 0,
                effect: (level) => level * 1
            },
            criticalStrike: {
                name: "⚡ Kritik İsabet",
                baseCost: 150,
                level: 0,
                effect: (level) => level * 5
            },
            goldMultiplier: {
                name: "💰 Gold Çarpanı",
                baseCost: 200,
                level: 0,
                effect: (level) => level * 0.25
            },
            autoClicker: {
                name: "🤖 Oto-Tıklayıcı",
                baseCost: 500,
                level: 0,
                effect: (level) => level * 1
            },
            doubleGold: {
                name: "🏆 Çift Gold",
                baseCost: 1000,
                level: 0,
                effect: (level) => level * 0.5
            }
        };

        // Binalar
        this.buildings = {
            archer: {
                name: "Okçu Kamp",
                emoji: "🏹",
                baseCost: 100,
                owned: 0,
                killsPerSecond: 0.1
            },
            warrior: {
                name: "Savaşçı Kulesi",
                emoji: "⚔️",
                baseCost: 500,
                owned: 0,
                killsPerSecond: 1
            },
            mage: {
                name: "Büyücü Menaresi",
                emoji: "🧙",
                baseCost: 2000,
                owned: 0,
                killsPerSecond: 5
            },
            dragon: {
                name: "Ejderha İsitasyonu",
                emoji: "🐉",
                baseCost: 10000,
                owned: 0,
                killsPerSecond: 50
            }
        };

        // DOM Elemanları
        this.elements = {
            killCount: document.getElementById('killCount'),
            goldCount: document.getElementById('goldCount'),
            killsPerSecond: document.getElementById('killsPerSecond'),
            playerLevel: document.getElementById('playerLevel'),
            zombieBtn: document.getElementById('zombieBtn'),
            healthFill: document.getElementById('healthFill'),
            zombieHP: document.getElementById('zombieHP'),
            upgradesList: document.getElementById('upgradesList'),
            upgradesFullList: document.getElementById('upgradesFullList'),
            buildingsGrid: document.getElementById('buildingsGrid'),
            damageInfo: document.getElementById('damageInfo'),
            autoInfo: document.getElementById('autoInfo'),
            multiplierInfo: document.getElementById('multiplierInfo'),
            totalKills: document.getElementById('totalKills'),
            totalGold: document.getElementById('totalGold'),
            sessionTime: document.getElementById('sessionTime'),
            tabBtns: document.querySelectorAll('.tab-btn'),
            tabContents: document.querySelectorAll('.tab-content')
        };

        // Event Dinleyicileri
        this.setupEventListeners();
        
        // İlk Render
        this.render();
        
        // Otomatik Oyun Döngüsü
        setInterval(() => this.autoClick(), 100);
        setInterval(() => this.updateStats(), 500);
        setInterval(() => this.updateSessionTime(), 1000);

        // LocalStorage'dan Yükleme
        this.loadGame();
    }

    // ============================================
    // TEK CLICK
    // ============================================

    handleZombieClick() {
        const damage = this.calculateDamage();
        this.dealDamage(damage);
        
        // Floating Damage Göster
        this.showFloatingDamage(damage);
        
        // Tıklama Animasyonu
        this.playClickAnimation();
    }

    calculateDamage() {
        let damage = this.gameState.damage;
        
        // Kritik İsabet Kontrolü
        if (Math.random() < this.gameState.criticalChance) {
            damage *= this.gameState.criticalDamage;
            return { amount: Math.floor(damage), isCritical: true };
        }
        
        return { amount: damage, isCritical: false };
    }

    dealDamage(damageObj) {
        this.zombieState.currentHP -= damageObj.amount;
        
        if (this.zombieState.currentHP <= 0) {
            this.killZombie(damageObj);
        } else {
            this.render();
        }
    }

    killZombie(damageObj) {
        // Öldürülen zombi sayısı
        this.gameState.kills++;
        this.gameState.totalKills++;
        
        // Gold Kazanımı
        let goldGain = Math.floor(10 * this.gameState.goldMultiplier);
        this.gameState.gold += goldGain;
        this.gameState.totalGold += goldGain;
        
        // Seviye Kontrolü
        this.checkLevelUp();
        
        // Yeni Zombi Spawn
        this.spawnNewZombie();
        
        this.render();
    }

    spawnNewZombie() {
        this.zombieState.currentHP = this.zombieState.maxHP;
        // Zorluk Artışı - Her 10 zombide sağlık +10
        if (this.gameState.totalKills % 10 === 0) {
            this.zombieState.maxHP += 10;
        }
    }

    checkLevelUp() {
        const killsForNextLevel = this.gameState.playerLevel * 25;
        if (this.gameState.kills >= killsForNextLevel) {
            this.gameState.playerLevel++;
            this.gameState.kills = 0;
            this.showLevelUpNotification();
        }
    }

    // ============================================
    // OTOMATIK CLICK
    // ============================================

    autoClick() {
        if (this.gameState.autoClickRate > 0) {
            const clickRate = this.gameState.autoClickRate / 10; // 100ms döngü
            if (Math.random() < clickRate) {
                const damage = this.calculateDamage();
                this.dealDamage(damage);
            }
        }
    }

    // ============================================
    // YÜKSELTMELER
    // ============================================

    purchaseUpgrade(upgradeName) {
        const upgrade = this.upgrades[upgradeName];
        if (!upgrade) return;

        const cost = this.calculateUpgradeCost(upgrade);
        
        if (this.gameState.gold >= cost) {
            this.gameState.gold -= cost;
            upgrade.level++;
            
            // Efekti Uygula
            this.applyUpgradeEffect(upgradeName);
            
            this.render();
            this.saveGame();
        } else {
            this.showNotification("Yeterli gold yok!", "error");
        }
    }

    calculateUpgradeCost(upgrade) {
        return Math.floor(upgrade.baseCost * Math.pow(1.15, upgrade.level));
    }

    applyUpgradeEffect(upgradeName) {
        switch(upgradeName) {
            case 'damageBoost':
                this.gameState.damage += 1;
                break;
            case 'criticalStrike':
                this.gameState.criticalChance += 0.05;
                break;
            case 'goldMultiplier':
                this.gameState.goldMultiplier += 0.25;
                break;
            case 'autoClicker':
                this.gameState.autoClickRate += 1;
                break;
            case 'doubleGold':
                this.gameState.goldMultiplier += 0.5;
                break;
        }
    }

    // ============================================
    // BINALAR
    // ============================================

    purchaseBuilding(buildingName) {
        const building = this.buildings[buildingName];
        if (!building) return;

        const cost = this.calculateBuildingCost(building);
        
        if (this.gameState.gold >= cost) {
            this.gameState.gold -= cost;
            building.owned++;
            
            // Otomatik Tık Hızı Artır
            this.gameState.autoClickRate += building.killsPerSecond * 10;
            
            this.render();
            this.saveGame();
        } else {
            this.showNotification("Yeterli gold yok!", "error");
        }
    }

    calculateBuildingCost(building) {
        return Math.floor(building.baseCost * Math.pow(1.1, building.owned));
    }

    // ============================================
    // GÖRÜNÜM GÜNCELLEME
    // ============================================

    render() {
        this.updateStats();
        this.updateZombieDisplay();
        this.updateUpgrades();
        this.updateBuildings();
        this.updateInfoCards();
    }

    updateStats() {
        this.elements.killCount.textContent = this.gameState.totalKills.toLocaleString();
        this.elements.goldCount.textContent = this.gameState.gold.toLocaleString();
        this.elements.playerLevel.textContent = this.gameState.playerLevel;
        this.elements.killsPerSecond.textContent = (this.gameState.autoClickRate / 10).toFixed(1);
    }

    updateZombieDisplay() {
        this.elements.zombieHP.textContent = Math.ceil(this.zombieState.currentHP);
        
        const healthPercent = (this.zombieState.currentHP / this.zombieState.maxHP) * 100;
        this.elements.healthFill.style.width = Math.max(0, healthPercent) + '%';
    }

    updateUpgrades() {
        // Sağ Panel Yükseltmeleri
        this.elements.upgradesList.innerHTML = Object.entries(this.upgrades).map(([key, upgrade]) => {
            const cost = this.calculateUpgradeCost(upgrade);
            const canAfford = this.gameState.gold >= cost;
            
            return `
                <button 
                    class="upgrade-item ${!canAfford ? 'disabled' : ''}"
                    onclick="game.purchaseUpgrade('${key}')"
                    ${!canAfford ? 'disabled' : ''}
                >
                    <div class="upgrade-name">${upgrade.name}</div>
                    <div class="upgrade-cost">💰 ${cost.toLocaleString()}</div>
                    <div class="upgrade-level">Seviye: ${upgrade.level}</div>
                </button>
            `;
        }).join('');

        // Tam Yükseltmeler Sekmesi
        this.elements.upgradesFullList.innerHTML = Object.entries(this.upgrades).map(([key, upgrade]) => {
            const cost = this.calculateUpgradeCost(upgrade);
            const canAfford = this.gameState.gold >= cost;
            
            return `
                <button 
                    class="upgrade-card ${!canAfford ? 'disabled' : ''}"
                    onclick="game.purchaseUpgrade('${key}')"
                    ${!canAfford ? 'disabled' : ''}
                >
                    <div class="upgrade-card-title">${upgrade.name}</div>
                    <div class="upgrade-card-cost">Maliyet: ${cost.toLocaleString()} 💰</div>
                    <div class="upgrade-card-effect">+${upgrade.level * (this.upgrades[key].baseCost / 100)}</div>
                </button>
            `;
        }).join('');
    }

    updateBuildings() {
        this.elements.buildingsGrid.innerHTML = Object.entries(this.buildings).map(([key, building]) => {
            const cost = this.calculateBuildingCost(building);
            const canAfford = this.gameState.gold >= cost;
            
            return `
                <button 
                    class="building-card ${!canAfford ? 'disabled' : ''}"
                    onclick="game.purchaseBuilding('${key}')"
                    ${!canAfford ? 'disabled' : ''}
                >
                    <div class="building-emoji">${building.emoji}</div>
                    <div class="building-name">${building.name}</div>
                    <div class="building-owned">Sahip: ${building.owned}</div>
                    <div class="building-cost">💰 ${cost.toLocaleString()}</div>
                </button>
            `;
        }).join('');
    }

    updateInfoCards() {
        this.elements.damageInfo.textContent = `${this.gameState.damage} hasar/tık`;
        this.elements.autoInfo.textContent = `${(this.gameState.autoClickRate / 10).toFixed(1)} zombi/sn`;
        this.elements.multiplierInfo.textContent = `x${this.gameState.goldMultiplier.toFixed(2)}`;
        
        this.elements.totalKills.textContent = this.gameState.totalKills.toLocaleString();
        this.elements.totalGold.textContent = this.gameState.totalGold.toLocaleString();
    }

    // ============================================
    // ANİMASYONLAR VE EFEKTLER
    // ============================================

    playClickAnimation() {
        const btn = this.elements.zombieBtn;
        btn.style.animation = 'none';
        
        setTimeout(() => {
            btn.style.animation = 'breathe 2s ease-in-out infinite';
        }, 10);
    }

    showFloatingDamage(damageObj) {
        const btn = this.elements.zombieBtn;
        const rect = btn.getBoundingClientRect();
        
        const floatingDamage = document.createElement('div');
        floatingDamage.className = `floating-damage ${damageObj.isCritical ? 'damage-critical' : 'damage-normal'}`;
        floatingDamage.textContent = damageObj.isCritical ? `${Math.floor(damageObj.amount)}!` : damageObj.amount;
        floatingDamage.style.left = (rect.left + rect.width / 2) + 'px';
        floatingDamage.style.top = (rect.top + rect.height / 2) + 'px';
        
        document.body.appendChild(floatingDamage);
        
        setTimeout(() => floatingDamage.remove(), 1000);
    }

    showLevelUpNotification() {
        this.showNotification(`🎉 Seviye ${this.gameState.playerLevel} Yükseltin!`, "success");
    }

    showNotification(message, type = "info") {
        // Basit konsol bildirimi (UI genişlemeleri için hazır)
        console.log(`[${type.toUpperCase()}] ${message}`);
    }

    updateSessionTime() {
        const elapsed = Date.now() - this.gameState.sessionStartTime;
        const hours = Math.floor(elapsed / 3600000);
        const minutes = Math.floor((elapsed % 3600000) / 60000);
        const seconds = Math.floor((elapsed % 60000) / 1000);
        
        const timeString = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        this.elements.sessionTime.textContent = timeString;
    }

    // ============================================
    // EVENT DINLEYICILERI
    // ============================================

    setupEventListeners() {
        // Zombi Tıklaması
        this.elements.zombieBtn.addEventListener('click', () => this.handleZombieClick());

        // Sekme Değiştirme
        this.elements.tabBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });

        // Otomatik Kaydetme
        setInterval(() => this.saveGame(), 30000);
    }

    switchTab(tabName) {
        // Tüm sekmeler pasif yap
        this.elements.tabContents.forEach(content => content.classList.remove('active'));
        this.elements.tabBtns.forEach(btn => btn.classList.remove('active'));

        // Seçili sekmeyi aktif yap
        document.getElementById(`${tabName}-tab`).classList.add('active');
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    }

    // ============================================
    // KAYDETME VE YÜKLEME
    // ============================================

    saveGame() {
        const saveData = {
            gameState: this.gameState,
            zombieState: this.zombieState,
            upgrades: this.upgrades,
            buildings: this.buildings,
            timestamp: Date.now()
        };
        
        localStorage.setItem('zombieClickerSave', JSON.stringify(saveData));
        console.log('Oyun Kaydedildi!');
    }

    loadGame() {
        const saveData = localStorage.getItem('zombieClickerSave');
        
        if (saveData) {
            try {
                const data = JSON.parse(saveData);
                this.gameState = data.gameState;
                this.zombieState = data.zombieState;
                this.upgrades = data.upgrades;
                this.buildings = data.buildings;
                
                // Session başlangıç zamanını güncelleyen tuşuncu bu session'ı temel alır
                this.gameState.sessionStartTime = Date.now();
                
                console.log('Oyun Yüklendi!');
                this.render();
            } catch (e) {
                console.error('Oyun yüklenirken hata:', e);
            }
        }
    }

    resetGame() {
        if (confirm('Oyunu sıfırlamak istediğinizden emin misiniz? Bu işlem geri alınamaz!')) {
            localStorage.removeItem('zombieClickerSave');
            location.reload();
        }
    }
}

// ============================================
// OYUN BAŞLAT
// ============================================

let game;
window.addEventListener('DOMContentLoaded', () => {
    game = new ZombieClickerGame();
    console.log('🧟 Zombie Clicker Oyunu Başlatıldı!');
});
