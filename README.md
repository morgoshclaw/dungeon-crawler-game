# ⚔️ Dungeon Crawler

A classic roguelike dungeon crawler built with vanilla JavaScript. Descend into procedurally generated dungeons, fight monsters, collect loot, and see how deep you can go!

![Game Screenshot](screenshot.png)
*Navigate through procedurally generated dungeons filled with enemies and treasure*

## 🎮 How to Play

### Starting the Game
Simply open `index.html` in a web browser. No installation or build process required!

### Controls
- **Movement**: Arrow keys or WASD
- **Attack**: Bump into enemies to engage in combat
- **Descend**: Walk onto stairs (▼) to go deeper into the dungeon
- **Help**: Press H to show help screen
- **Restart**: Press R when game over (or click button)

### Objective
- Survive as long as possible by defeating enemies and descending to deeper floors
- Collect gold and items to power up your character
- Each floor gets progressively harder with more and stronger enemies

## 🗡️ Game Features

### Procedural Dungeon Generation
- Each floor features a unique layout with 6+ interconnected rooms
- Rooms are connected by corridors forming a navigable dungeon
- Number of rooms increases as you descend

### Turn-Based Combat
- Classic roguelike combat: bump into enemies to attack
- Enemies chase you when you get close
- Deal damage based on your attack stat minus enemy defense
- Take damage based on enemy attack minus your defense
- Strategic positioning and timing are key to survival

### Character Progression
- **Health (HP)**: Your life force. Reach 0 and it's game over
- **Attack**: Determines damage dealt to enemies
- **Defense**: Reduces incoming damage from enemy attacks
- Permanently increase your stats by finding items

### Items & Power-Ups
Eight types of items spawn throughout the dungeon:

**Common Items:**
- 🧪 **Health Potion** - Restores 30 HP instantly
- 🍷 **Mega Potion** - Restores 50 HP (unlocks on floor 5+)
- ⚔️ **Sword** - Permanently increases attack by +2
- 🛡️ **Shield** - Permanently increases defense by +1

**Rare Items (deeper floors):**
- 💍 **Power Ring** - Permanently increases attack by +3 (floor 7+)
- 📿 **Guardian Amulet** - Permanently increases defense by +2 (floor 6+)
- ⚗️ **Max HP Elixir** - Permanently increases max HP by +20 (floor 10+)
- 💎 **Lucky Gem** - Instant bonus gold based on floor depth (floor 8+)

Items are automatically picked up when you walk over them. Rare items have lower spawn rates but provide powerful bonuses!

### Enemy Variety
- **Eight enemy types** with unique stats and behaviors

**Basic Enemies:**
- 👺 Goblins - Low HP, weak attack (Floor 1+)
- 👹 Orcs - Balanced stats (Floor 1+)
- 👿 Trolls - High HP, strong defense (Floor 5+)
- 😈 Demons - High attack, lower defense (Floor 7+)

**Special Enemies (unique abilities):**
- 💀 Skeletons - **Ranged attackers** that shoot from distance (Floor 2+)
- 👻 Ghosts - **Phase through walls**, harder to escape (Floor 5+)
- 🦇 Bats - **Move twice per turn**, very fast (Floor 3+)
- 🕷️ Spiders - **Leave web traps** as they move (Floor 4+)

Enemy distribution changes based on floor depth, with new types introduced gradually

### Special Enemy Abilities

**💀 Skeleton - Ranged Attacker:**
- Shoots arrows from 2-5 tiles away
- Deals 70% damage at range (reduced from melee)
- Won't move if already in range - just attacks
- Vulnerable up close (low defense)

**👻 Ghost - Wall Phasing:**
- Can move through walls freely
- Very hard to escape or trap
- Low HP and defense makes them fragile
- Unpredictable movement patterns

**🦇 Bat - Double Movement:**
- Moves twice per turn (extremely fast!)
- Can close distance and attack in one turn
- Low HP - kill them quickly
- Dangerous in groups

