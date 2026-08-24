// ============================================
// ZOMBIE CLICKER - İLERİ ÖZELLİKLER
// ============================================

// BOSS ZOMBİLER SİSTEMİ
class BossZombie {
    constructor(level) {
        this.level = level;
        this.maxHP = 500 + (level * 200);
        this.currentHP = this.maxHP;
        this.baseDamage = 50 + (level * 25);
        this.rewards = {
            gold: 1000 + (level * 500),
            experience: 1000 + (level * 500)
        };
        this.isActive = false;
    }

    spawn() {
        this.isActive = true;
        this.currentHP = this.maxHP;
        console.log(`🦹 Boss Seviye ${this.level} Spawn Oldu!`);
    }

    takeDamage(amount) {
        this.currentHP -= amount;
        return this.currentHP <= 0;
    }

    getHealthPercent() {
        return (this.currentHP / this.maxHP) * 100;
    }
}

// BAŞARI/ROZETLER SİSTEMİ
class Achievement {
    constructor(id, name, description, icon, unlocked = false) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.icon = icon;
        this.unlocked = unlocked;
        this.unlockedAt = null;
    }
}

const ACHIEVEMENTS = {
    firstClick: new Achievement('firstClick', '👋 İlk Tık', 'İlk zombiye tıkla', '👋'),
    killTen: new Achievement('killTen', '💀 On Ölüm', '10 zombi öldür', '💀'),
    killHundred: new Achievement('killHundred', '🧟 Yüz Ölüm', '100 zombi öldür', '🧟'),
    killThousand: new Achievement('killThousand', '🌪️ Bin Ölüm', '1000 zombi öldür', '🌪️'),
    firstBuilding: new Achievement('firstBuilding', '🏗️ İnşaatçı', 'İlk binayı inşa et', '🏗️'),
    richEnough: new Achievement('richEnough', '💰 Zengin', '1000 gold topla', '💰'),
    superRich: new Achievement('superRich', '👑 Milyoner', '1 milyon gold topla', '👑'),
    upgradeAll: new Achievement('upgradeAll', '⚡ Maksimum', 'Tüm yükseltmeleri al', '⚡'),
    criticalHit: new Achievement('criticalHit', '⚔️ Kritik', 'İlk kritik isabet yap', '⚔️'),
    bossDominator: new Achievement('bossDominator', '🦹 Boss Katili', 'İlk bosu öldür', '🦹')
};

// PRESTIGE SİSTEMİ
class PrestigeSystem {
    constructor(gameState) {
        this.prestigeLevel = 0;
        this.prestigePoints = 0;
        this.totalPrestigeFromResets = 0;
        this.gameState = gameState;
    }

    calculatePrestigePoints() {
        // Toplam gold'un 10% prestige puan olarak veriliyor
        return Math.floor(this.gameState.totalGold * 0.1);
    }

    canPrestige() {
        return this.gameState.totalKills >= 1000;
    }

    doPrestige() {
        if (!this.canPrestige()) {
            return false;
        }

        const points = this.calculatePrestigePoints();
        this.prestigeLevel++;
        this.totalPrestigeFromResets += points;

        // Bonus hesapla
        const goldBonus = points * 0.05; // Her prestige point'te %5 gold bonus
        const damageBonus = Math.floor(points * 0.01); // Hasar bonusu

        return {
            success: true,
            prestigeLevel: this.prestigeLevel,
            goldBonus,
            damageBonus,
            message: `🎉 Prestige ${this.prestigeLevel}! +${goldBonus.toFixed(0)}% Gold Bonusu!`
        };
    }

    getPrestigeMultiplier() {
        // Prestige seviyeleri hasar ve gold'u çoğaltan
        return 1 + (this.prestigeLevel * 0.1); // Her prestijde +10% çarpan
    }
}

// QUEST/GÖREV SİSTEMİ
class Quest {
    constructor(id, name, description, targetValue, reward, icon) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.targetValue = targetValue;
        this.currentValue = 0;
        this.reward = reward;
        this.icon = icon;
        this.completed = false;
    }

    progress(amount = 1) {
        if (!this.completed) {
            this.currentValue += amount;
            if (this.currentValue >= this.targetValue) {
                this.completed = true;
                return true;
            }
        }
        return false;
    }

    getProgress() {
        return Math.min(100, (this.currentValue / this.targetValue) * 100);
    }
}

const DAILY_QUESTS = [
    new Quest('daily1', '🧟 Zombi Avcı', '100 zombi öldür', 100, { gold: 5000 }, '🧟'),
    new Quest('daily2', '💰 Zenginlik Peşinde', '50,000 gold kazan', 50000, { gold: 10000 }, '💰'),
    new Quest('daily3', '⚔️ Savaşçı', 'Tüm yükseltmeleri bir kere satın al', 5, { prestigePoints: 100 }, '⚔️'),
    new Quest('daily4', '🏗️ İnşaatçı', '10 bina inşa et', 10, { gold: 8000 }, '🏗️'),
    new Quest('daily5', '⚡ Kritik Ustası', '5 kritik isabet yap', 5, { damageBonus: 10 }, '⚡')
];

