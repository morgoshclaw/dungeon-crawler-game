// Dungeon Crawler - Roguelike Game

class Game {
    constructor() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');
        
        // Game constants
        this.TILE_SIZE = 32;
        this.MAP_WIDTH = 25;
        this.MAP_HEIGHT = 20;
        
        this.canvas.width = this.TILE_SIZE * this.MAP_WIDTH;
        this.canvas.height = this.TILE_SIZE * this.MAP_HEIGHT;
        
        // Game state
        this.floor = 1;
        this.gold = 0;
        this.gameOver = false;
        this.enemiesKilled = 0;
        this.itemsCollected = 0;
        
        // Load high score and run counter from localStorage
        this.highScore = parseInt(localStorage.getItem('dungeonCrawlerHighScore') || '0');
        this.totalRuns = parseInt(localStorage.getItem('dungeonCrawlerTotalRuns') || '0');
        
        // Visual effects
        this.shakeAmount = 0;
        this.damageNumbers = [];
        this.flashTiles = [];
        
        // Message log
        this.messages = [];
        this.maxMessages = 15;
        
        // Player
        this.player = {
            x: 0,
            y: 0,
            maxHp: 100,
            hp: 100,
            maxMana: 50,
            mana: 50,
            attack: 5,
            defense: 2,
            poisoned: 0, // turns remaining
            blessed: 0,   // turns remaining
            spells: [] // Known spells
        };
        
        // Map and entities
        this.map = [];
        this.enemies = [];
        this.items = [];
        this.specialObjects = []; // Shrines, chests, altars
        this.traps = []; // Hazards and traps
        
        // Item types
        this.itemTypes = {
            potion: { name: 'Health Potion', icon: '🧪', effect: 'heal', value: 30 },
            sword: { name: 'Sword', icon: '⚔️', effect: 'attack', value: 2 },
            shield: { name: 'Shield', icon: '🛡️', effect: 'defense', value: 1 },
            megaPotion: { name: 'Mega Potion', icon: '🍷', effect: 'heal', value: 50 },
            ring: { name: 'Power Ring', icon: '💍', effect: 'attack', value: 3 },
            amulet: { name: 'Guardian Amulet', icon: '📿', effect: 'defense', value: 2 },
            elixir: { name: 'Max HP Elixir', icon: '⚗️', effect: 'maxhp', value: 20 },
            gem: { name: 'Lucky Gem', icon: '💎', effect: 'gold', value: 0 }
        };
        
        // Enemy types
        this.enemyTypes = {
            goblin: { name: 'Goblin', icon: '👺', hpMult: 0.8, atkMult: 0.9, defMult: 0.7, goldMult: 0.8 },
            orc: { name: 'Orc', icon: '👹', hpMult: 1.0, atkMult: 1.0, defMult: 1.0, goldMult: 1.0 },
            troll: { name: 'Troll', icon: '👿', hpMult: 1.5, atkMult: 0.8, defMult: 1.3, goldMult: 1.5 },
            demon: { name: 'Demon', icon: '😈', hpMult: 1.2, atkMult: 1.3, defMult: 0.9, goldMult: 1.3 },
            skeleton: { name: 'Skeleton', icon: '💀', hpMult: 0.7, atkMult: 1.1, defMult: 0.5, goldMult: 0.9, ranged: true },
            ghost: { name: 'Ghost', icon: '👻', hpMult: 0.6, atkMult: 0.8, defMult: 0.3, goldMult: 1.2, phasing: true },
            bat: { name: 'Bat', icon: '🦇', hpMult: 0.5, atkMult: 0.7, defMult: 0.4, goldMult: 0.7, fast: true },
            spider: { name: 'Spider', icon: '🕷️', hpMult: 0.9, atkMult: 1.0, defMult: 0.6, goldMult: 1.0, webbing: true }
        };
        
        // Boss types (appear every 5 floors)
        this.bossTypes = {
            goblinKing: { name: 'Goblin King', icon: '👑', hpMult: 3.0, atkMult: 1.5, defMult: 1.2, goldMult: 5.0, color: '#FFD700' },
            orcWarlord: { name: 'Orc Warlord', icon: '⚔️', hpMult: 3.5, atkMult: 1.8, defMult: 1.5, goldMult: 6.0, color: '#DC143C' },
            ancientTroll: { name: 'Ancient Troll', icon: '🐉', hpMult: 5.0, atkMult: 1.3, defMult: 2.0, goldMult: 7.0, color: '#228B22' },
            demonLord: { name: 'Demon Lord', icon: '👾', hpMult: 4.0, atkMult: 2.2, defMult: 1.3, goldMult: 8.0, color: '#8B008B' }
        };
        
        // Trap types
        this.trapTypes = {
            spikes: { name: 'Spike Trap', icon: '🗡️', damage: 15, color: '#95a5a6', visible: false },
            fire: { name: 'Fire Trap', icon: '🔥', damage: 20, color: '#e74c3c', visible: true },
            poison: { name: 'Poison Pool', icon: '🟢', damage: 10, color: '#27ae60', visible: true, poison: true },
            ice: { name: 'Ice Patch', icon: '❄️', damage: 5, color: '#3498db', visible: true, slow: true },
            web: { name: 'Spider Web', icon: '🕸️', damage: 8, color: '#8B7355', visible: true, slow: true }
        };
        
        // Spell types
        this.spellTypes = {
            fireball: { name: 'Fireball', icon: '🔥', manaCost: 15, damage: 25, range: 5, color: '#ff6600' },
            heal: { name: 'Heal', icon: '💚', manaCost: 12, healAmount: 30, color: '#2ecc71' },
            teleport: { name: 'Teleport', icon: '🌀', manaCost: 20, range: 7, color: '#9b59b6' },
            lightning: { name: 'Lightning', icon: '⚡', manaCost: 18, damage: 30, range: 6, color: '#f1c40f' },
            shield: { name: 'Magic Shield', icon: '🛡️', manaCost: 10, defBonus: 5, duration: 5, color: '#3498db' },
            detect: { name: 'Detect Traps', icon: '👁️', manaCost: 8, range: 10, color: '#95a5a6' }
        };
        
        this.bossesDefeated = 0;
        this.selectedSpell = null; // Currently selected spell for casting
        
        this.setupEventListeners();
        this.generateFloor();
        this.placeInRoom();
        this.updateUI();
        this.render();
        