**🕷️ Spider - Web Trapping:**
- 30% chance to leave web trap after each move
- Webs act like ice patches (damage + slow)
- Can create dangerous maze of webs
- Moderate stats overall

### Boss Encounters
- **Boss floors every 5 levels** - Floor 5, 10, 15, 20, etc.
- Four unique boss types with massive stats:
  - 👑 **Goblin King** (Floor 5) - First major challenge
  - ⚔️ **Orc Warlord** (Floor 10) - Heavy hitter
  - 🐉 **Ancient Troll** (Floor 15) - Tank with huge HP
  - 👾 **Demon Lord** (Floor 20+) - Ultimate threat
- Bosses have glowing effects and name labels
- **Boss Rage Mode:** Bosses become enraged at <30% HP with +40% ATK and red glow!
- **Boss Rewards:** Defeating a boss grants +3 ATK, +2 DEF, and full HP restore!
- Worth 500 bonus points - major milestone achievements
- Dynamic phase transitions make boss fights intense

### Special Rooms
Randomly appearing special rooms add variety to dungeon exploration:

- ⛩️ **Shrine Rooms** (15% chance, floor 2+)
  - Spend gold to receive powerful blessings from the ancients
  - Three blessing types: Strength (+4 ATK), Protection (+3 DEF), Vitality (+30 Max HP)
  - Cost scales with floor depth (50 + floor × 10 gold)
  - One random blessing offered per shrine
  - One-time use per shrine

- 📦 **Treasure Rooms** (10% chance, floor 3+)
  - Guaranteed treasure chest with 2-3 rare items
  - Contains power rings, amulets, elixirs, and mega potions
  - Bonus gold reward (30 + floor × 10)
  - No enemies spawn in treasure rooms
  - High-value discovery reward

- 🗿 **Cursed Rooms** (8% chance, floor 5+)
  - Dark altar offering immense power at great risk
  - 65% chance of blessing: +5 ATK, +3 DEF, +40 Max HP (huge!)
  - 35% chance of curse: Lose 2 ATK/DEF or 30% current HP
  - High-risk, high-reward gambling
  - For brave (or desperate) adventurers only

Special rooms are announced when you enter them and never spawn enemies.

### Traps & Hazards
Starting from floor 2, the dungeon becomes more dangerous with various traps:

- 🗡️ **Spike Traps** (Hidden until triggered)
  - Deal high damage when stepped on
  - Invisible traps - watch your step!
  - Most common trap type

- 🔥 **Fire Traps** (Visible)
  - Burns for moderate-high damage
  - Easy to spot and avoid
  - More common on deeper floors

- 🟢 **Poison Pools** (Visible)
  - Initial damage plus 3 turns of poison
  - Poison deals 3 + floor damage per turn
  - Dangerous over time

- ❄️ **Ice Patches** (Visible)
  - Light damage when stepped on
  - Causes slowing effect (planned feature)
  - Slippery and hazardous

**Trap Mechanics:**
- Defense reduces trap damage by 50%
- Triggered traps turn gray and become harmless
- More traps spawn on deeper floors (2 + floor × 0.5)
- Traps never spawn on special objects, items, or starting positions

### Elite Enemies
Starting from floor 3, there's a 10% chance for any enemy to spawn as an **Elite variant**:

- **Visual:** Gold glow effect (similar to bosses)
- **Stats:** 1.5× HP, attack, and defense
- **Rewards:** 2× gold drops
- **Prefix:** "Elite" added to name (e.g., "Elite Orc")
- More challenging but worth the risk!

### Secret Floors
Occasionally (2% chance, floor 5+) you'll discover a **Secret Floor**:

- ✨ Announced with special message
- **Double items** - twice the normal loot!
- **Half enemies** - safer exploration
- Perfect for stocking up before tough floors
- Never occurs on boss floors (5, 10, 15, 20...)
- Pure RNG luck - rare and rewarding!