// LEADERBOARD SİSTEMİ
class Leaderboard {
    constructor() {
        this.entries = [];
        this.loadFromStorage();
    }

    addEntry(playerName, kills, gold, level, timestamp = Date.now()) {
        this.entries.push({
            name: playerName,
            kills,
            gold,
            level,
            timestamp
        });

        // En iyileri sırala ve ilk 100'ü tut
        this.entries.sort((a, b) => b.kills - a.kills);
        this.entries = this.entries.slice(0, 100);

        this.saveToStorage();
    }

    getTopEntries(count = 10) {
        return this.entries.slice(0, count);
    }

    saveToStorage() {
        localStorage.setItem('zombieClickerLeaderboard', JSON.stringify(this.entries));
    }

    loadFromStorage() {
        const data = localStorage.getItem('zombieClickerLeaderboard');
        if (data) {
            try {
                this.entries = JSON.parse(data);
            } catch (e) {
                console.error('Leaderboard yüklenirken hata:', e);
            }
        }
    }
}

// TEMA SİSTEMİ
class ThemeManager {
    constructor() {
        this.themes = {
            dark: {
                name: 'Koyu Tema',
                colors: {
                    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
                    primary: '#00d4ff',
                    gold: '#ffd700',
                    health: '#00ff88',
                    accent: '#ff006e'
                }
            },
            neon: {
                name: 'Neon Tema',
                colors: {
                    background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a3e 100%)',
                    primary: '#00ff00',
                    gold: '#ffff00',
                    health: '#ff00ff',
                    accent: '#00ffff'
                }
            },
            nature: {
                name: 'Doğa Teması',
                colors: {
                    background: 'linear-gradient(135deg, #2d5016 0%, #3a6b35 100%)',
                    primary: '#7cfc00',
                    gold: '#daa520',
                    health: '#32cd32',
                    accent: '#ff8c00'
                }
            },
            blood: {
                name: 'Kan Teması',
                colors: {
                    background: 'linear-gradient(135deg, #2a0000 0%, #4a0000 100%)',
                    primary: '#ff1744',
                    gold: '#ffd700',
                    health: '#ff5722',
                    accent: '#c41c3b'
                }
            }
        };

        this.currentTheme = 'dark';
        this.loadFromStorage();
    }

    setTheme(themeName) {
        if (this.themes[themeName]) {
            this.currentTheme = themeName;
            this.applyTheme();
            this.saveToStorage();
        }
    }

    applyTheme() {
        const theme = this.themes[this.currentTheme];
        const root = document.documentElement;

        root.style.setProperty('--bg-color', theme.colors.background);
        root.style.setProperty('--primary-color', theme.colors.primary);
        root.style.setProperty('--gold-color', theme.colors.gold);
        root.style.setProperty('--health-color', theme.colors.health);
        root.style.setProperty('--accent-color', theme.colors.accent);
    }

    getThemeNames() {
        return Object.keys(this.themes);
    }

    saveToStorage() {
        localStorage.setItem('zombieClickerTheme', this.currentTheme);
    }

    loadFromStorage() {
        const theme = localStorage.getItem('zombieClickerTheme');
        if (theme && this.themes[theme]) {
            this.currentTheme = theme;
            this.applyTheme();
        }
    }
}

// SES EFEKTLERI SİSTEMİ
class SoundManager {
    constructor() {
        this.soundsEnabled = true;
        this.volume = 0.5;
        this.loadFromStorage();
        this.sounds = this.createSounds();
    }

    createSounds() {
        // Web Audio API ile sesler oluştur
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        return {
            click: () => this.playTone(400, 0.1, audioContext),
            levelUp: () => this.playTone(800, 0.3, audioContext),
            kill: () => this.playTone(600, 0.15, audioContext),
            critical: () => this.playTone(1000, 0.2, audioContext),
            purchase: () => this.playTone(500, 0.1, audioContext)
        };
    }

    playTone(frequency, duration, audioContext) {
        if (!this.soundsEnabled) return;

        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(this.volume, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
    }

    setSoundEnabled(enabled) {
        this.soundsEnabled = enabled;
        this.saveToStorage();
    }

    setVolume(level) {
        this.volume = Math.max(0, Math.min(1, level));
        this.saveToStorage();
    }

    saveToStorage() {
        localStorage.setItem('zombieClickerSounds', JSON.stringify({
            enabled: this.soundsEnabled,
            volume: this.volume
        }));
    }

    loadFromStorage() {
        const data = localStorage.getItem('zombieClickerSounds');
        if (data) {
            try {
                const { enabled, volume } = JSON.parse(data);
                this.soundsEnabled = enabled;
                this.volume = volume;
            } catch (e) {
                console.error('Ses ayarları yüklenirken hata:', e);
            }
        }
    }
}

// DİYET KALKÜLATÖRÜ - En Optimal Yükseltme Stratejisi
class StrategyCalculator {
    static calculateROI(upgrade, gameState) {
        // Return on Investment hesapla
        const cost = gameState.calculateUpgradeCost(upgrade);
        const benefit = upgrade.level * 10; // Basitleştirilmiş fayda
        return benefit / cost;
    }