        // Welcome messages
        this.addMessage('Welcome to the dungeon! Find the stairs (▼) to descend.', 'info');
        this.addMessage('Bump into enemies to attack. Collect items to power up!', 'info');
        this.addMessage('Press H for help. Good luck, adventurer!', 'info');
        console.log('Dungeon Crawler initialized');
    }
    
    addMessage(text, type = 'info') {
        this.messages.push({ text, type, timestamp: Date.now() });
        
        // Limit message count
        if (this.messages.length > this.maxMessages) {
            this.messages.shift();
        }
        
        // Update DOM
        const logContent = document.getElementById('log-content');
        const messageDiv = document.createElement('div');
        messageDiv.className = `log-message log-${type}`;
        messageDiv.textContent = text;
        logContent.appendChild(messageDiv);
        
        // Remove old messages from DOM
        while (logContent.children.length > this.maxMessages) {
            logContent.removeChild(logContent.firstChild);
        }
        
        // Auto-scroll to bottom
        logContent.scrollTop = logContent.scrollHeight;
    }
    
    setupEventListeners() {
        // Keyboard controls
        document.addEventListener('keydown', (e) => {
            if (this.gameOver) return;
            
            const key = e.key.toLowerCase();
            let dx = 0, dy = 0;
            
            // Movement keys
            if (key === 'arrowup' || key === 'w') dy = -1;
            else if (key === 'arrowdown' || key === 's') dy = 1;
            else if (key === 'arrowleft' || key === 'a') dx = -1;
            else if (key === 'arrowright' || key === 'd') dx = 1;
            // Help key
            else if (key === 'h' || key === '?') {
                e.preventDefault();
                this.showHelp();
                return;
            }
            // Reset key
            else if (key === 'r' && this.gameOver) {
                e.preventDefault();
                this.resetGame();
                return;
            }
            
            if (dx !== 0 || dy !== 0) {
                e.preventDefault();
                this.movePlayer(dx, dy);
            }
        });
        
        // Buttons
        document.getElementById('new-game-btn').addEventListener('click', () => {
            this.resetGame();
        });
        
        document.getElementById('restart-btn').addEventListener('click', () => {
            this.resetGame();
        });
        
        document.getElementById('help-btn').addEventListener('click', () => {
            this.showHelp();
        });
    }
    
    generateFloor() {
        // Create map filled with walls
        this.map = [];
        for (let y = 0; y < this.MAP_HEIGHT; y++) {
            this.map[y] = [];
            for (let x = 0; x < this.MAP_WIDTH; x++) {
                this.map[y][x] = 1; // All walls initially
            }
        }
        
        // Generate rooms
        this.rooms = [];
        const numRooms = 6 + Math.floor(this.floor / 2);
        const maxAttempts = 100;
        
        for (let i = 0; i < numRooms; i++) {
            let attempts = 0;
            let placed = false;
            
            while (!placed && attempts < maxAttempts) {
                attempts++;
                
                // Random room size
                const width = Math.floor(Math.random() * 6) + 4; // 4-9 wide
                const height = Math.floor(Math.random() * 5) + 3; // 3-7 tall
                const x = Math.floor(Math.random() * (this.MAP_WIDTH - width - 2)) + 1;
                const y = Math.floor(Math.random() * (this.MAP_HEIGHT - height - 2)) + 1;
                
                const newRoom = { x, y, width, height };
                
                // Check if room overlaps with existing rooms
                let overlaps = false;
                for (const room of this.rooms) {
                    if (this.roomsOverlap(newRoom, room)) {
                        overlaps = true;
                        break;
                    }
                }
                
                if (!overlaps) {
                    this.carveRoom(newRoom);
                    
                    // Connect to previous room with corridor
                    if (this.rooms.length > 0) {
                        const prevRoom = this.rooms[this.rooms.length - 1];
                        this.createCorridor(
                            this.getRoomCenter(prevRoom),
                            this.getRoomCenter(newRoom)
                        );
                    }
                    
                    // Mark room type (normal, shrine, treasure, cursed)
                    newRoom.type = 'normal';
                    
                    this.rooms.push(newRoom);
                    placed = true;
                }
            }
        }
        
        console.log(`Generated ${this.rooms.length} rooms on floor ${this.floor}`);
        
        // Assign special room types (skip first and last room - player start and stairs)
        if (this.rooms.length > 3) {
            const middleRooms = this.rooms.slice(1, -1);
            
            // Shrine room (15% chance per floor, max 1)
            if (Math.random() < 0.15 && this.floor >= 2) {
                const shrineRoom = middleRooms[Math.floor(Math.random() * middleRooms.length)];
                shrineRoom.type = 'shrine';
            }
            
            // Treasure room (10% chance, floor 3+, max 1)
            if (Math.random() < 0.10 && this.floor >= 3) {
                const treasureRoom = middleRooms.find(r => r.type === 'normal');
                if (treasureRoom) {
                    treasureRoom.type = 'treasure';
                }
            }
            
            // Cursed room (8% chance, floor 5+, max 1)
            if (Math.random() < 0.08 && this.floor >= 5) {
                const cursedRoom = middleRooms.find(r => r.type === 'normal');
                if (cursedRoom) {
                    cursedRoom.type = 'cursed';
                }
            }
        }
    }
    
    roomsOverlap(room1, room2) {
        return !(room1.x + room1.width + 1 < room2.x ||
                 room2.x + room2.width + 1 < room1.x ||
                 room1.y + room1.height + 1 < room2.y ||
                 room2.y + room2.height + 1 < room1.y);
    }
    
    carveRoom(room) {
        for (let y = room.y; y < room.y + room.height; y++) {
            for (let x = room.x; x < room.x + room.width; x++) {
                this.map[y][x] = 0;
            }
        }
    }
    
    getRoomCenter(room) {
        return {
            x: Math.floor(room.x + room.width / 2),
            y: Math.floor(room.y + room.height / 2)
        };
    }
    
    createCorridor(start, end) {
        let x = start.x;
        let y = start.y;
        
        // Carve horizontal corridor
        while (x !== end.x) {
            this.map[y][x] = 0;
            x += (end.x > x) ? 1 : -1;
        }
        
        // Carve vertical corridor
        while (y !== end.y) {
            this.map[y][x] = 0;
            y += (end.y > y) ? 1 : -1;
        }
    }
    
    placeInRoom() {
        if (this.rooms.length === 0) {
            console.error('No rooms generated!');
            return;
        }
        
        // Place player in first room
        const startRoom = this.rooms[0];
        const center = this.getRoomCenter(startRoom);
        this.player.x = center.x;
        this.player.y = center.y;
        
        // Place stairs in last room
        const endRoom = this.rooms[this.rooms.length - 1];
        const stairsPos = this.getRoomCenter(endRoom);
        this.stairsX = stairsPos.x;
        this.stairsY = stairsPos.y;
        
        // Check if this is a boss floor
        const isBossFloor = this.floor % 5 === 0;
        
        // Spawn enemies in rooms (but not player or stairs room)
        this.enemies = [];
        let numEnemies = isBossFloor ? 0 : (5 + this.floor * 2);
        if (this.isSecretFloor) {
            numEnemies = Math.floor(numEnemies * 0.5); // Fewer enemies on secret floors
        }
        
        for (let i = 0; i < numEnemies; i++) {
            // Pick a random room (not first, last, or special rooms)
            const availableRooms = this.rooms.slice(1, -1).filter(r => r.type === 'normal');
            if (availableRooms.length === 0) {
                // If no normal rooms, use any middle room
                availableRooms.push(...this.rooms.slice(1, -1));
            }
            if (availableRooms.length === 0) {
                // If only 2 rooms, use any room
                availableRooms.push(...this.rooms);
            }
            
            const room = availableRooms[Math.floor(Math.random() * availableRooms.length)];
            
            // Random position within room
            const ex = room.x + Math.floor(Math.random() * room.width);
            const ey = room.y + Math.floor(Math.random() * room.height);
            
            // Make sure not on player or stairs
            if ((ex === this.player.x && ey === this.player.y) ||
                (ex === this.stairsX && ey === this.stairsY)) {
                continue;
            }
            
            // Select enemy type based on floor
            let enemyTypeKey;
            const rand = Math.random();
            if (this.floor < 2) {
                // Floor 1: only goblins and orcs
                enemyTypeKey = rand < 0.7 ? 'goblin' : 'orc';
            } else if (this.floor < 3) {
                // Floor 2: introduce skeletons
                if (rand < 0.5) enemyTypeKey = 'goblin';
                else if (rand < 0.8) enemyTypeKey = 'orc';
                else enemyTypeKey = 'skeleton';
            } else if (this.floor < 4) {
                // Floor 3: introduce bats
                if (rand < 0.3) enemyTypeKey = 'goblin';
                else if (rand < 0.5) enemyTypeKey = 'orc';
                else if (rand < 0.7) enemyTypeKey = 'skeleton';
                else enemyTypeKey = 'bat';
            } else if (this.floor < 5) {
                // Floor 4: introduce spiders
                if (rand < 0.2) enemyTypeKey = 'goblin';
                else if (rand < 0.4) enemyTypeKey = 'orc';
                else if (rand < 0.6) enemyTypeKey = 'skeleton';
                else if (rand < 0.8) enemyTypeKey = 'bat';
                else enemyTypeKey = 'spider';
            } else if (this.floor < 7) {
                // Floor 5-6: introduce ghosts, mix all types
                if (rand < 0.15) enemyTypeKey = 'goblin';
                else if (rand < 0.3) enemyTypeKey = 'orc';
                else if (rand < 0.45) enemyTypeKey = 'skeleton';
                else if (rand < 0.6) enemyTypeKey = 'bat';
                else if (rand < 0.75) enemyTypeKey = 'spider';
                else if (rand < 0.9) enemyTypeKey = 'troll';
                else enemyTypeKey = 'ghost';
            } else if (this.floor < 10) {
                // Floor 7-9: more dangerous mix
                if (rand < 0.1) enemyTypeKey = 'skeleton';
                else if (rand < 0.2) enemyTypeKey = 'bat';
                else if (rand < 0.3) enemyTypeKey = 'spider';
                else if (rand < 0.45) enemyTypeKey = 'orc';
                else if (rand < 0.65) enemyTypeKey = 'troll';
                else if (rand < 0.85) enemyTypeKey = 'ghost';
                else enemyTypeKey = 'demon';
            } else {
                // Floor 10+: very deep, dangerous enemies
                if (rand < 0.1) enemyTypeKey = 'spider';
                else if (rand < 0.2) enemyTypeKey = 'ghost';
                else if (rand < 0.4) enemyTypeKey = 'troll';
                else enemyTypeKey = 'demon';
            }
            
            const enemyType = this.enemyTypes[enemyTypeKey];
            const baseHp = 10 + this.floor * 3;
            const baseAtk = 2 + this.floor;
            const baseDef = Math.floor(this.floor / 2);
            const baseGold = 5 + this.floor * 2;
            
            // 10% chance for elite enemy (floor 3+)
            const isElite = this.floor >= 3 && Math.random() < 0.10;
            const eliteMult = isElite ? 1.5 : 1.0;
            const eliteName = isElite ? `Elite ${enemyType.name}` : enemyType.name;
            const eliteColor = isElite ? '#FFD700' : null; // Gold color for elites
            
            this.enemies.push({
                x: ex,
                y: ey,
                type: enemyTypeKey,
                icon: enemyType.icon,
                name: eliteName,
                hp: Math.floor(baseHp * enemyType.hpMult * eliteMult),
                maxHp: Math.floor(baseHp * enemyType.hpMult * eliteMult),
                attack: Math.floor(baseAtk * enemyType.atkMult * eliteMult),
                defense: Math.floor(baseDef * enemyType.defMult * eliteMult),
                gold: Math.floor(baseGold * enemyType.goldMult * eliteMult * 2),
                isElite: isElite,
                color: eliteColor,
                // Special abilities
                ranged: enemyType.ranged || false,
                phasing: enemyType.phasing || false,
                fast: enemyType.fast || false,
                webbing: enemyType.webbing || false,
                moveCount: 0 // For fast enemies (2 moves per turn)
            });
        }
        
        // Spawn boss on boss floors
        if (isBossFloor) {
            // Select boss type based on floor
            let bossTypeKey;
            if (this.floor === 5) bossTypeKey = 'goblinKing';
            else if (this.floor === 10) bossTypeKey = 'orcWarlord';
            else if (this.floor === 15) bossTypeKey = 'ancientTroll';
            else bossTypeKey = 'demonLord'; // 20+
            
            const bossType = this.bossTypes[bossTypeKey];
            
            // Spawn boss in the center of a middle room
            const midRoom = this.rooms[Math.floor(this.rooms.length / 2)];
            const bx = midRoom.x + Math.floor(midRoom.width / 2);
            const by = midRoom.y + Math.floor(midRoom.height / 2);
            
            const baseHp = 10 + this.floor * 3;
            const baseAtk = 2 + this.floor;
            const baseDef = Math.floor(this.floor / 2);
            const baseGold = 5 + this.floor * 2;
            
            this.enemies.push({
                x: bx,
                y: by,
                type: bossTypeKey,
                icon: bossType.icon,
                name: bossType.name,
                hp: Math.floor(baseHp * bossType.hpMult),
                maxHp: Math.floor(baseHp * bossType.hpMult),
                attack: Math.floor(baseAtk * bossType.atkMult),
                defense: Math.floor(baseDef * bossType.defMult),
                gold: Math.floor(baseGold * bossType.goldMult),
                isBoss: true,
                color: bossType.color
            });
            
            this.addMessage(`⚠️ BOSS FLOOR! ${bossType.name} awaits!`, 'damage');
        }
        
        // Spawn special room objects (shrines, chests, altars)
        this.specialObjects = [];
        for (const room of this.rooms) {
            const center = this.getRoomCenter(room);
            
            if (room.type === 'shrine') {
                this.specialObjects.push({
                    x: center.x,
                    y: center.y,
                    type: 'shrine',
                    icon: '⛩️',
                    used: false
                });
            } else if (room.type === 'treasure') {
                this.specialObjects.push({
                    x: center.x,
                    y: center.y,
                    type: 'chest',
                    icon: '📦',
                    opened: false
                });
            } else if (room.type === 'cursed') {
                this.specialObjects.push({
                    x: center.x,
                    y: center.y,
                    type: 'altar',
                    icon: '🗿',
                    used: false
                });
            }
        }
        
        // Spawn items in rooms
        this.items = [];
        let numItems = 3 + Math.floor(this.floor / 2);
        if (this.isSecretFloor) {
            numItems *= 2; // Double items on secret floors!
        }
        
        for (let i = 0; i < numItems; i++) {
            // Pick a random room
            const room = this.rooms[Math.floor(Math.random() * this.rooms.length)];
            
            // Random position within room
            let ix, iy;
            let attempts = 0;
            do {
                ix = room.x + Math.floor(Math.random() * room.width);
                iy = room.y + Math.floor(Math.random() * room.height);
                attempts++;
            } while (attempts < 20 && (
                (ix === this.player.x && iy === this.player.y) ||
                (ix === this.stairsX && iy === this.stairsY) ||
                this.enemies.some(e => e.x === ix && e.y === iy) ||
                this.items.some(item => item.x === ix && item.y === iy)
            ));
            
            // Determine item type based on floor
            let type;
            const rand = Math.random();
            
            // Rare items on deeper floors
            if (this.floor >= 10 && rand < 0.08) {
                type = 'elixir'; // Very rare max HP boost
            } else if (this.floor >= 8 && rand < 0.15) {
                type = 'gem'; // Lucky gem for bonus gold
            } else if (this.floor >= 7 && rand < 0.22) {
                type = 'ring'; // Power ring (+3 ATK)
            } else if (this.floor >= 6 && rand < 0.30) {
                type = 'amulet'; // Guardian amulet (+2 DEF)
            } else if (this.floor >= 5 && rand < 0.45) {
                type = 'megaPotion'; // Mega potion
            } else if (rand < 0.65) {
                type = 'potion'; // Common healing
            } else if (rand < 0.82) {
                type = 'sword'; // Common attack
            } else {
                type = 'shield'; // Common defense
            }
            
            this.items.push({
                x: ix,
                y: iy,
                type: type
            });
        }
        
        // Spawn traps in corridors and rooms (floor 2+)
        this.traps = [];
        if (this.floor >= 2 && !isBossFloor) {
            const numTraps = Math.floor(2 + this.floor * 0.5);
            
            for (let i = 0; i < numTraps; i++) {
                let tx, ty;
                let attempts = 0;
                
                do {
                    tx = Math.floor(Math.random() * this.MAP_WIDTH);
                    ty = Math.floor(Math.random() * this.MAP_HEIGHT);
                    attempts++;
                } while (attempts < 50 && (
                    this.map[ty][tx] === 1 || // Wall
                    (tx === this.player.x && ty === this.player.y) || // Player
                    (tx === this.stairsX && ty === this.stairsY) || // Stairs
                    this.enemies.some(e => e.x === tx && e.y === ty) || // Enemy
                    this.items.some(item => item.x === tx && item.y === ty) || // Item
                    this.specialObjects.some(obj => obj.x === tx && obj.y === ty) || // Special object
                    this.traps.some(trap => trap.x === tx && trap.y === ty) // Another trap
                ));
                
                if (attempts >= 50) continue;
                
                // Select trap type based on floor
                let trapType;
                const rand = Math.random();
                
                if (this.floor < 5) {
                    // Early floors: mostly spikes
                    trapType = rand < 0.7 ? 'spikes' : 'fire';
                } else if (this.floor < 10) {
                    // Mid floors: mix of all
                    if (rand < 0.4) trapType = 'spikes';
                    else if (rand < 0.6) trapType = 'fire';
                    else if (rand < 0.8) trapType = 'poison';
                    else trapType = 'ice';
                } else {
                    // Deep floors: more dangerous traps
                    if (rand < 0.3) trapType = 'spikes';
                    else if (rand < 0.5) trapType = 'fire';
                    else if (rand < 0.7) trapType = 'poison';
                    else trapType = 'ice';
                }
                
                const trapData = this.trapTypes[trapType];
                
                this.traps.push({
                    x: tx,
                    y: ty,
                    type: trapType,
                    icon: trapData.icon,
                    triggered: false,
                    visible: trapData.visible
                });
            }
        }
        
        this.updateUI();
        console.log(`Floor ${this.floor} generated: ${numEnemies} enemies, ${this.items.length} items, ${this.traps.length} traps`);
    }
    
    movePlayer(dx, dy) {
        const newX = this.player.x + dx;
        const newY = this.player.y + dy;
        
        // Check bounds
        if (newX < 0 || newX >= this.MAP_WIDTH || newY < 0 || newY >= this.MAP_HEIGHT) {
            return;
        }
        
        // Check wall collision
        if (this.map[newY][newX] === 1) {
            return;
        }
        
        // Check enemy collision (attack)
        const enemy = this.enemies.find(e => e.x === newX && e.y === newY);
        if (enemy) {
            this.combat(enemy);
            return;
        }
        
        // Check stairs
        if (newX === this.stairsX && newY === this.stairsY) {
            this.descend();
            return;
        }
        
        // Move player
        this.player.x = newX;
        this.player.y = newY;
        
        // Check if entered a special room
        for (const room of this.rooms) {
            if (newX >= room.x && newX < room.x + room.width &&
                newY >= room.y && newY < room.y + room.height) {
                
                if (!room.announced && room.type !== 'normal') {
                    room.announced = true;
                    
                    if (room.type === 'shrine') {
                        this.addMessage('⛩️ You entered a SHRINE. The ancients offer their blessings...', 'item');
                    } else if (room.type === 'treasure') {
                        this.addMessage('📦 You found a TREASURE ROOM! A chest awaits in the center.', 'item');
                    } else if (room.type === 'cursed') {
                        this.addMessage('🗿 You entered a CURSED ROOM. Dark power emanates from the altar...', 'damage');
                    }
                }
                break;
            }
        }
        
        // Check for item pickup
        const item = this.items.find(i => i.x === newX && i.y === newY);
        if (item) {
            this.pickupItem(item);
        }
        
        // Check for special object interaction
        const specialObj = this.specialObjects.find(obj => obj.x === newX && obj.y === newY);
        if (specialObj) {
            this.interactWithSpecialObject(specialObj);
        }
        
        // Check for trap triggering
        const trap = this.traps.find(t => t.x === newX && t.y === newY && !t.triggered);
        if (trap) {
            this.triggerTrap(trap);
        }
        
        // Enemies move
        this.moveEnemies();
        
        this.render();
    }
    
    pickupItem(item) {
        const itemData = this.itemTypes[item.type];
        
        switch (itemData.effect) {
            case 'heal':
                const healAmount = Math.min(this.player.maxHp - this.player.hp, itemData.value);
                this.player.hp = Math.min(this.player.maxHp, this.player.hp + itemData.value);
                this.addMessage(`Picked up ${itemData.name}! Restored ${healAmount} HP.`, 'heal');
                console.log(`Healed for ${itemData.value} HP`);
                if (healAmount > 0) {
                    this.addDamageNumber(this.player.x, this.player.y, `+${healAmount}`, '#2ecc71');
                }
                this.flashTile(this.player.x, this.player.y, '#00ff00');
                break;
            case 'attack':
                this.player.attack += itemData.value;
                this.addMessage(`Found a ${itemData.name}! Attack +${itemData.value}`, 'item');
                console.log(`Attack increased by ${itemData.value}!`);
                this.addDamageNumber(this.player.x, this.player.y, `ATK+${itemData.value}`, '#f39c12');
                this.flashTile(this.player.x, this.player.y, '#ff8800');
                break;
            case 'defense':
                this.player.defense += itemData.value;
                this.addMessage(`Found a ${itemData.name}! Defense +${itemData.value}`, 'item');
                console.log(`Defense increased by ${itemData.value}!`);
                this.addDamageNumber(this.player.x, this.player.y, `DEF+${itemData.value}`, '#3498db');
                this.flashTile(this.player.x, this.player.y, '#0088ff');
                break;
            case 'maxhp':
                this.player.maxHp += itemData.value;
                this.player.hp += itemData.value;
                this.addMessage(`Found a ${itemData.name}! Max HP +${itemData.value}!`, 'heal');
                console.log(`Max HP increased by ${itemData.value}!`);
                this.addDamageNumber(this.player.x, this.player.y, `MAX+${itemData.value}`, '#9b59b6');
                this.flashTile(this.player.x, this.player.y, '#9b59b6');
                break;
            case 'gold':
                const bonusGold = 20 + this.floor * 5;
                this.gold += bonusGold;
                this.addMessage(`Found a ${itemData.name}! +${bonusGold} gold!`, 'item');
                console.log(`Bonus gold: ${bonusGold}!`);
                this.addDamageNumber(this.player.x, this.player.y, `+${bonusGold}G`, '#f1c40f');
                this.flashTile(this.player.x, this.player.y, '#f1c40f');
                break;
        }
        
        // Remove item from map
        this.items = this.items.filter(i => i !== item);
        this.itemsCollected++;
        this.updateUI();
    }
    
    interactWithSpecialObject(obj) {
        if (obj.type === 'shrine' && !obj.used) {
            // Shrine offers blessings for gold
            this.showShrineOptions(obj);
        } else if (obj.type === 'chest' && !obj.opened) {
            // Treasure chest contains rare items
            this.openTreasureChest(obj);
        } else if (obj.type === 'altar' && !obj.used) {
            // Cursed altar offers risky power
            this.useCursedAltar(obj);
        }
    }
    
    showShrineOptions(shrine) {
        const blessingCost = 50 + this.floor * 10;
        
        if (this.gold < blessingCost) {
            this.addMessage(`⛩️ The shrine requires ${blessingCost} gold. You don't have enough.`, 'info');
            return;
        }
        
        const blessings = [
            { name: 'Blessing of Strength', effect: '+4 ATK', apply: () => { this.player.attack += 4; } },
            { name: 'Blessing of Protection', effect: '+3 DEF', apply: () => { this.player.defense += 3; } },
            { name: 'Blessing of Vitality', effect: '+30 Max HP', apply: () => { this.player.maxHp += 30; this.player.hp += 30; } }
        ];
        
        const randomBlessing = blessings[Math.floor(Math.random() * blessings.length)];
        
        const accept = confirm(`⛩️ Shrine of the Ancients\n\n"${randomBlessing.name}"\n${randomBlessing.effect}\n\nCost: ${blessingCost} gold\n\nAccept blessing?`);
        
        if (accept) {
            this.gold -= blessingCost;
            randomBlessing.apply();
            shrine.used = true;
            this.addMessage(`⛩️ Received ${randomBlessing.name}! ${randomBlessing.effect}`, 'heal');
            this.addDamageNumber(this.player.x, this.player.y, randomBlessing.effect, '#f39c12');
            this.flashTile(this.player.x, this.player.y, '#f39c12');
            this.updateUI();
        }
    }
    
    openTreasureChest(chest) {
        chest.opened = true;
        
        // Guarantee 2-3 rare items
        const numItems = 2 + Math.floor(Math.random() * 2);
        const rareItems = ['ring', 'amulet', 'elixir', 'megaPotion'];
        
        this.addMessage(`📦 You opened a treasure chest!`, 'item');
        
        for (let i = 0; i < numItems; i++) {
            const itemType = rareItems[Math.floor(Math.random() * rareItems.length)];
            const itemData = this.itemTypes[itemType];
            
            // Apply item effect directly
            switch (itemData.effect) {
                case 'heal':
                    const healAmount = Math.min(this.player.maxHp - this.player.hp, itemData.value);
                    this.player.hp = Math.min(this.player.maxHp, this.player.hp + itemData.value);
                    this.addMessage(`  Found ${itemData.name}! Restored ${healAmount} HP.`, 'heal');
                    break;
                case 'attack':
                    this.player.attack += itemData.value;
                    this.addMessage(`  Found ${itemData.name}! Attack +${itemData.value}`, 'item');
                    break;
                case 'defense':
                    this.player.defense += itemData.value;
                    this.addMessage(`  Found ${itemData.name}! Defense +${itemData.value}`, 'item');
                    break;
                case 'maxhp':
                    this.player.maxHp += itemData.value;
                    this.player.hp += itemData.value;
                    this.addMessage(`  Found ${itemData.name}! Max HP +${itemData.value}!`, 'heal');
                    break;
            }
        }
        
        // Bonus gold
        const bonusGold = 30 + this.floor * 10;
        this.gold += bonusGold;
        this.addMessage(`  +${bonusGold} gold!`, 'item');
        
        this.addDamageNumber(this.player.x, this.player.y, 'JACKPOT!', '#e67e22');
        this.flashTile(this.player.x, this.player.y, '#e67e22');
        this.updateUI();
    }
    
    useCursedAltar(altar) {
        const choice = confirm(`🗿 Cursed Altar\n\n"Power comes at a price..."\n\nRisk using the altar?\n\nYou may gain great power... or lose everything.`);
        
        if (!choice) {
            this.addMessage(`🗿 You wisely avoid the cursed altar.`, 'info');
            return;
        }
        
        altar.used = true;
        const roll = Math.random();
        
        if (roll < 0.35) {
            // Curse! Lose stats
            const curse = Math.floor(Math.random() * 3);
            if (curse === 0) {
                this.player.attack = Math.max(1, this.player.attack - 2);
                this.addMessage(`💀 CURSED! Lost 2 Attack!`, 'damage');
                this.addDamageNumber(this.player.x, this.player.y, 'ATK-2', '#8B0000');
            } else if (curse === 1) {
                this.player.defense = Math.max(0, this.player.defense - 2);
                this.addMessage(`💀 CURSED! Lost 2 Defense!`, 'damage');
                this.addDamageNumber(this.player.x, this.player.y, 'DEF-2', '#8B0000');
            } else {
                const hpLoss = Math.floor(this.player.maxHp * 0.3);
                this.player.hp = Math.max(1, this.player.hp - hpLoss);
                this.addMessage(`💀 CURSED! Lost ${hpLoss} HP!`, 'damage');
                this.addDamageNumber(this.player.x, this.player.y, `-${hpLoss}HP`, '#8B0000');
            }
            this.flashTile(this.player.x, this.player.y, '#8B0000');
            this.shakeScreen(10);
        } else {
            // Blessing! Gain huge stats
            this.player.attack += 5;
            this.player.defense += 3;
            this.player.maxHp += 40;
            this.player.hp += 40;
            this.addMessage(`✨ BLESSED! Gained massive power! +5 ATK, +3 DEF, +40 Max HP!`, 'heal');
            this.addDamageNumber(this.player.x, this.player.y, 'POWER!', '#9b59b6');
            this.flashTile(this.player.x, this.player.y, '#9b59b6');
        }
        
        this.updateUI();
    }
    
    triggerTrap(trap) {
        trap.triggered = true;
        const trapData = this.trapTypes[trap.type];
        
        // Calculate damage based on trap type and floor
        const baseDamage = trapData.damage + Math.floor(this.floor * 0.5);
        const actualDamage = Math.max(1, baseDamage - Math.floor(this.player.defense / 2));
        
        this.player.hp -= actualDamage;
        
        // Trap-specific effects
        if (trapData.name === 'Spike Trap') {
            this.addMessage(`⚔️ You triggered a hidden ${trapData.name}! Lost ${actualDamage} HP!`, 'damage');
            this.flashTile(this.player.x, this.player.y, '#95a5a6');
        } else if (trapData.name === 'Fire Trap') {
            this.addMessage(`🔥 ${trapData.name} scorches you! Lost ${actualDamage} HP!`, 'damage');
            this.flashTile(this.player.x, this.player.y, '#e74c3c');
        } else if (trapData.name === 'Poison Pool') {
            this.player.poisoned = 3; // 3 turns of poison
            this.addMessage(`🟢 You stepped in a ${trapData.name}! Lost ${actualDamage} HP and poisoned!`, 'damage');
            this.flashTile(this.player.x, this.player.y, '#27ae60');
        } else if (trapData.name === 'Ice Patch') {
            this.addMessage(`❄️ You slipped on an ${trapData.name}! Lost ${actualDamage} HP!`, 'damage');
            this.flashTile(this.player.x, this.player.y, '#3498db');
            // TODO: Add slow status effect
        } else if (trapData.name === 'Spider Web') {
            this.addMessage(`🕸️ You got caught in a ${trapData.name}! Lost ${actualDamage} HP!`, 'damage');
            this.flashTile(this.player.x, this.player.y, '#8B7355');
            // TODO: Add slow status effect
        }
        
        this.addDamageNumber(this.player.x, this.player.y, actualDamage, '#ff6b6b');
        this.shakeScreen(6);
        
        // Check for death
        if (this.player.hp <= 0) {
            this.causeOfDeath = `Killed by ${trapData.name}`;
            this.endGame();
        }
        
        this.updateUI();
    }
    
    combat(enemy) {
        // Player attacks enemy
        const damage = Math.max(1, this.player.attack - (enemy.defense || 0));
        enemy.hp -= damage;
        this.addMessage(`You hit the ${enemy.name} for ${damage} damage! (${enemy.hp}/${enemy.maxHp} HP)`, 'damage');
        console.log(`Player hits ${enemy.name} for ${damage} damage!`);
        
        // Check for boss rage mode activation
        if (enemy.isBoss && !enemy.enraged && enemy.hp <= enemy.maxHp * 0.3 && enemy.hp > 0) {
            enemy.enraged = true;
            enemy.attack = Math.floor(enemy.attack * 1.4); // 40% attack boost
            this.addMessage(`⚠️ ${enemy.name} ENRAGES! Attack greatly increased!`, 'damage');
            this.addDamageNumber(enemy.x, enemy.y, 'ENRAGED!', '#FF0000');
            this.flashTile(enemy.x, enemy.y, '#FF0000');
            this.shakeScreen(8);
        }
        
        // Visual feedback for enemy hit
        this.addDamageNumber(enemy.x, enemy.y, damage, '#e74c3c');
        this.flashTile(enemy.x, enemy.y, '#ff0000');
        
        if (enemy.hp <= 0) {
            this.enemiesKilled++;
            
            // Boss defeated - special rewards!
            if (enemy.isBoss) {
                this.bossesDefeated++;
                this.addMessage(`🎉 ${enemy.name} DEFEATED! +${enemy.gold} gold`, 'defeat');
                this.addMessage(`⭐ BOSS REWARD: +3 ATK, +2 DEF, Full Health!`, 'heal');
                
                // Boss rewards
                this.player.attack += 3;
                this.player.defense += 2;
                this.player.hp = this.player.maxHp;
                
                // Visual feedback
                this.addDamageNumber(this.player.x, this.player.y, 'VICTORY!', '#FFD700');
                this.flashTile(this.player.x, this.player.y, '#FFD700');
                
                console.log(`BOSS DEFEATED: ${enemy.name}`);
            } else {
                this.addMessage(`${enemy.name} defeated! +${enemy.gold} gold`, 'defeat');
                console.log(`${enemy.name} defeated! +${enemy.gold} gold`);
            }
            
            this.gold += enemy.gold;
            this.enemies = this.enemies.filter(e => e !== enemy);
            this.updateUI();
            this.render();
            return;
        }
        
        // Enemy counterattacks
        const enemyDamage = Math.max(1, enemy.attack - this.player.defense);
        this.player.hp -= enemyDamage;
        this.addMessage(`${enemy.name} hits you for ${enemyDamage} damage!`, 'damage');
        console.log(`Enemy hits player for ${enemyDamage} damage!`);
        
        // Visual feedback for player hit
        this.addDamageNumber(this.player.x, this.player.y, enemyDamage, '#ff6b6b');
        this.flashTile(this.player.x, this.player.y, '#ff0000');
        this.shakeScreen(5);
        
        if (this.player.hp <= 0) {
            this.causeOfDeath = `Slain by ${enemy.name}`;
            this.endGame();
        }
        
        this.updateUI();
        this.render();
    }
    
    addDamageNumber(x, y, damage, color) {
        this.damageNumbers.push({
            x: x * this.TILE_SIZE + this.TILE_SIZE / 2,
            y: y * this.TILE_SIZE + this.TILE_SIZE / 2,
            damage: damage,
            color: color,
            life: 30, // frames
            offsetY: 0
        });
    }
    
    flashTile(x, y, color) {
        this.flashTiles.push({
            x, y, color,
            life: 10
        });
    }
    
    shakeScreen(amount) {
        this.shakeAmount = amount;
    }
    
    moveEnemies() {
        for (const enemy of this.enemies) {
            // Calculate distance to player
            const dist = Math.abs(enemy.x - this.player.x) + Math.abs(enemy.y - this.player.y);
            
            // Ranged enemies attack from distance
            if (enemy.ranged && dist >= 2 && dist <= 5) {
                const rangedDamage = Math.floor(enemy.attack * 0.7); // Reduced damage at range
                const actualDamage = Math.max(1, rangedDamage - this.player.defense);
                this.player.hp -= actualDamage;
                
                this.addMessage(`💀 ${enemy.name} shoots you from afar! Lost ${actualDamage} HP!`, 'damage');
                this.addDamageNumber(this.player.x, this.player.y, actualDamage, '#ff6b6b');
                this.flashTile(this.player.x, this.player.y, '#ff0000');
                this.shakeScreen(3);
                
                if (this.player.hp <= 0) {
                    this.causeOfDeath = `Killed by ${enemy.name}`;
                    this.endGame();
                }
                this.updateUI();
                continue; // Don't move, just attack
            }
            
            // Determine how many moves this enemy gets
            const numMoves = enemy.fast ? 2 : 1;
            
            for (let moveAttempt = 0; moveAttempt < numMoves; moveAttempt++) {
                const currentDist = Math.abs(enemy.x - this.player.x) + Math.abs(enemy.y - this.player.y);
                
                if (currentDist < 6) {
                    const dx = Math.sign(this.player.x - enemy.x);
                    const dy = Math.sign(this.player.y - enemy.y);
                    
                    // Try to move toward player
                    const moves = [[dx, 0], [0, dy], [-dx, 0], [0, -dy]];
                    let moved = false;
                    
                    for (const [mx, my] of moves) {
                        const newX = enemy.x + mx;
                        const newY = enemy.y + my;
                        
                        // Check if move is valid (phasing enemies ignore walls)
                        const canMove = newX >= 0 && newX < this.MAP_WIDTH && 
                                       newY >= 0 && newY < this.MAP_HEIGHT &&
                                       (enemy.phasing || this.map[newY][newX] === 0) &&
                                       !this.enemies.some(e => e.x === newX && e.y === newY && e !== enemy);
                        
                        if (canMove) {
                            // Check if moving into player (melee attack)
                            if (newX === this.player.x && newY === this.player.y) {
                                const enemyDamage = Math.max(1, enemy.attack - this.player.defense);
                                this.player.hp -= enemyDamage;
                                console.log(`${enemy.name} attacks for ${enemyDamage} damage!`);
                                
                                // Visual feedback
                                this.addDamageNumber(this.player.x, this.player.y, enemyDamage, '#ff6b6b');
                                this.flashTile(this.player.x, this.player.y, '#ff0000');
                                this.shakeScreen(4);
                                
                                if (this.player.hp <= 0) {
                                    this.causeOfDeath = `Killed by ${enemy.name}`;
                                    this.endGame();
                                }
                                this.updateUI();
                                moved = true;
                                break;
                            }
                            
                            // Spider leaves web trap after moving
                            if (enemy.webbing && Math.random() < 0.3) {
                                this.traps.push({
                                    x: enemy.x,
                                    y: enemy.y,
                                    type: 'web',
                                    icon: '🕸️',
                                    triggered: false,
                                    visible: true
                                });
                            }
                            
                            enemy.x = newX;
                            enemy.y = newY;
                            moved = true;
                            break;
                        }
                    }
                    
                    if (moved) break; // Exit move attempts if we moved or attacked
                }
            }
        }
        
        // Process status effects
        if (this.player.poisoned > 0) {
            const poisonDamage = 3 + this.floor;
            this.player.hp -= poisonDamage;
            this.player.poisoned--;
            
            this.addMessage(`🟢 Poison deals ${poisonDamage} damage! (${this.player.poisoned} turns left)`, 'damage');
            this.addDamageNumber(this.player.x, this.player.y, poisonDamage, '#27ae60');
            this.flashTile(this.player.x, this.player.y, '#27ae60');
            
            if (this.player.hp <= 0) {
                this.causeOfDeath = 'Died from poison';
                this.endGame();
            }
            
            this.updateUI();
        }
        
        // Decrement blessed status
        if (this.player.blessed > 0) {
            this.player.blessed--;
            if (this.player.blessed === 0) {
                this.addMessage('✨ Your blessing fades...', 'info');
            }
        }
    }
    
    descend() {
        this.floor++;
        this.addMessage(`Descending to floor ${this.floor}...`, 'floor');
        
        // Add flavor text for milestone floors
        if (this.floor === 3) {
            this.addMessage('The air grows colder. Stronger enemies lurk ahead.', 'info');
        } else if (this.floor === 5) {
            this.addMessage('You hear rumbling ahead... something powerful awaits.', 'info');
        } else if (this.floor === 7) {
            this.addMessage('Ancient runes glow on the walls. Rare treasures may be near.', 'item');
        } else if (this.floor === 10) {
            this.addMessage('⚠️ The Orc Warlord\'s domain. Steel yourself for battle.', 'damage');
        } else if (this.floor === 13) {
            this.addMessage('Bones litter the floor. Many have died here.', 'info');
        } else if (this.floor === 15) {
            this.addMessage('⚠️ An ancient evil stirs in the depths below...', 'damage');
        } else if (this.floor === 18) {
            this.addMessage('The walls pulse with dark energy. Turn back while you can.', 'damage');
        } else if (this.floor === 20) {
            this.addMessage('⚠️ You have reached the demon realm. There is no escape.', 'damage');
        } else if (this.floor === 25) {
            this.addMessage('🌟 Incredible! Few have ventured this deep. You are a legend!', 'heal');
        } else if (this.floor % 5 === 0 && this.floor > 5) {
            this.addMessage(`Floor ${this.floor} conquered! Your strength is remarkable.`, 'heal');
        }
        
        // Random atmospheric flavor text (10% chance)
        if (Math.random() < 0.1) {
            const loreTexts = [
                'You hear dripping water echoing in the distance.',
                'A cold breeze whispers through the corridors.',
                'Strange markings cover the walls.',
                'The scent of decay fills the air.',
                'You feel like you\'re being watched.',
                'Distant screams echo from below.',
                'A rat scurries past your feet.',
                'The torches flicker ominously.',
                'Blood stains darken the floor.',
                'You sense great evil ahead.'
            ];
            const randomText = loreTexts[Math.floor(Math.random() * loreTexts.length)];
            this.addMessage(randomText, 'info');
        }
        
        // Check for secret floor (2% chance, floor 5+, not on boss floors)
        if (this.floor >= 5 && this.floor % 5 !== 0 && Math.random() < 0.02) {
            this.isSecretFloor = true;
            this.addMessage('✨ You discovered a SECRET FLOOR! Extra treasure awaits!', 'heal');
        } else {
            this.isSecretFloor = false;
        }
        
        console.log(`Descending to floor ${this.floor}...`);
        this.generateFloor();
        this.placeInRoom();
        this.updateUI();
        this.render();
    }
    
    endGame() {
        this.gameOver = true;
        console.log('=== GAME OVER ===');
        
        // Increment total runs
        this.totalRuns++;
        localStorage.setItem('dungeonCrawlerTotalRuns', this.totalRuns.toString());
        
        const screen = document.getElementById('game-over-screen');
        const stats = document.getElementById('game-over-stats');
        
        // Calculate score
        const floorScore = (this.floor - 1) * 100;
        const goldScore = this.gold * 2;
        const killScore = this.enemiesKilled * 10;
        const itemScore = this.itemsCollected * 5;
        const bossScore = this.bossesDefeated * 500; // Big bonus for bosses!
        const totalScore = floorScore + goldScore + killScore + itemScore + bossScore;
        
        // Update high score
        let newRecord = '';
        if (totalScore > this.highScore) {
            this.highScore = totalScore;
            localStorage.setItem('dungeonCrawlerHighScore', totalScore.toString());
            newRecord = '<div style="color: #f39c12; font-size: 20px; margin-top: 10px;">🎉 NEW HIGH SCORE! 🎉</div>';
        }
        
        stats.innerHTML = `
            <div style="margin-bottom: 15px; font-size: 24px; color: #f39c12;">
                <strong>Score: ${totalScore}</strong>
            </div>
            ${newRecord}
            <div style="margin-top: 10px; font-size: 14px; color: #95a5a6;">
                High Score: ${this.highScore} | Total Runs: ${this.totalRuns}
            </div>
            ${this.causeOfDeath ? `<div style="margin-top: 10px; color: #e74c3c; font-style: italic;">${this.causeOfDeath}</div>` : ''}
            <div style="margin-top: 15px;">
                You reached <strong>Floor ${this.floor}</strong><br>
                Defeated <strong>${this.enemiesKilled}</strong> enemies<br>
                ${this.bossesDefeated > 0 ? `<strong style="color: #FFD700;">⭐ Bosses defeated: ${this.bossesDefeated}</strong><br>` : ''}
                Collected <strong>${this.gold}</strong> gold<br>
                Found <strong>${this.itemsCollected}</strong> items<br>
                Final stats: <strong>${this.player.attack} ATK / ${this.player.defense} DEF / ${this.player.maxHp} HP</strong>
            </div>
        `;
        
        screen.style.display = 'flex';
    }
    
    resetGame() {
        document.getElementById('game-over-screen').style.display = 'none';
        
        this.floor = 1;
        this.gold = 0;
        this.gameOver = false;
        this.enemiesKilled = 0;
        this.itemsCollected = 0;
        this.bossesDefeated = 0;
        this.causeOfDeath = null;
        
        this.player.hp = this.player.maxHp;
        this.player.maxHp = 100;
        this.player.attack = 5;
        this.player.defense = 2;
        
        // Clear message log
        this.messages = [];
        const logContent = document.getElementById('log-content');
        logContent.innerHTML = '';
        
        this.generateFloor();
        this.placeInRoom();
        this.updateUI();
        this.render();
        
        this.addMessage('Welcome to the dungeon! Find the stairs to descend.', 'info');
    }
    
    updateUI() {
        // Add difficulty indicator
        let difficulty = '';
        if (this.floor < 3) difficulty = '🟢 Easy';
        else if (this.floor < 6) difficulty = '🟡 Medium';
        else if (this.floor < 10) difficulty = '🟠 Hard';
        else difficulty = '🔴 Extreme';
        
        document.getElementById('floor-display').textContent = `Floor: ${this.floor} (${difficulty})`;
        document.getElementById('health-display').textContent = `❤️ HP: ${this.player.hp}/${this.player.maxHp}`;
        document.getElementById('gold-display').textContent = `💰 Gold: ${this.gold}`;
        document.getElementById('stat-attack').textContent = this.player.attack;
        document.getElementById('stat-defense').textContent = this.player.defense;
        document.getElementById('stat-enemies').textContent = this.enemies.length;
    }
    
    render() {
        // Apply screen shake
        this.ctx.save();
        if (this.shakeAmount > 0) {
            const shakeX = (Math.random() - 0.5) * this.shakeAmount;
            const shakeY = (Math.random() - 0.5) * this.shakeAmount;
            this.ctx.translate(shakeX, shakeY);
            this.shakeAmount *= 0.8; // Decay
            if (this.shakeAmount < 0.1) this.shakeAmount = 0;
        }
        
        // Clear canvas
        this.ctx.fillStyle = '#0a0a0a';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw map
        for (let y = 0; y < this.MAP_HEIGHT; y++) {
            for (let x = 0; x < this.MAP_WIDTH; x++) {
                if (this.map[y][x] === 1) {
                    this.ctx.fillStyle = '#4a4a6a';
                    this.ctx.fillRect(x * this.TILE_SIZE, y * this.TILE_SIZE, this.TILE_SIZE, this.TILE_SIZE);
                    this.ctx.strokeStyle = '#2a2a4a';
                    this.ctx.strokeRect(x * this.TILE_SIZE, y * this.TILE_SIZE, this.TILE_SIZE, this.TILE_SIZE);
                }
            }
        }
        
        // Draw stairs
        this.ctx.fillStyle = '#f39c12';
        this.ctx.font = 'bold 24px monospace';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText('▼', 
            this.stairsX * this.TILE_SIZE + this.TILE_SIZE / 2,
            this.stairsY * this.TILE_SIZE + this.TILE_SIZE / 2
        );
        
        // Draw special objects (shrines, chests, altars)
        for (const obj of this.specialObjects) {
            // Set color based on type and state
            if (obj.type === 'shrine') {
                this.ctx.fillStyle = obj.used ? '#7f8c8d' : '#f39c12';
            } else if (obj.type === 'chest') {
                this.ctx.fillStyle = obj.opened ? '#7f8c8d' : '#e67e22';
            } else if (obj.type === 'altar') {
                this.ctx.fillStyle = obj.used ? '#7f8c8d' : '#9b59b6';
            }
            
            this.ctx.fillText(obj.icon,
                obj.x * this.TILE_SIZE + this.TILE_SIZE / 2,
                obj.y * this.TILE_SIZE + this.TILE_SIZE / 2
            );
        }
        
        // Draw traps (only visible ones or triggered ones)
        for (const trap of this.traps) {
            const trapData = this.trapTypes[trap.type];
            
            if (trap.visible || trap.triggered) {
                this.ctx.fillStyle = trap.triggered ? '#7f8c8d' : trapData.color;
                this.ctx.fillText(trap.icon,
                    trap.x * this.TILE_SIZE + this.TILE_SIZE / 2,
                    trap.y * this.TILE_SIZE + this.TILE_SIZE / 2
                );
            }
        }
        
        // Draw items
        for (const item of this.items) {
            const itemData = this.itemTypes[item.type];
            this.ctx.fillText(itemData.icon,
                item.x * this.TILE_SIZE + this.TILE_SIZE / 2,
                item.y * this.TILE_SIZE + this.TILE_SIZE / 2
            );
        }
        
        // Draw enemies with HP bars
        for (const enemy of this.enemies) {
            // Set color (boss/elite color or default)
            this.ctx.fillStyle = enemy.color || '#e74c3c';
            
            // Draw glow effects
            if (enemy.isBoss) {
                this.ctx.shadowColor = enemy.enraged ? '#FF0000' : enemy.color;
                this.ctx.shadowBlur = enemy.enraged ? 25 : 15;
            } else if (enemy.isElite) {
                this.ctx.shadowColor = enemy.color;
                this.ctx.shadowBlur = 10; // Subtle glow for elites
            }
            
            // Draw enemy icon
            this.ctx.fillText(enemy.icon || '👹',
                enemy.x * this.TILE_SIZE + this.TILE_SIZE / 2,
                enemy.y * this.TILE_SIZE + this.TILE_SIZE / 2
            );
            
            // Reset shadow
            this.ctx.shadowBlur = 0;
            
            // Draw HP bar if enemy has taken damage OR if it's a boss (always show boss HP)
            if (enemy.hp < enemy.maxHp || enemy.isBoss) {
                const barWidth = enemy.isBoss ? 30 : 24;
                const barHeight = enemy.isBoss ? 4 : 3;
                const barX = enemy.x * this.TILE_SIZE + (this.TILE_SIZE - barWidth) / 2;
                const barY = enemy.y * this.TILE_SIZE + 2;
                
                // Background (black)
                this.ctx.fillStyle = '#000';
                this.ctx.fillRect(barX, barY, barWidth, barHeight);
                
                // Health bar (red to green gradient based on HP)
                const hpPercent = enemy.hp / enemy.maxHp;
                const r = Math.floor(255 * (1 - hpPercent));
                const g = Math.floor(255 * hpPercent);
                this.ctx.fillStyle = `rgb(${r}, ${g}, 0)`;
                this.ctx.fillRect(barX, barY, barWidth * hpPercent, barHeight);
                
                // Border (use boss color for bosses)
                this.ctx.strokeStyle = enemy.isBoss ? enemy.color : '#fff';
                this.ctx.lineWidth = enemy.isBoss ? 2 : 1;
                this.ctx.strokeRect(barX, barY, barWidth, barHeight);
                
                // Draw boss name below HP bar
                if (enemy.isBoss) {
                    this.ctx.font = '10px "Courier New"';
                    this.ctx.fillStyle = enemy.color;
                    this.ctx.textAlign = 'center';
                    this.ctx.fillText(
                        enemy.name,
                        enemy.x * this.TILE_SIZE + this.TILE_SIZE / 2,
                        enemy.y * this.TILE_SIZE + this.TILE_SIZE - 2
                    );
                    // Reset font
                    this.ctx.font = '24px monospace';
                }
            }
        }
        
        // Draw player
        this.ctx.fillStyle = '#3498db';
        this.ctx.fillText('🧙',
            this.player.x * this.TILE_SIZE + this.TILE_SIZE / 2,
            this.player.y * this.TILE_SIZE + this.TILE_SIZE / 2
        );
        
        // Draw player HP bar
        const playerBarWidth = 28;
        const playerBarHeight = 4;
        const playerBarX = this.player.x * this.TILE_SIZE + (this.TILE_SIZE - playerBarWidth) / 2;
        const playerBarY = this.player.y * this.TILE_SIZE + 2;
        
        // Background
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(playerBarX, playerBarY, playerBarWidth, playerBarHeight);
        
        // Health bar
        const playerHpPercent = this.player.hp / this.player.maxHp;
        const pr = Math.floor(255 * (1 - playerHpPercent));
        const pg = Math.floor(255 * playerHpPercent);
        this.ctx.fillStyle = `rgb(${pr}, ${pg}, 0)`;
        this.ctx.fillRect(playerBarX, playerBarY, playerBarWidth * playerHpPercent, playerBarHeight);
        
        // Border
        this.ctx.strokeStyle = '#3498db';
        this.ctx.lineWidth = 1;
        this.ctx.strokeRect(playerBarX, playerBarY, playerBarWidth, playerBarHeight);
        
        // Draw flash effects
        for (let i = this.flashTiles.length - 1; i >= 0; i--) {
            const flash = this.flashTiles[i];
            this.ctx.globalAlpha = flash.life / 10;
            this.ctx.fillStyle = flash.color;
            this.ctx.fillRect(
                flash.x * this.TILE_SIZE,
                flash.y * this.TILE_SIZE,
                this.TILE_SIZE,
                this.TILE_SIZE
            );
            flash.life--;
            if (flash.life <= 0) {
                this.flashTiles.splice(i, 1);
            }
        }
        this.ctx.globalAlpha = 1.0;
        
        // Draw damage numbers
        this.ctx.font = 'bold 16px monospace';
        for (let i = this.damageNumbers.length - 1; i >= 0; i--) {
            const dmg = this.damageNumbers[i];
            this.ctx.globalAlpha = dmg.life / 30;
            this.ctx.fillStyle = dmg.color;
            this.ctx.fillText(
                dmg.damage,
                dmg.x,
                dmg.y - dmg.offsetY
            );
            dmg.offsetY += 1.5;
            dmg.life--;
            if (dmg.life <= 0) {
                this.damageNumbers.splice(i, 1);
            }
        }
        this.ctx.globalAlpha = 1.0;
        
        this.ctx.restore();
        
        // Continue animation loop if there are active effects
        if (this.damageNumbers.length > 0 || this.flashTiles.length > 0 || this.shakeAmount > 0) {
            requestAnimationFrame(() => this.render());
        }
    }
    
    showHelp() {
        const helpText = `
🗡️ DUNGEON CRAWLER - HELP 🗡️

OBJECTIVE:
Descend as deep as you can into the dungeon, defeating enemies and collecting treasure.

CONTROLS:
• Arrow Keys or WASD - Move your character
• Bump into enemies to attack them
• Walk onto stairs (▼) to descend

ENEMIES:
👺 Goblin - Weak but quick (Floor 1+)
👹 Orc - Balanced enemy (Floor 1+)
👿 Troll - Slow but tanky (Floor 5+)
😈 Demon - Fast and deadly (Floor 7+)
💀 Skeleton - Ranged attacker (Floor 2+)
👻 Ghost - Phases through walls (Floor 5+)
🦇 Bat - Moves twice per turn (Floor 3+)
🕷️ Spider - Leaves web traps (Floor 4+)

⭐ BOSS FLOORS (Every 5 floors):
👑 Goblin King (Floor 5)
⚔️ Orc Warlord (Floor 10)
🐉 Ancient Troll (Floor 15)
👾 Demon Lord (Floor 20+)
• Bosses have massive HP and stats
• Defeating a boss: +3 ATK, +2 DEF, Full Heal!
• Worth 500 bonus points

ITEMS:
🧪 Health Potion - Restores 30 HP
🍷 Mega Potion - Restores 50 HP (Floor 5+)
⚔️ Sword - +2 Attack
🛡️ Shield - +1 Defense
💍 Power Ring - +3 Attack (Rare, Floor 7+)
📿 Guardian Amulet - +2 Defense (Rare, Floor 6+)
⚗️ Max HP Elixir - +20 Max HP (Very Rare, Floor 10+)
💎 Lucky Gem - Bonus Gold (Rare, Floor 8+)

SPECIAL ROOMS:
⛩️ Shrine - Spend gold for powerful blessings
  • +4 ATK, +3 DEF, or +30 Max HP
  • Cost increases with floor depth
📦 Treasure Room - Guaranteed rare loot & gold
  • 2-3 rare items per chest
  • Bonus gold based on floor
🗿 Cursed Altar - High risk, high reward
  • 65% chance: +5 ATK, +3 DEF, +40 Max HP
  • 35% chance: Lose stats or HP
  • Use wisely!

TRAPS & HAZARDS (Floor 2+):
🗡️ Spike Trap - Hidden! High damage (invisible)
🔥 Fire Trap - Burns you, visible threat
🟢 Poison Pool - Damage over time, visible
❄️ Ice Patch - Slows movement, visible
🕸️ Spider Web - Laid by spiders, slows you, visible
• Defense reduces trap damage
• Triggered traps turn gray
• Watch your step!
• Spiders create webs as they move!

COMBAT:
• Damage = Your Attack - Enemy Defense
• You take damage back when you attack
• Enemy HP is shown in combat messages
• Different enemies have different strengths

STRATEGY:
• Explore all rooms before descending
• Balance offense and defense upgrades
• Don't hoard potions - use them!
• Use corridors to fight one enemy at a time
• Stronger enemies appear on deeper floors

SCORING:
• Floor reached: 100 points per floor
• Gold collected: 2 points per gold
• Enemies defeated: 10 points per kill
• Bosses defeated: 500 points per boss!
• Items found: 5 points per item

Good luck, adventurer!
        `;
        
        alert(helpText.trim());
    }
}

// Initialize game when page loads
window.addEventListener('DOMContentLoaded', () => {
    const game = new Game();
});