### Difficulty Scaling
- Enemy count increases with each floor
- Enemies become stronger (higher HP, attack, defense)
- More items spawn on deeper floors
- Visual difficulty indicators (🟢 Easy → 🔴 Extreme)
- The game gets progressively more challenging

### Visual Effects
- **Damage Numbers**: See exactly how much damage is dealt/taken
- **HP Bars**: Real-time health bars above player and enemies
- **Boss Effects**: Glowing aura, larger HP bars, name labels for bosses
- **Screen Shake**: Dramatic feedback when you take damage
- **Hit Flash**: Tiles flash to indicate combat events
- **Floating Text**: Visual feedback for healing, stat bonuses, and victory
- **Color-Coded Messages**: Easy-to-read combat log
- **Enemy HP Display**: Shows current/max HP in combat messages

### Message Log
- Scrolling message log tracks all game events
- Color-coded for different event types:
  - 🔴 Red: Damage taken
  - 🟢 Green: Healing
  - 🟠 Orange: Item pickups
  - 🔵 Blue: Floor transitions
  - ⚪ White: General info

### Atmosphere & Lore
- **Milestone Messages**: Special flavor text on key floors (3, 5, 7, 10, 13, 15, 18, 20, 25)
- **Random Events**: Atmospheric messages while exploring (dripping water, cold wind, etc.)
- **Boss Warnings**: Ominous hints before boss floors
- **Environmental Storytelling**: Flavor text that builds tension and immersion
- **Progression Feel**: Messages that acknowledge your achievements

### Scoring & Progression
- **Score System**: Points for floors, kills, gold, items, and bosses
  - Floor bonus: 100 points per floor
  - Kill bonus: 10 points per enemy
  - **Boss bonus: 500 points per boss!**
  - Gold bonus: 2 points per gold
  - Item bonus: 5 points per item
- **High Score Tracking**: Saved locally in browser
- **Run Counter**: Track total games played
- **Statistics**: Enemies killed, bosses defeated, items collected, cause of death, and more

## 🎯 Gameplay Tips

1. **Explore Thoroughly**: Check every room for items, shrines, chests, and altars before descending
2. **Health Management**: Don't hoard potions - use them before you need them
3. **Prepare for Bosses**: Stock up on health and upgrades before floors 5, 10, 15, 20
4. **Boss Strategy**: Bosses are tough but rewarding - full heal + big stat boost on victory
5. **Shrine Investment**: Shrines are expensive but powerful - save gold for them
6. **Treasure Rooms**: Always prioritize finding treasure rooms - guaranteed rare loot
7. **Cursed Altars**: Use early game when you have less to lose, or late game when desperate
8. **Prioritize Defense Early**: Defense reduces all incoming damage
9. **Attack in Late Game**: Once you have solid defense, stack attack power
10. **Rare Items**: Look for rings, amulets, and elixirs on deeper floors for big power spikes
11. **Corner Strategy**: Use corridors and doorways to limit enemy approach angles
12. **Know When to Run**: If a room has too many enemies, retreat and pick them off one by one
13. **Max HP Matters**: Elixirs permanently increase your survivability - grab them when you can!
14. **Gold Management**: Balance spending gold at shrines vs hoarding for score

## 🛠️ Technical Details

### File Structure
```
dungeon-crawler/
├── index.html      # Game page and UI structure
├── style.css       # All styling and visual design
├── game.js         # Complete game logic
├── devlog.md       # Development history
├── current-task.md # Development roadmap
└── README.md       # This file
```

### Technologies Used
- Pure vanilla JavaScript (ES6+)
- HTML5 Canvas for rendering
- CSS3 for UI styling
- No external dependencies or frameworks

### Browser Compatibility
Tested and working on:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎨 Game Entities