    static getOptimalUpgrade(upgrades, gameState) {
        let bestUpgrade = null;
        let bestROI = 0;

        for (const [key, upgrade] of Object.entries(upgrades)) {
            const roi = this.calculateROI(upgrade, gameState);
            if (roi > bestROI && gameState.gold >= gameState.calculateUpgradeCost(upgrade)) {
                bestROI = roi;
                bestUpgrade = key;
            }
        }

        return bestUpgrade;
    }

    static analyzePlayStyle() {
        // Oyuncu oynama stilini analiz et
        return {
            aggressive: 'Hızlı tıklama, yüksek tık hasar',
            passive: 'Otomatik tıklamaya odaklanma',
            balanced: 'Dengeli büyüme'
        };
    }
}

// ANALİTİKS SİSTEMİ
class Analytics {
    constructor() {
        this.sessions = [];
        this.currentSession = {
            startTime: Date.now(),
            kills: 0,
            goldEarned: 0,
            upgrades: 0,
            buildings: 0
        };
    }

    recordKill(goldEarned) {
        this.currentSession.kills++;
        this.currentSession.goldEarned += goldEarned;
    }

    recordUpgrade() {
        this.currentSession.upgrades++;
    }

    recordBuilding() {
        this.currentSession.buildings++;
    }

    endSession() {
        const duration = Date.now() - this.currentSession.startTime;
        this.currentSession.duration = duration;
        this.currentSession.efficiency = {
            killsPerMinute: (this.currentSession.kills / (duration / 60000)).toFixed(2),
            goldPerMinute: (this.currentSession.goldEarned / (duration / 60000)).toFixed(2)
        };

        this.sessions.push({ ...this.currentSession });
        return this.currentSession;
    }

    getStats() {
        if (this.sessions.length === 0) return null;

        const avgKills = this.sessions.reduce((sum, s) => sum + s.kills, 0) / this.sessions.length;
        const totalGold = this.sessions.reduce((sum, s) => sum + s.goldEarned, 0);

        return {
            totalSessions: this.sessions.length,
            averageKillsPerSession: avgKills.toFixed(0),
            totalGoldEarned: totalGold,
            totalPlayTime: this.sessions.reduce((sum, s) => sum + s.duration, 0)
        };
    }
}

// OYUN GÜNCELLEMELERİ - İleri Özelliklerle Entegrasyon
if (typeof ZombieClickerGame !== 'undefined') {
    // Mevcut ZombieClickerGame sınıfını genişlet
    ZombieClickerGame.prototype.initAdvancedFeatures = function() {
        this.prestige = new PrestigeSystem(this.gameState);
        this.achievements = { ...ACHIEVEMENTS };
        this.quests = [...DAILY_QUESTS];
        this.leaderboard = new Leaderboard();
        this.themeManager = new ThemeManager();
        this.soundManager = new SoundManager();
        this.analytics = new Analytics();
        this.currentBoss = null;

        // Boss spawn kontrolü
        this.checkBossSpawn();
    };

    ZombieClickerGame.prototype.checkBossSpawn = function() {
        // Her 100 zombide boss spawn
        if (this.gameState.totalKills % 100 === 0 && this.gameState.totalKills > 0) {
            const bossLevel = Math.floor(this.gameState.totalKills / 100);
            this.currentBoss = new BossZombie(bossLevel);
            this.currentBoss.spawn();
        }
    };

    ZombieClickerGame.prototype.unlockAchievement = function(achievementId) {
        if (this.achievements[achievementId] && !this.achievements[achievementId].unlocked) {
            this.achievements[achievementId].unlocked = true;
            this.achievements[achievementId].unlockedAt = Date.now();
            console.log(`🏆 Başarı Açıldı: ${this.achievements[achievementId].name}`);
        }
    };

    ZombieClickerGame.prototype.updateQuests = function(questType, amount) {
        this.quests.forEach(quest => {
            if (quest.progress(amount)) {
                console.log(`✅ Görev Tamamlandı: ${quest.name}`);
                this.gameState.gold += quest.reward.gold || 0;
            }
        });
    };
}

// İLERİ ÖZELLİKLERİ DIŞA AKTAR
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        BossZombie,
        Achievement,
        PrestigeSystem,
        Quest,
        Leaderboard,
        ThemeManager,
        SoundManager,
        StrategyCalculator,
        Analytics,
        ACHIEVEMENTS,
        DAILY_QUESTS
    };
}

console.log('🚀 İleri Özellikler Sistemi Yüklendi!');