| Icon | Entity | Description |
|------|--------|-------------|
| 🧙 | Player | You, the brave adventurer |
| 👺 | Goblin | Weak enemy (floor 1+) |
| 👹 | Orc | Balanced enemy (floor 1+) |
| 👿 | Troll | Tanky enemy (floor 5+) |
| 😈 | Demon | Fast & deadly (floor 7+) |
| 💀 | Skeleton | Ranged attacker (floor 2+) |
| 👻 | Ghost | Phases through walls (floor 5+) |
| 🦇 | Bat | Moves twice per turn (floor 3+) |
| 🕷️ | Spider | Creates web traps (floor 4+) |
| 👑 | Goblin King | Boss (floor 5) |
| ⚔️ | Orc Warlord | Boss (floor 10) |
| 🐉 | Ancient Troll | Boss (floor 15) |
| 👾 | Demon Lord | Boss (floor 20+) |
| ▼ | Stairs | Descend to the next floor |
| 🧱 | Wall | Solid obstacles |
| ⛩️ | Shrine | Spend gold for blessings |
| 📦 | Treasure Chest | Rare items & gold |
| 🗿 | Cursed Altar | Risk/reward power boost |
| 🗡️ | Spike Trap | Hidden damage trap |
| 🔥 | Fire Trap | Burning hazard (visible) |
| 🟢 | Poison Pool | Poison damage (visible) |
| ❄️ | Ice Patch | Slowing hazard (visible) |
| 🕸️ | Spider Web | Laid by spiders (visible) |
| 🧪 | Potion | Restores 30 HP |
| 🍷 | Mega Potion | Restores 50 HP |
| ⚔️ | Sword | +2 Attack |
| 🛡️ | Shield | +1 Defense |
| 💍 | Power Ring | +3 Attack (rare) |
| 📿 | Guardian Amulet | +2 Defense (rare) |
| ⚗️ | Max HP Elixir | +20 Max HP (very rare) |
| 💎 | Lucky Gem | Bonus gold (rare) |

## 📊 Development Notes

This game was built incrementally over several development sessions:

1. **Core Mechanics** - Movement, basic combat, enemy AI
2. **Dungeon Generation** - Room-based algorithm with corridors
3. **Item System** - Power-ups and consumables
4. **Visual Polish** - Animations, effects, and feedback
5. **Message Log** - Event tracking and player communication
6. **Final Polish** - Balancing and documentation

Total development time: ~5 hours across 6 sessions

### Code Architecture
- Object-oriented design with a main `Game` class
- Canvas-based rendering with 32px tile size
- Procedural generation using room placement algorithm
- Turn-based game loop with immediate enemy response
- Animation system using requestAnimationFrame

## 🚀 Future Enhancement Ideas

Potential features for future versions:

### Gameplay
- [ ] Multiple character classes (warrior, mage, rogue)
- [ ] Equipment system (equip items instead of instant use)
- [ ] Special abilities or magic spells
- [ ] Boss enemies every 5 floors
- [ ] Different enemy types with unique behaviors
- [ ] Treasure chests with random loot
- [ ] Traps and environmental hazards
- [ ] Hunger system (need food to survive)

### Progression
- [ ] Permanent upgrades between runs (meta-progression)
- [ ] Unlockable characters or abilities
- [ ] High score tracking and leaderboards
- [ ] Achievement system
- [ ] Daily challenge mode

### Technical
- [ ] Save/load game state
- [ ] Sound effects and music
- [ ] Larger viewport with camera following player
- [ ] Minimap showing explored areas
- [ ] Particle effects for combat
- [ ] Mobile touch controls optimization
- [ ] Gamepad support

### Generation
- [ ] Multiple dungeon themes (caves, crypts, castles)
- [ ] Special room types (shop, shrine, puzzle)
- [ ] More complex level layouts
- [ ] Secret rooms and hidden areas

## 📜 License

This project is open source and free to use, modify, and distribute.

---

**Developed with:** ❤️ and OpenClaw  
**Genre:** Roguelike, Dungeon Crawler  
**Platform:** Web Browser  
**Status:** Feature Complete v1.0

Enjoy your descent into the dungeon! 🗡️⚔️🛡️
