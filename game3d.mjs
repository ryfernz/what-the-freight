import * as THREE from 'three';

const SAVE_KEY = 'what-the-freight-3d-v02-save';
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const lerp = (a, b, t) => a + (b - a) * t;
const randPick = (items) => items[Math.floor(Math.random() * items.length)];

const dom = {
  screens: {
    home: document.getElementById('homeScreen'),
    play: document.getElementById('playScreen'),
    levels: document.getElementById('levelsScreen'),
    garage: document.getElementById('garageScreen'),
  },
  navHome: document.getElementById('navHome'),
  navPlay: document.getElementById('navPlay'),
  navLevels: document.getElementById('navLevels'),
  navGarage: document.getElementById('navGarage'),
  startShiftBtn: document.getElementById('startShiftBtn'),
  chooseLevelBtn: document.getElementById('chooseLevelBtn'),
  soundBtn: document.getElementById('soundBtn'),
  profileBtn: document.getElementById('profileBtn'),
  profileDialog: document.getElementById('profileDialog'),
  profileNameInput: document.getElementById('profileNameInput'),
  saveProfileBtn: document.getElementById('saveProfileBtn'),
  clearSaveBtn: document.getElementById('clearSaveBtn'),
  canvas: document.getElementById('gameCanvas'),
  viewport: document.getElementById('gameViewport'),
  loadingOverlay: document.getElementById('loadingOverlay'),
  levelTitle: document.getElementById('levelTitle'),
  timeHud: document.getElementById('timeHud'),
  deliveredHud: document.getElementById('deliveredHud'),
  damageHud: document.getElementById('damageHud'),
  coinsHud: document.getElementById('coinsHud'),
  xpHud: document.getElementById('xpHud'),
  cameraHud: document.getElementById('cameraHud'),
  objectiveHud: document.getElementById('objectiveHud'),
  interactionHint: document.getElementById('interactionHint'),
  centerToast: document.getElementById('centerToast'),
  dialoguePanel: document.getElementById('dialoguePanel'),
  speakerAvatar: document.getElementById('speakerAvatar'),
  speakerName: document.getElementById('speakerName'),
  speakerRole: document.getElementById('speakerRole'),
  dialogueText: document.getElementById('dialogueText'),
  dialogueChoices: document.getElementById('dialogueChoices'),
  resultOverlay: document.getElementById('resultOverlay'),
  resultEyebrow: document.getElementById('resultEyebrow'),
  resultHeading: document.getElementById('resultHeading'),
  starRow: document.getElementById('starRow'),
  resultText: document.getElementById('resultText'),
  rewardText: document.getElementById('rewardText'),
  nextLevelBtn: document.getElementById('nextLevelBtn'),
  retryLevelBtn: document.getElementById('retryLevelBtn'),
  backToMenuBtn: document.getElementById('backToMenuBtn'),
  pauseOverlay: document.getElementById('pauseOverlay'),
  pauseBtn: document.getElementById('pauseBtn'),
  resumeBtn: document.getElementById('resumeBtn'),
  pauseMenuBtn: document.getElementById('pauseMenuBtn'),
  resetBtn: document.getElementById('resetBtn'),
  menuBtn: document.getElementById('menuBtn'),
  cameraBtn: document.getElementById('cameraBtn'),
  touchAction: document.getElementById('touchAction'),
  touchTalk: document.getElementById('touchTalk'),
  levelGrid: document.getElementById('levelGrid'),
  garageGrid: document.getElementById('garageGrid'),
  sideName: document.getElementById('sideName'),
  sideCoins: document.getElementById('sideCoins'),
  sideXp: document.getElementById('sideXp'),
  sideBest: document.getElementById('sideBest'),
  sideLevel: document.getElementById('sideLevel'),
};

const COLORS = {
  paint: '#e85d55',
  garden: '#51c878',
  lumber: '#b87942',
  tools: '#55bbff',
  seasonal: '#9f86ff',
  appliances: '#c9d4db',
};

const LEVELS = [
  {
    name: 'Inbound Basics',
    subtitle: 'The manager says this is easy. Suspicious.',
    xpRequired: 0,
    timeLimit: 120,
    rewardCoins: 35,
    rewardXp: 45,
    intro: 'Three pallets. Three zones. No drama. Probably.',
    zones: [
      { key: 'paint', label: 'Paint Cage', x: -18, z: -38, color: COLORS.paint },
      { key: 'garden', label: 'Garden Outbound', x: 0, z: -38, color: COLORS.garden },
      { key: 'tools', label: 'Tool Bay', x: 18, z: -38, color: COLORS.tools },
    ],
    pallets: [
      { key: 'paint', label: 'Paint', x: -12, z: 22 },
      { key: 'garden', label: 'Garden', x: 0, z: 27 },
      { key: 'tools', label: 'Tools', x: 12, z: 22 },
    ],
    obstacles: ['cones'],
    lighting: 'day',
  },
  {
    name: 'Dock Door Juggle',
    subtitle: 'Dock 2 is early. Dock 4 is late. Everyone is somehow mad.',
    xpRequired: 45,
    timeLimit: 140,
    rewardCoins: 48,
    rewardXp: 60,
    intro: 'More pallets, tighter aisles, and a suspicious shopping cart.',
    zones: [
      { key: 'lumber', label: 'Lumber Lane', x: -21, z: -39, color: COLORS.lumber },
      { key: 'tools', label: 'Tool Bay', x: -7, z: -39, color: COLORS.tools },
      { key: 'paint', label: 'Paint Cage', x: 7, z: -39, color: COLORS.paint },
      { key: 'garden', label: 'Garden Outbound', x: 21, z: -39, color: COLORS.garden },
    ],
    pallets: [
      { key: 'lumber', label: 'Lumber', x: -20, z: 28 },
      { key: 'tools', label: 'Tools', x: -7, z: 22 },
      { key: 'paint', label: 'Paint', x: 8, z: 27 },
      { key: 'garden', label: 'Garden', x: 20, z: 22 },
    ],
    obstacles: ['cones', 'carts'],
    lighting: 'day',
  },
  {
    name: 'Aisle 4 Spill',
    subtitle: 'Someone knocked over floor polish. It was not floor polish.',
    xpRequired: 110,
    timeLimit: 155,
    rewardCoins: 62,
    rewardXp: 78,
    intro: 'Avoid the shiny spill zones unless you enjoy forklift figure skating.',
    zones: [
      { key: 'paint', label: 'Paint Cage', x: -22, z: -40, color: COLORS.paint },
      { key: 'appliances', label: 'Appliance Dock', x: -7, z: -40, color: COLORS.appliances },
      { key: 'garden', label: 'Garden Outbound', x: 7, z: -40, color: COLORS.garden },
      { key: 'lumber', label: 'Lumber Lane', x: 22, z: -40, color: COLORS.lumber },
    ],
    pallets: [
      { key: 'paint', label: 'Paint', x: -18, z: 28 },
      { key: 'appliances', label: 'Appliances', x: -8, z: 30 },
      { key: 'garden', label: 'Garden', x: 5, z: 26 },
      { key: 'lumber', label: 'Lumber', x: 17, z: 30 },
      { key: 'paint', label: 'Paint', x: 0, z: 17 },
    ],
    obstacles: ['cones', 'spills', 'carts'],
    lighting: 'day',
  },
  {
    name: 'Night Shift Special',
    subtitle: 'The racks creak more after 10 PM. That is normal. Right?',
    xpRequired: 205,
    timeLimit: 170,
    rewardCoins: 78,
    rewardXp: 95,
    intro: 'Lower light, more freight, and a mascot suit in the corner watching nothing.',
    zones: [
      { key: 'seasonal', label: 'Seasonal', x: -23, z: -40, color: COLORS.seasonal },
      { key: 'tools', label: 'Tool Bay', x: -8, z: -40, color: COLORS.tools },
      { key: 'paint', label: 'Paint Cage', x: 8, z: -40, color: COLORS.paint },
      { key: 'appliances', label: 'Appliance Dock', x: 23, z: -40, color: COLORS.appliances },
    ],
    pallets: [
      { key: 'seasonal', label: 'Seasonal', x: -22, z: 27 },
      { key: 'tools', label: 'Tools', x: -13, z: 18 },
      { key: 'paint', label: 'Paint', x: -2, z: 30 },
      { key: 'appliances', label: 'Appliances', x: 12, z: 26 },
      { key: 'seasonal', label: 'Seasonal', x: 22, z: 22 },
      { key: 'tools', label: 'Tools', x: 2, z: 16 },
    ],
    obstacles: ['cones', 'carts', 'spills', 'barrels'],
    lighting: 'night',
  },
  {
    name: 'Raccoon Audit',
    subtitle: 'Nobody invited the raccoon. It has a clipboard.',
    xpRequired: 330,
    timeLimit: 180,
    rewardCoins: 96,
    rewardXp: 120,
    intro: 'Final prototype shift: more pallets, more chaos, zero legal explanation for the raccoon.',
    zones: [
      { key: 'lumber', label: 'Lumber Lane', x: -24, z: -40, color: COLORS.lumber },
      { key: 'paint', label: 'Paint Cage', x: -12, z: -40, color: COLORS.paint },
      { key: 'garden', label: 'Garden Outbound', x: 0, z: -40, color: COLORS.garden },
      { key: 'tools', label: 'Tool Bay', x: 12, z: -40, color: COLORS.tools },
      { key: 'seasonal', label: 'Seasonal', x: 24, z: -40, color: COLORS.seasonal },
    ],
    pallets: [
      { key: 'lumber', label: 'Lumber', x: -24, z: 31 },
      { key: 'paint', label: 'Paint', x: -15, z: 24 },
      { key: 'garden', label: 'Garden', x: -5, z: 30 },
      { key: 'tools', label: 'Tools', x: 7, z: 24 },
      { key: 'seasonal', label: 'Seasonal', x: 18, z: 30 },
      { key: 'paint', label: 'Paint', x: 25, z: 20 },
      { key: 'lumber', label: 'Lumber', x: 0, z: 16 },
    ],
    obstacles: ['cones', 'carts', 'spills', 'barrels', 'raccoon'],
    lighting: 'day',
  },
];

const GARAGE_ITEMS = [
  { id: 'speed', title: 'Speed Tune', desc: 'A little more top speed. Also a little more prayer.', cost: 55, max: 3, kind: 'upgrade', icon: 'SPD' },
  { id: 'handling', title: 'Tighter Steering', desc: 'Turns feel sharper without turning the forklift into a shopping cart.', cost: 65, max: 3, kind: 'upgrade', icon: 'STR' },
  { id: 'grip', title: 'Cargo Grip', desc: 'Less damage when you bump stuff. Not a license to become chaos.', cost: 75, max: 3, kind: 'upgrade', icon: 'GRP' },
  { id: 'amber', title: 'Amber Skin', desc: 'Classic warehouse orange. Responsible-looking. Mostly.', cost: 40, kind: 'skin', color: '#f08a2e', icon: 'AMB' },
  { id: 'night', title: 'Night Shift Blue', desc: 'Looks cool under dock lights. Probably adds confidence.', cost: 65, kind: 'skin', color: '#3aa9ff', icon: 'BLU' },
  { id: 'lime', title: 'Safety Lime', desc: 'Visible from space. HR loves it.', cost: 90, kind: 'skin', color: '#8ee75c', icon: 'LIM' },
];

const NPCS = [
  {
    id: 'jada', name: 'Jada Sparks', role: 'Receiving Lead', initials: 'JS', color: '#55bbff', x: -26, z: 30,
    greetings: [
      'Heads up: these pallets are light, but the rumors are heavy.',
      'If Dock 3 says they are not late, ask the clock how it feels.',
      'Welcome to Stuff, Inc., where the freight is made up and the urgency is real.'
    ],
    choices: [
      { label: 'Any shift advice?', reply: 'Forks low, turns slow, pride swallowed. That is the holy trinity of not destroying aisle 7.' },
      { label: 'Warehouse gossip?', reply: 'Someone keeps labeling paint as seasonal decor. Either genius marketing or a cry for help.' },
      { label: 'What is Stuff, Inc.?', reply: 'A retail company that sells everything from tiny screws to giant grills. Our slogan is: yes, that is somehow in receiving.' },
    ],
  },
  {
    id: 'mo', name: 'Mo Ramirez', role: 'Dock Coordinator', initials: 'MR', color: '#57d58f', x: 25, z: 27,
    greetings: [
      'I assigned three trucks to two doors. Do not look at me like that.',
      'Dock 2 has vibes today. Bad vibes, but still vibes.',
      'If a driver asks where the paperwork is, point at the printer and run.'
    ],
    choices: [
      { label: 'Why is everyone rushing?', reply: 'Because yesterday became today and today brought friends.' },
      { label: 'Any secrets?', reply: 'There is a snack drawer behind the broken label printer. You did not hear it from me.' },
      { label: 'How do I win?', reply: 'Deliver the right pallet to the right glowing zone before time runs out. Revolutionary stuff.' },
    ],
  },
  {
    id: 'bex', name: 'Bex Holloway', role: 'Inventory Wizard', initials: 'BH', color: '#9f86ff', x: -28, z: -5,
    greetings: [
      'I counted everything twice. The second count hurt my feelings.',
      'Inventory is just hide and seek with barcodes.',
      'If you see a pallet marked MISC, emotionally prepare yourself.'
    ],
    choices: [
      { label: 'Got any lore?', reply: 'Legend says the first Stuff, Inc. warehouse was built around a misplaced pallet nobody wanted to move.' },
      { label: 'Why the mascot?', reply: 'Corporate said morale. The night crew said haunted box. Both can be true.' },
      { label: 'Tell me a joke.', reply: 'I tried to organize a barcode comedy night, but nobody could scan the room.' },
    ],
  },
  {
    id: 'cal', name: 'Cal Winters', role: 'Forklift Tech', initials: 'CW', color: '#f7c14a', x: 27, z: -8,
    greetings: [
      'That forklift has character. And by character I mean a weird squeak.',
      'I tightened the steering. If it gets worse, that was before my shift.',
      'Do not feed the forklift premium fuel. It will get ideas.'
    ],
    choices: [
      { label: 'What should I upgrade?', reply: 'Speed is fun, handling saves walls, grip saves pride. Buy all three when coins stop laughing at you.' },
      { label: 'Can it go faster?', reply: 'Yes. Should it? That is between you, physics, and the safety poster.' },
      { label: 'Why does it beep?', reply: 'So everyone knows danger is reversing with confidence.' },
    ],
  },
  {
    id: 'stuffie', name: 'Stuffie', role: 'Questionable Company Mascot', initials: 'SI', color: '#f0822d', x: 0, z: -25, mascot: true,
    greetings: [
      'Stuffie smiles because Stuffie must.',
      'I am legally not a box with shoes.',
      'The brand guidelines say I am approachable. Approach carefully.'
    ],
    choices: [
      { label: 'Are you okay?', reply: 'Define okay. Also define box.' },
      { label: 'Any easter eggs?', reply: 'Honk near me three times and absolutely nothing official may or may not happen.' },
      { label: 'Company slogan?', reply: 'Stuff, Inc.: We sell stuff. We move stuff. Occasionally we become stuff.' },
    ],
  },
];

let save = loadSave();
const state = {
  screen: 'home',
  currentLevel: 0,
  running: false,
  paused: false,
  dialogueOpen: false,
  loadingDone: false,
  timeLeft: LEVELS[0].timeLimit,
  elapsed: 0,
  delivered: 0,
  damage: 0,
  resultShown: false,
  activeNpc: null,
  nearestNpc: null,
  walkupCooldown: 18,
  cameraMode: 0,
  audioEnabled: false,
};

const world = {
  scene: null,
  camera: null,
  renderer: null,
  clock: null,
  warehouseGroup: null,
  dynamicGroup: null,
  playerGroup: null,
  forkliftColorMaterial: null,
  player: {
    position: new THREE.Vector3(0, 0, 38),
    yaw: Math.PI,
    speed: 0,
    carried: null,
    lastCollision: 0,
    lastMoveSafe: new THREE.Vector3(0, 0, 38),
  },
  pallets: [],
  zones: [],
  colliders: [],
  npcObjects: [],
  obstacleObjects: [],
  labels: [],
  floorMaterial: null,
};

const input = {
  keys: new Set(),
  touch: new Set(),
};

class AudioManager {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.motorOsc = null;
    this.motorGain = null;
    this.noiseSource = null;
    this.ambientGain = null;
    this.reverseTimer = 0;
    this.enabled = false;
  }

  enable() {
    if (this.enabled) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) {
      showToast('Audio is not supported in this browser. The warehouse will be suspiciously quiet.');
      return;
    }
    this.ctx = new AudioContext();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.55;
    this.master.connect(this.ctx.destination);

    this.ambientGain = this.ctx.createGain();
    this.ambientGain.gain.value = 0.08;
    this.ambientGain.connect(this.master);

    const noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 2, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.42;
    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 680;
    noise.connect(filter);
    filter.connect(this.ambientGain);
    noise.start();
    this.noiseSource = noise;

    const hum = this.ctx.createOscillator();
    const humGain = this.ctx.createGain();
    hum.type = 'sine';
    hum.frequency.value = 62;
    humGain.gain.value = 0.045;
    hum.connect(humGain);
    humGain.connect(this.master);
    hum.start();

    this.motorOsc = this.ctx.createOscillator();
    this.motorGain = this.ctx.createGain();
    this.motorOsc.type = 'sawtooth';
    this.motorOsc.frequency.value = 85;
    this.motorGain.gain.value = 0.0;
    const motorFilter = this.ctx.createBiquadFilter();
    motorFilter.type = 'lowpass';
    motorFilter.frequency.value = 360;
    this.motorOsc.connect(motorFilter);
    motorFilter.connect(this.motorGain);
    this.motorGain.connect(this.master);
    this.motorOsc.start();

    this.enabled = true;
    state.audioEnabled = true;
    dom.soundBtn.textContent = 'Sound On';
    showToast('Warehouse ambience online. OSHA has entered the chat.');
  }

  update(dt, speed, running, reversing) {
    if (!this.enabled || !this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    const speedAbs = Math.abs(speed);
    const targetGain = running && !state.paused ? clamp(0.018 + speedAbs * 0.012, 0, 0.12) : 0.0;
    const targetFreq = 82 + speedAbs * 9;
    this.motorGain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.06);
    this.motorOsc.frequency.setTargetAtTime(targetFreq, this.ctx.currentTime, 0.06);

    if (running && reversing && !state.paused && !state.dialogueOpen) {
      this.reverseTimer -= dt;
      if (this.reverseTimer <= 0) {
        this.beep();
        this.reverseTimer = 0.55;
      }
    } else {
      this.reverseTimer = 0.1;
    }
  }

  tone(freq, duration = 0.12, type = 'sine', gain = 0.08, slideTo = null) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const amp = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    amp.gain.value = 0.0001;
    amp.gain.exponentialRampToValueAtTime(gain, now + 0.015);
    amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(amp);
    amp.connect(this.master);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  click() { this.tone(420, 0.05, 'square', 0.035, 650); }
  pick() { this.tone(180, 0.12, 'triangle', 0.09, 260); }
  drop() { this.tone(120, 0.13, 'triangle', 0.08, 80); }
  success() { this.tone(520, 0.08, 'sine', 0.08, 760); setTimeout(() => this.tone(780, 0.1, 'sine', 0.08, 980), 70); }
  crash() { this.tone(92, 0.19, 'sawtooth', 0.12, 46); }
  beep() { this.tone(990, 0.075, 'square', 0.06); }
  horn() { this.tone(250, 0.22, 'square', 0.14, 230); }
  dialogue() { this.tone(320 + Math.random() * 160, 0.045, 'triangle', 0.035); }
}
const audio = new AudioManager();

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      return {
        profileName: 'Guest Operator', coins: 0, xp: 0, bestStars: {}, upgrades: {}, skins: { amber: true }, selectedSkin: 'amber',
        ...JSON.parse(raw),
      };
    }
  } catch (error) {
    console.warn('Save load failed', error);
  }
  return { profileName: 'Guest Operator', coins: 0, xp: 0, bestStars: {}, upgrades: {}, skins: { amber: true }, selectedSkin: 'amber' };
}

function persist() {
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  updateProfileUi();
  renderLevels();
  renderGarage();
}

function getUpgradeLevel(id) { return save.upgrades[id] || 0; }
function hasLevelUnlocked(index) { return save.xp >= LEVELS[index].xpRequired || index === 0; }
function bestUnlockedLevel() {
  let count = 0;
  LEVELS.forEach((level, index) => { if (hasLevelUnlocked(index)) count = index + 1; });
  return count;
}
function maxBestStars() {
  return Object.values(save.bestStars).reduce((sum, stars) => sum + stars, 0);
}
function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  const m = Math.floor(s / 60).toString().padStart(2, '0');
  const r = (s % 60).toString().padStart(2, '0');
  return `${m}:${r}`;
}

function updateProfileUi() {
  dom.profileBtn.textContent = save.profileName || 'Guest Operator';
  dom.sideName.textContent = save.profileName || 'Guest Operator';
  dom.sideCoins.textContent = save.coins;
  dom.sideXp.textContent = save.xp;
  dom.sideBest.textContent = maxBestStars();
  dom.sideLevel.textContent = bestUnlockedLevel();
  dom.coinsHud.textContent = save.coins;
  dom.xpHud.textContent = save.xp;
}

function showScreen(name) {
  Object.entries(dom.screens).forEach(([key, screen]) => screen.classList.toggle('active', key === name));
  [dom.navHome, dom.navPlay, dom.navLevels, dom.navGarage].forEach((btn) => btn.classList.remove('active'));
  if (name === 'home') dom.navHome.classList.add('active');
  if (name === 'play') dom.navPlay.classList.add('active');
  if (name === 'levels') dom.navLevels.classList.add('active');
  if (name === 'garage') dom.navGarage.classList.add('active');
  state.screen = name;
  if (name === 'play') setTimeout(resizeRenderer, 25);
}

function renderLevels() {
  dom.levelGrid.innerHTML = '';
  LEVELS.forEach((level, index) => {
    const unlocked = hasLevelUnlocked(index);
    const stars = save.bestStars[index] || 0;
    const card = document.createElement('article');
    card.className = `level-card glass ${unlocked ? '' : 'locked'}`;
    card.innerHTML = `
      <div class="card-meta">
        <span>${level.timeLimit}s</span>
        <span>${level.pallets.length} pallets</span>
        <span>${stars ? `${stars} stars` : 'No clear yet'}</span>
      </div>
      <h3>${index + 1}. ${level.name}</h3>
      <p>${level.subtitle}</p>
      <button class="${unlocked ? 'primary' : 'secondary'} small" ${unlocked ? '' : 'disabled'}>${unlocked ? 'Start Shift' : `${level.xpRequired} XP needed`}</button>
    `;
    const btn = card.querySelector('button');
    btn.addEventListener('click', () => startLevel(index));
    dom.levelGrid.appendChild(card);
  });
}

function renderGarage() {
  dom.garageGrid.innerHTML = '';
  GARAGE_ITEMS.forEach((item) => {
    const level = getUpgradeLevel(item.id);
    const ownedSkin = item.kind === 'skin' && save.skins[item.id];
    const selected = item.kind === 'skin' && save.selectedSkin === item.id;
    const isMax = item.kind === 'upgrade' && level >= item.max;
    const cost = item.cost + (item.kind === 'upgrade' ? level * 35 : 0);
    const canBuy = save.coins >= cost && !isMax && !ownedSkin;
    const card = document.createElement('article');
    card.className = 'garage-card glass';
    card.innerHTML = `
      <div class="icon">${item.icon}</div>
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
      <div class="card-meta">
        <span>${item.kind === 'upgrade' ? `Level ${level}/${item.max}` : ownedSkin ? 'Owned' : `${cost} coins`}</span>
        ${selected ? '<span>Equipped</span>' : ''}
      </div>
      <button class="${canBuy || ownedSkin ? 'primary' : 'secondary'} small" ${(!canBuy && !ownedSkin) || isMax ? 'disabled' : ''}>${selected ? 'Equipped' : ownedSkin ? 'Equip' : isMax ? 'Maxed' : `Buy ${cost}`}</button>
    `;
    const btn = card.querySelector('button');
    btn.addEventListener('click', () => {
      audio.click();
      if (item.kind === 'skin' && ownedSkin) {
        save.selectedSkin = item.id;
        applyForkliftSkin();
        persist();
        showToast(`${item.title} equipped.`);
        return;
      }
      if (save.coins < cost) return;
      save.coins -= cost;
      if (item.kind === 'upgrade') {
        save.upgrades[item.id] = (save.upgrades[item.id] || 0) + 1;
        showToast(`${item.title} upgraded.`);
      } else {
        save.skins[item.id] = true;
        save.selectedSkin = item.id;
        applyForkliftSkin();
        showToast(`${item.title} purchased and equipped.`);
      }
      persist();
    });
    dom.garageGrid.appendChild(card);
  });
}

function initThree() {
  if (world.renderer) return;
  world.scene = new THREE.Scene();
  world.scene.background = new THREE.Color('#09111b');
  world.scene.fog = new THREE.Fog('#09111b', 45, 110);

  world.camera = new THREE.PerspectiveCamera(67, 16 / 9, 0.1, 260);
  world.camera.position.set(0, 8, 48);

  world.renderer = new THREE.WebGLRenderer({ canvas: dom.canvas, antialias: true, powerPreference: 'high-performance' });
  world.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  world.renderer.shadowMap.enabled = true;
  world.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  world.renderer.outputColorSpace = THREE.SRGBColorSpace;

  world.clock = new THREE.Clock();
  world.dynamicGroup = new THREE.Group();
  world.warehouseGroup = new THREE.Group();
  world.scene.add(world.warehouseGroup, world.dynamicGroup);

  buildWarehouse();
  createPlayerForklift();
  createNpcs();
  resizeRenderer();
  window.addEventListener('resize', resizeRenderer);
  requestAnimationFrame(animate);

  state.loadingDone = true;
  dom.loadingOverlay.classList.add('hidden');
}

function resizeRenderer() {
  if (!world.renderer || !world.camera) return;
  const rect = dom.viewport.getBoundingClientRect();
  const width = Math.max(320, Math.floor(rect.width));
  const height = Math.max(260, Math.floor(rect.height));
  world.renderer.setSize(width, height, false);
  world.camera.aspect = width / height;
  world.camera.updateProjectionMatrix();
}

function createMaterial(color, roughness = 0.72, metalness = 0.04) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function makeFloorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#39424b';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = 'rgba(255,255,255,0.07)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 1024; i += 64) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 1024); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(1024, i); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.14)';
  for (let i = 0; i < 42; i++) {
    const x = Math.random() * 1024;
    const y = Math.random() * 1024;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + Math.random() * 80 - 40, y + 20, x + Math.random() * 100 - 50, y + 80, x + Math.random() * 110 - 55, y + 140);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  for (let i = 0; i < 18; i++) {
    ctx.beginPath();
    ctx.ellipse(Math.random() * 1024, Math.random() * 1024, 18 + Math.random() * 50, 6 + Math.random() * 18, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(6, 10);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeTextTexture(text, options = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = options.width || 512;
  canvas.height = options.height || 128;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (options.bg !== 'transparent') {
    ctx.fillStyle = options.bg || 'rgba(5,10,18,0.86)';
    roundRect(ctx, 6, 6, canvas.width - 12, canvas.height - 12, 28);
    ctx.fill();
  }
  ctx.fillStyle = options.color || '#eef7fb';
  const fontSize = options.fontSize || 42;
  ctx.font = `900 ${fontSize}px Inter, Arial, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const lines = String(text).split('\n');
  const lineHeight = fontSize * 1.05;
  const startY = canvas.height / 2 - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((line, index) => ctx.fillText(line, canvas.width / 2, startY + index * lineHeight + 2));
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function makeSpriteLabel(text, y = 3.5, color = '#eef7fb', bg = 'rgba(5,10,18,0.78)') {
  const texture = makeTextTexture(text, { color, bg, fontSize: 42 });
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(5.6, 1.4, 1);
  sprite.position.y = y;
  world.labels.push(sprite);
  return sprite;
}

function buildWarehouse() {
  world.colliders = [];
  const floorTexture = makeFloorTexture();
  world.floorMaterial = new THREE.MeshStandardMaterial({ map: floorTexture, roughness: 0.86, metalness: 0.02 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(74, 112), world.floorMaterial);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  world.warehouseGroup.add(floor);

  const wallMat = createMaterial('#172231', 0.78, 0.02);
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(76, 14, 1.2), wallMat);
  backWall.position.set(0, 7, -56);
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  world.warehouseGroup.add(backWall);
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(1.2, 14, 112), wallMat);
  leftWall.position.set(-37.6, 7, 0);
  world.warehouseGroup.add(leftWall);
  const rightWall = leftWall.clone();
  rightWall.position.x = 37.6;
  world.warehouseGroup.add(rightWall);
  addCollider(-38, 0, 1.5, 112, 'left wall');
  addCollider(38, 0, 1.5, 112, 'right wall');
  addCollider(0, -56, 76, 1.5, 'back wall');

  const ambient = new THREE.HemisphereLight('#dfefff', '#16202d', 1.4);
  world.scene.add(ambient);
  const sun = new THREE.DirectionalLight('#fff0ce', 1.8);
  sun.position.set(-22, 34, 28);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -55;
  sun.shadow.camera.right = 55;
  sun.shadow.camera.top = 55;
  sun.shadow.camera.bottom = -55;
  world.scene.add(sun);

  for (let i = -28; i <= 28; i += 14) {
    const light = new THREE.PointLight('#e9f6ff', 0.75, 34, 1.8);
    light.position.set(i, 10, -10);
    world.warehouseGroup.add(light);
    createCeilingLight(i, -10);
    createCeilingLight(i, 22);
  }

  createDockDoors();
  createAisleLines();
  createOfficeCorner();
  createRacks();
  createSafetyPosters();
}

function createCeilingLight(x, z) {
  const fixture = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.16, 1.1), new THREE.MeshBasicMaterial({ color: '#f0f7ff' }));
  fixture.position.set(x, 9.8, z);
  world.warehouseGroup.add(fixture);
}

function createDockDoors() {
  const doorMat = createMaterial('#26384a', 0.62, 0.12);
  const trimMat = createMaterial('#f7c14a', 0.55, 0.06);
  for (let i = 0; i < 5; i++) {
    const x = -24 + i * 12;
    const door = new THREE.Mesh(new THREE.BoxGeometry(8.5, 7, 0.6), doorMat);
    door.position.set(x, 3.5, -55.2);
    door.castShadow = true;
    world.warehouseGroup.add(door);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.22, 0.8), trimMat);
    trim.position.set(x, 7.1, -54.72);
    world.warehouseGroup.add(trim);
    const sign = createWallSign(`DOCK ${i + 1}`, '#0b1220', '#f7c14a', 2.8, 0.72);
    sign.position.set(x, 8.4, -54.55);
    world.warehouseGroup.add(sign);
    if (i === 1 || i === 3) createTrailer(x, -60 - i * 0.6);
  }
}

function createWallSign(text, bg, color, width, height) {
  const mat = new THREE.MeshBasicMaterial({ map: makeTextTexture(text, { width: 512, height: 128, bg, color, fontSize: 48 }), transparent: true });
  return new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
}

function createTrailer(x, z) {
  const trailer = new THREE.Mesh(new THREE.BoxGeometry(9.5, 5.2, 13), createMaterial('#dfe7eb', 0.52, 0.1));
  trailer.position.set(x, 2.7, z);
  trailer.castShadow = true;
  trailer.receiveShadow = true;
  world.warehouseGroup.add(trailer);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.35, 13.1), new THREE.MeshStandardMaterial({ color: '#f0822d', roughness: 0.45 }));
  stripe.position.set(x, 4.4, z);
  world.warehouseGroup.add(stripe);
}

function createAisleLines() {
  const lineMat = new THREE.MeshBasicMaterial({ color: '#f7c14a', transparent: true, opacity: 0.78 });
  for (const x of [-30, 30]) {
    const line = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.035, 86), lineMat);
    line.position.set(x, 0.035, -3);
    world.warehouseGroup.add(line);
  }
  for (const x of [-8, 8]) {
    const line = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.035, 58), lineMat);
    line.position.set(x, 0.036, 2);
    world.warehouseGroup.add(line);
  }
  const arrowMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.45 });
  for (let z = 34; z >= -26; z -= 18) {
    const arrow = new THREE.Mesh(new THREE.ConeGeometry(1.2, 2.2, 3), arrowMat);
    arrow.rotation.x = Math.PI / 2;
    arrow.rotation.z = Math.PI;
    arrow.position.set(0, 0.04, z);
    world.warehouseGroup.add(arrow);
  }
}

function createOfficeCorner() {
  const mat = createMaterial('#223043', 0.62, 0.06);
  const room = new THREE.Mesh(new THREE.BoxGeometry(16, 4, 10), mat);
  room.position.set(-28, 2, 48);
  room.castShadow = true;
  room.receiveShadow = true;
  world.warehouseGroup.add(room);
  addCollider(-28, 48, 16, 10, 'office');
  const sign = createWallSign('BREAKROOM', '#0b1220', '#eef7fb', 6, 1.1);
  sign.position.set(-28, 4.7, 42.85);
  world.warehouseGroup.add(sign);
  const vending = new THREE.Mesh(new THREE.BoxGeometry(2.3, 3.5, 1.2), createMaterial('#55bbff', 0.4, 0.08));
  vending.position.set(-34, 1.75, 42.2);
  world.warehouseGroup.add(vending);
}

function createRacks() {
  const rows = [
    { x: -23, z: 6, label: 'A' }, { x: -23, z: -18, label: 'B' },
    { x: 23, z: 6, label: 'C' }, { x: 23, z: -18, label: 'D' },
    { x: -12, z: 6, label: 'E' }, { x: 12, z: 6, label: 'F' },
  ];
  rows.forEach((row, index) => createRack(row.x, row.z, row.label, index));
}

function createRack(x, z, label, seed) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  const uprightMat = createMaterial('#2f4458', 0.52, 0.22);
  const beamMat = createMaterial('#f0a23a', 0.48, 0.1);
  const boxMats = ['#b87942', '#d95f4f', '#4daee8', '#7bcf6a', '#b9c7cf', '#8f7dff'].map((c) => createMaterial(c, 0.72, 0.02));
  const length = 18;
  const depth = 4.2;
  for (const px of [-length / 2, 0, length / 2]) {
    for (const pz of [-depth / 2, depth / 2]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.28, 5.4, 0.28), uprightMat);
      post.position.set(px, 2.7, pz);
      post.castShadow = true;
      group.add(post);
    }
  }
  for (const y of [1.2, 2.9, 4.6]) {
    const beamFront = new THREE.Mesh(new THREE.BoxGeometry(length + 1, 0.22, 0.28), beamMat);
    beamFront.position.set(0, y, -depth / 2);
    const beamBack = beamFront.clone();
    beamBack.position.z = depth / 2;
    group.add(beamFront, beamBack);
  }
  for (let i = 0; i < 12; i++) {
    const box = new THREE.Mesh(new THREE.BoxGeometry(2.0 + ((i + seed) % 2) * 0.5, 1.0, 1.55), boxMats[(i + seed) % boxMats.length]);
    box.position.set(-7.2 + (i % 4) * 4.8, 1.82 + Math.floor(i / 4) * 1.6, i % 2 ? -0.9 : 0.9);
    box.castShadow = true;
    box.receiveShadow = true;
    group.add(box);
  }
  const sign = makeSpriteLabel(`AISLE ${label}`, 5.9, '#eef7fb');
  sign.position.x = 0;
  group.add(sign);
  world.warehouseGroup.add(group);
  addCollider(x, z, length + 1.2, depth + 1.0, `rack ${label}`);
}

function createSafetyPosters() {
  const posters = [
    { text: 'FORKS LOW\nEYES UP', x: -36.9, z: 12, rot: Math.PI / 2 },
    { text: 'STUFF, INC.\nMOVE IT NICE', x: 36.9, z: 20, rot: -Math.PI / 2 },
    { text: 'NO RUNNING\nYES HUSTLING', x: -36.9, z: -32, rot: Math.PI / 2 },
  ];
  posters.forEach((p) => {
    const sign = createWallSign(p.text, '#f7c14a', '#111923', 4.0, 1.55);
    sign.position.set(p.x, 4.4, p.z);
    sign.rotation.y = p.rot;
    world.warehouseGroup.add(sign);
  });
}

function addCollider(x, z, w, d, label = 'object') {
  world.colliders.push({ x, z, w, d, label });
}

function createPlayerForklift() {
  const group = new THREE.Group();
  const skinColor = getSelectedSkinColor();
  world.forkliftColorMaterial = createMaterial(skinColor, 0.42, 0.1);
  const dark = createMaterial('#141b23', 0.5, 0.25);
  const rubber = createMaterial('#0b0f14', 0.8, 0.05);
  const wheelHub = createMaterial('#5e6b78', 0.45, 0.22);
  const metal = createMaterial('#a7b1ba', 0.38, 0.35);

  const body = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.25, 3.3), world.forkliftColorMaterial);
  body.position.set(0, 0.82, -0.25);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  const rear = new THREE.Mesh(new THREE.BoxGeometry(2.55, 1.45, 1.0), world.forkliftColorMaterial);
  rear.position.set(0, 0.92, -1.75);
  rear.castShadow = true;
  group.add(rear);

  const cageBack = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.18, 0.2), dark);
  cageBack.position.set(0, 2.55, -0.55);
  group.add(cageBack);
  for (const x of [-1.0, 1.0]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.6, 0.16), dark);
    post.position.set(x, 1.95, -0.55);
    post.castShadow = true;
    group.add(post);
  }
  const roof = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.16, 1.8), dark);
  roof.position.set(0, 3.15, -0.15);
  roof.castShadow = true;
  group.add(roof);

  const mastGroup = new THREE.Group();
  mastGroup.position.set(0, 0, 1.58);
  for (const x of [-0.55, 0.55]) {
    const mast = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.25, 0.20), dark);
    mast.position.set(x, 1.72, 0);
    mast.castShadow = true;
    mastGroup.add(mast);
  }
  const cross = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.18, 0.22), dark);
  cross.position.set(0, 2.85, 0.02);
  mastGroup.add(cross);
  for (const x of [-0.42, 0.42]) {
    const fork = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 2.2), metal);
    fork.position.set(x, 0.18, 1.0);
    fork.castShadow = true;
    mastGroup.add(fork);
  }
  group.add(mastGroup);

  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.42, 0.85), dark);
  seat.position.set(0, 1.48, -0.58);
  group.add(seat);
  const operatorBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.72, 8, 16), createMaterial('#2e6dd7', 0.58, 0.02));
  operatorBody.position.set(0, 2.0, -0.58);
  operatorBody.castShadow = true;
  group.add(operatorBody);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.26, 18, 14), createMaterial('#d8a06a', 0.6, 0.02));
  head.position.set(0, 2.55, -0.58);
  head.castShadow = true;
  group.add(head);

  for (const x of [-1.08, 1.08]) {
    for (const z of [-1.35, 1.15]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.35, 28), rubber);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(x, 0.42, z);
      wheel.castShadow = true;
      group.add(wheel);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.38, 24), wheelHub);
      hub.rotation.z = Math.PI / 2;
      hub.position.copy(wheel.position);
      group.add(hub);
    }
  }

  const lightLeft = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 8), new THREE.MeshBasicMaterial({ color: '#ffe59b' }));
  lightLeft.position.set(-0.7, 1.14, 1.55);
  const lightRight = lightLeft.clone();
  lightRight.position.x = 0.7;
  group.add(lightLeft, lightRight);
  const spot = new THREE.SpotLight('#fff2c8', 1.2, 24, Math.PI / 6, 0.4, 1.4);
  spot.position.set(0, 1.5, 1.55);
  spot.target.position.set(0, 0, 7.5);
  group.add(spot, spot.target);

  world.playerGroup = group;
  world.scene.add(group);
  resetPlayer();
}

function getSelectedSkinColor() {
  const selected = GARAGE_ITEMS.find((item) => item.id === save.selectedSkin);
  return selected?.color || '#f08a2e';
}

function applyForkliftSkin() {
  if (world.forkliftColorMaterial) world.forkliftColorMaterial.color.set(getSelectedSkinColor());
}

function createNpcs() {
  world.npcObjects.forEach((npc) => world.scene.remove(npc.group));
  world.npcObjects = [];
  NPCS.forEach((data) => {
    const group = new THREE.Group();
    group.position.set(data.x, 0, data.z);
    const bodyColor = data.mascot ? '#f0822d' : data.color;
    if (data.mascot) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.55, 0.9), createMaterial(bodyColor, 0.64, 0.03));
      box.position.y = 1.35;
      box.castShadow = true;
      group.add(box);
      const face = createWallSign(':)', '#ffffff', '#111923', 0.82, 0.42);
      face.position.set(0, 1.55, 0.47);
      group.add(face);
    } else {
      const legs = new THREE.Mesh(new THREE.CapsuleGeometry(0.23, 0.78, 8, 12), createMaterial('#263344', 0.64, 0.03));
      legs.position.set(0, 0.65, 0);
      legs.castShadow = true;
      group.add(legs);
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.38, 0.85, 8, 16), createMaterial(bodyColor, 0.56, 0.02));
      body.position.set(0, 1.48, 0);
      body.castShadow = true;
      group.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.31, 18, 14), createMaterial('#d7a06e', 0.58, 0.02));
      head.position.set(0, 2.23, 0);
      head.castShadow = true;
      group.add(head);
      const hat = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.18, 0.58), createMaterial('#f7c14a', 0.52, 0.04));
      hat.position.set(0, 2.52, 0);
      hat.castShadow = true;
      group.add(hat);
    }
    const label = makeSpriteLabel(data.name, 3.0, '#eef7fb', 'rgba(5,10,18,0.82)');
    group.add(label);
    world.scene.add(group);
    world.npcObjects.push({ data, group, base: new THREE.Vector3(data.x, 0, data.z), walkTarget: null, autoTalked: false, wander: Math.random() * 10 });
  });
}

function setupLevel(index) {
  state.currentLevel = index;
  const level = LEVELS[index];
  dom.levelTitle.textContent = level.name;
  world.dynamicGroup.clear();
  world.pallets = [];
  world.zones = [];
  world.obstacleObjects = [];
  world.colliders = world.colliders.filter((c) => !c.dynamic);
  state.timeLeft = level.timeLimit;
  state.elapsed = 0;
  state.delivered = 0;
  state.damage = 0;
  state.resultShown = false;
  state.dialogueOpen = false;
  state.walkupCooldown = 18 + Math.random() * 12;
  dom.resultOverlay.classList.add('hidden');
  dom.pauseOverlay.classList.add('hidden');
  dom.dialoguePanel.classList.add('hidden');
  dom.objectiveHud.textContent = level.intro;
  resetPlayer();
  applyLighting(level.lighting);
  level.zones.forEach(createDropZone);
  level.pallets.forEach(createPallet);
  createLevelObstacles(level.obstacles);
  updateHud();
  setTimeout(() => showToast(level.intro), 500);
}

function applyLighting(type) {
  world.scene.fog.color.set(type === 'night' ? '#060a12' : '#09111b');
  world.scene.background.set(type === 'night' ? '#060a12' : '#09111b');
  world.warehouseGroup.traverse((obj) => {
    if (obj.isPointLight) obj.intensity = type === 'night' ? 1.15 : 0.75;
  });
}

function createDropZone(zone) {
  const group = new THREE.Group();
  group.position.set(zone.x, 0.06, zone.z);
  const color = new THREE.Color(zone.color);
  const circle = new THREE.Mesh(
    new THREE.CircleGeometry(4.5, 64),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.23, depthWrite: false })
  );
  circle.rotation.x = -Math.PI / 2;
  group.add(circle);
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(4.5, 0.08, 8, 80),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.82 })
  );
  ring.rotation.x = Math.PI / 2;
  group.add(ring);
  const beacon = new THREE.PointLight(zone.color, 0.55, 12, 2.2);
  beacon.position.set(0, 2.8, 0);
  group.add(beacon);
  const label = makeSpriteLabel(zone.label, 2.8, '#ffffff', zone.color);
  label.scale.set(5.8, 1.1, 1);
  group.add(label);
  world.dynamicGroup.add(group);
  world.zones.push({ ...zone, group });
}

function createPallet(palletData, index) {
  const group = new THREE.Group();
  group.position.set(palletData.x, 0, palletData.z);
  const wood = createMaterial('#9b6336', 0.8, 0.02);
  const base = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.22, 1.65), wood);
  base.position.y = 0.15;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);
  for (let i = 0; i < 4; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.08, 0.18), wood);
    slat.position.set(0, 0.34, -0.62 + i * 0.42);
    group.add(slat);
  }
  const boxMat = createMaterial(COLORS[palletData.key] || '#c88748', 0.65, 0.02);
  for (let i = 0; i < 6; i++) {
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.62, 0.7), boxMat);
    box.position.set(-0.68 + (i % 3) * 0.68, 0.74 + Math.floor(i / 3) * 0.58, -0.28 + (i % 2) * 0.55);
    box.castShadow = true;
    box.receiveShadow = true;
    group.add(box);
  }
  const label = makeSpriteLabel(palletData.label, 2.25, '#111923', '#ffffff');
  label.scale.set(3.8, 0.94, 1);
  group.add(label);
  const light = new THREE.PointLight(COLORS[palletData.key] || '#ffffff', 0.38, 7, 2.2);
  light.position.set(0, 2.0, 0);
  group.add(light);
  const pallet = { ...palletData, id: `pallet-${index}-${Date.now()}`, group, delivered: false, carried: false };
  group.userData.pallet = pallet;
  world.dynamicGroup.add(group);
  world.pallets.push(pallet);
}

function createLevelObstacles(types) {
  if (types.includes('cones')) {
    [[-6, 10], [8, 12], [-31, -2], [31, 6], [2, -14]].forEach(([x, z]) => createCone(x, z));
  }
  if (types.includes('carts')) {
    [[-4, -5], [13, -18], [-17, 17]].forEach(([x, z]) => createCart(x, z));
  }
  if (types.includes('spills')) {
    [[0, 2], [18, -4], [-13, -23]].forEach(([x, z]) => createSpill(x, z));
  }
  if (types.includes('barrels')) {
    [[29, -28], [-30, 21], [5, -28]].forEach(([x, z]) => createBarrel(x, z));
  }
  if (types.includes('raccoon')) createRaccoon(11, 8);
}

function addDynamicCollider(x, z, w, d, label) {
  world.colliders.push({ x, z, w, d, label, dynamic: true });
}

function createCone(x, z) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.0, 20), createMaterial('#f0822d', 0.58, 0.03));
  cone.position.y = 0.5;
  cone.castShadow = true;
  group.add(cone);
  const stripe = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.025, 6, 20), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
  stripe.position.y = 0.62;
  stripe.rotation.x = Math.PI / 2;
  group.add(stripe);
  world.dynamicGroup.add(group);
  world.obstacleObjects.push(group);
  addDynamicCollider(x, z, 1.1, 1.1, 'traffic cone');
}

function createCart(x, z) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  const basket = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.8, 1.2), createMaterial('#9aa7b2', 0.32, 0.42));
  basket.position.y = 0.78;
  basket.castShadow = true;
  group.add(basket);
  const handle = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.12, 0.12), createMaterial('#182332', 0.42, 0.22));
  handle.position.set(0, 1.25, -0.75);
  group.add(handle);
  const wheelMat = createMaterial('#0b0f14', 0.72, 0.06);
  for (const wx of [-0.75, 0.75]) for (const wz of [-0.45, 0.45]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.16, 12), wheelMat);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(wx, 0.23, wz);
    group.add(wheel);
  }
  world.dynamicGroup.add(group);
  addDynamicCollider(x, z, 2.3, 1.5, 'shopping cart');
}

function createSpill(x, z) {
  const group = new THREE.Group();
  group.position.set(x, 0.04, z);
  const spill = new THREE.Mesh(new THREE.CircleGeometry(2.8, 40), new THREE.MeshBasicMaterial({ color: '#55bbff', transparent: true, opacity: 0.38 }));
  spill.scale.set(1.35, 0.72, 1);
  spill.rotation.x = -Math.PI / 2;
  group.add(spill);
  const sign = makeSpriteLabel('SPILL', 1.2, '#111923', '#f7c14a');
  sign.scale.set(2.9, 0.78, 1);
  group.add(sign);
  world.dynamicGroup.add(group);
  group.userData.spill = { x, z, radius: 3.1 };
  world.obstacleObjects.push(group);
}

function createBarrel(x, z) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  for (let i = 0; i < 3; i++) {
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.2, 24), createMaterial(i % 2 ? '#3f5061' : '#f7c14a', 0.48, 0.14));
    barrel.position.set((i - 1) * 0.85, 0.6, i % 2 ? 0.25 : -0.2);
    barrel.castShadow = true;
    group.add(barrel);
  }
  world.dynamicGroup.add(group);
  addDynamicCollider(x, z, 2.7, 1.8, 'barrels');
}

function createRaccoon(x, z) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.38, 0.55, 8, 16), createMaterial('#5e6872', 0.68, 0.02));
  body.rotation.z = Math.PI / 2;
  body.position.y = 0.48;
  group.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), createMaterial('#707a84', 0.68, 0.02));
  head.position.set(0.55, 0.58, 0);
  group.add(head);
  const clipboard = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.5, 0.38), createMaterial('#d6bc83', 0.7, 0.02));
  clipboard.position.set(0.85, 0.78, 0.3);
  group.add(clipboard);
  const label = makeSpriteLabel('AUDITOR?', 1.6, '#111923', '#ffffff');
  label.scale.set(3.2, 0.82, 1);
  group.add(label);
  world.dynamicGroup.add(group);
  addDynamicCollider(x, z, 1.5, 1.3, 'raccoon auditor');
}

function resetPlayer() {
  world.player.position.set(0, 0, 38);
  world.player.yaw = Math.PI;
  world.player.speed = 0;
  world.player.carried = null;
  world.player.lastMoveSafe.copy(world.player.position);
  if (world.playerGroup) {
    world.playerGroup.position.copy(world.player.position);
    world.playerGroup.rotation.y = world.player.yaw;
  }
}

function startLevel(index = state.currentLevel) {
  if (!hasLevelUnlocked(index)) {
    showToast(`You need ${LEVELS[index].xpRequired} XP to unlock this shift.`);
    return;
  }
  audio.enable();
  initThree();
  showScreen('play');
  setupLevel(index);
  state.running = true;
  state.paused = false;
  dom.pauseOverlay.classList.add('hidden');
  updateHud();
}

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(world.clock.getDelta(), 0.05);
  update(dt);
  if (world.renderer && world.scene && world.camera) world.renderer.render(world.scene, world.camera);
}

function update(dt) {
  if (!world.renderer) return;
  const active = state.running && !state.paused && !state.dialogueOpen && !state.resultShown;
  if (active) {
    state.elapsed += dt;
    state.timeLeft -= dt;
    updatePlayer(dt);
    updateNpcs(dt);
    updateSpillEffects(dt);
    updateWalkup(dt);
    if (state.timeLeft <= 0) finishLevel(false, 'time');
  } else {
    updateNpcsIdle(dt);
  }
  updateCamera(dt);
  updateInteractionHint();
  audio.update(dt, world.player.speed, state.running, world.player.speed < -0.25);
}

function getControl(name) {
  if (name === 'forward') return input.keys.has('KeyW') || input.keys.has('ArrowUp') || input.touch.has('forward');
  if (name === 'back') return input.keys.has('KeyS') || input.keys.has('ArrowDown') || input.touch.has('brake');
  if (name === 'left') return input.keys.has('KeyA') || input.keys.has('ArrowLeft') || input.touch.has('left');
  if (name === 'right') return input.keys.has('KeyD') || input.keys.has('ArrowRight') || input.touch.has('right');
  return false;
}

function updatePlayer(dt) {
  const player = world.player;
  const speedLevel = getUpgradeLevel('speed');
  const handlingLevel = getUpgradeLevel('handling');
  const maxSpeed = (8.0 + speedLevel * 0.75) * (player.carried ? 0.82 : 1);
  const accel = 10.5 + speedLevel * 0.6;
  const reverseMax = -4.2;
  const turnRate = 1.85 + handlingLevel * 0.17;
  if (getControl('forward')) player.speed += accel * dt;
  if (getControl('back')) player.speed -= accel * 0.78 * dt;
  if (!getControl('forward') && !getControl('back')) player.speed = lerp(player.speed, 0, 2.2 * dt);
  player.speed = clamp(player.speed, reverseMax, maxSpeed);
  const steer = (getControl('left') ? 1 : 0) + (getControl('right') ? -1 : 0);
  if (Math.abs(player.speed) > 0.08 && steer !== 0) {
    const reverseSign = player.speed < 0 ? -1 : 1;
    player.yaw += steer * turnRate * dt * clamp(Math.abs(player.speed) / 4, 0.2, 1.35) * reverseSign;
  }
  const forward = new THREE.Vector3(Math.sin(player.yaw), 0, Math.cos(player.yaw));
  const candidate = player.position.clone().addScaledVector(forward, player.speed * dt);
  const collision = checkCollision(candidate);
  if (collision) {
    player.position.copy(player.lastMoveSafe);
    player.speed *= -0.18;
    const now = performance.now();
    if (now - player.lastCollision > 340) {
      player.lastCollision = now;
      const grip = getUpgradeLevel('grip');
      state.damage = clamp(state.damage + Math.max(1.5, 5.5 - grip * 1.1), 0, 100);
      audio.crash();
      showToast(`Bumped ${collision.label}. The safety poster sighed.`);
      if (state.damage >= 100) finishLevel(false, 'damage');
    }
  } else {
    player.position.copy(candidate);
    player.lastMoveSafe.copy(player.position);
  }
  world.playerGroup.position.copy(player.position);
  world.playerGroup.rotation.y = player.yaw;
  if (player.carried) updateCarriedPallet();
  updateHud();
}

function checkCollision(pos) {
  const radius = 1.55;
  if (pos.x < -34 || pos.x > 34 || pos.z < -50 || pos.z > 51) return { label: 'warehouse boundary' };
  for (const c of world.colliders) {
    const closestX = clamp(pos.x, c.x - c.w / 2, c.x + c.w / 2);
    const closestZ = clamp(pos.z, c.z - c.d / 2, c.z + c.d / 2);
    const dx = pos.x - closestX;
    const dz = pos.z - closestZ;
    if (dx * dx + dz * dz < radius * radius) return c;
  }
  return null;
}

function updateCarriedPallet() {
  const player = world.player;
  const forward = new THREE.Vector3(Math.sin(player.yaw), 0, Math.cos(player.yaw));
  const side = new THREE.Vector3(Math.cos(player.yaw), 0, -Math.sin(player.yaw));
  const pos = player.position.clone().addScaledVector(forward, 2.95).addScaledVector(side, 0);
  player.carried.group.position.set(pos.x, 0.25, pos.z);
  player.carried.group.rotation.y = player.yaw;
}

function updateSpillEffects(dt) {
  for (const obstacle of world.obstacleObjects) {
    if (!obstacle.userData.spill) continue;
    const spill = obstacle.userData.spill;
    const dx = world.player.position.x - spill.x;
    const dz = world.player.position.z - spill.z;
    if (dx * dx + dz * dz < spill.radius * spill.radius && Math.abs(world.player.speed) > 1) {
      world.player.yaw += 0.65 * dt * Math.sign(world.player.speed || 1);
      world.player.speed *= 0.995;
    }
  }
}

function pickupOrDrop() {
  if (!state.running || state.paused || state.resultShown) return;
  if (state.dialogueOpen) {
    closeDialogue();
    return;
  }
  audio.enable();
  if (world.player.carried) {
    attemptDrop();
  } else {
    attemptPickup();
  }
}

function attemptPickup() {
  const nearest = findNearestPallet();
  if (!nearest) {
    showToast('No pallet in fork range. Inch closer like you mean it.');
    return;
  }
  world.player.carried = nearest;
  nearest.carried = true;
  nearest.group.position.y = 0.25;
  audio.pick();
  const zone = world.zones.find((z) => z.key === nearest.key);
  dom.objectiveHud.textContent = `Carrying ${nearest.label}. Deliver to ${zone ? zone.label : 'the matching zone'}.`;
  showToast(`${nearest.label} pallet picked. Do not get emotionally attached.`);
}

function findNearestPallet() {
  const player = world.player;
  const forward = new THREE.Vector3(Math.sin(player.yaw), 0, Math.cos(player.yaw));
  let best = null;
  let bestScore = Infinity;
  for (const pallet of world.pallets) {
    if (pallet.delivered || pallet.carried) continue;
    const to = pallet.group.position.clone().sub(player.position);
    to.y = 0;
    const distance = to.length();
    const dot = distance > 0 ? to.normalize().dot(forward) : 1;
    if (distance < 4.3 && dot > -0.15 && distance < bestScore) {
      best = pallet;
      bestScore = distance;
    }
  }
  return best;
}

function attemptDrop() {
  const pallet = world.player.carried;
  const currentZone = world.zones.find((zone) => {
    const dx = pallet.group.position.x - zone.x;
    const dz = pallet.group.position.z - zone.z;
    return dx * dx + dz * dz < 4.8 * 4.8;
  });
  if (currentZone && currentZone.key === pallet.key) {
    pallet.delivered = true;
    pallet.carried = false;
    world.player.carried = null;
    state.delivered += 1;
    pallet.group.visible = false;
    audio.success();
    showToast(`${pallet.label} delivered to ${currentZone.label}. Chef's kiss, but industrial.`);
    dom.objectiveHud.textContent = state.delivered >= LEVELS[state.currentLevel].pallets.length ? 'All pallets delivered.' : 'Find the next pallet and keep the chain moving.';
    if (state.delivered >= LEVELS[state.currentLevel].pallets.length) finishLevel(true, 'complete');
  } else if (currentZone && currentZone.key !== pallet.key) {
    const grip = getUpgradeLevel('grip');
    state.damage = clamp(state.damage + Math.max(3, 10 - grip * 1.5), 0, 100);
    audio.drop();
    showToast(`Wrong zone. ${pallet.label} does not belong in ${currentZone.label}. Stuff happened.`);
    dom.objectiveHud.textContent = `Wrong zone. Take ${pallet.label} to the matching zone.`;
    updateHud();
    if (state.damage >= 100) finishLevel(false, 'damage');
  } else {
    pallet.carried = false;
    world.player.carried = null;
    audio.drop();
    showToast(`${pallet.label} set down. It looks disappointed, but workable.`);
    dom.objectiveHud.textContent = 'Pallet dropped. Pick it back up or deliver another one.';
  }
}

function finishLevel(success, reason) {
  if (state.resultShown) return;
  state.running = false;
  state.resultShown = true;
  state.paused = false;
  state.dialogueOpen = false;
  dom.dialoguePanel.classList.add('hidden');
  dom.pauseOverlay.classList.add('hidden');
  const level = LEVELS[state.currentLevel];
  let stars = 0;
  if (success) {
    const timeRatio = state.timeLeft / level.timeLimit;
    stars = state.damage < 12 && timeRatio > 0.33 ? 3 : state.damage < 40 && timeRatio > 0.12 ? 2 : 1;
    const oldStars = save.bestStars[state.currentLevel] || 0;
    const firstClear = oldStars === 0;
    if (stars > oldStars) save.bestStars[state.currentLevel] = stars;
    const coins = Math.round(level.rewardCoins * (0.72 + stars * 0.14));
    const xp = Math.round(level.rewardXp * (firstClear ? 1 : 0.35));
    save.coins += coins;
    save.xp += xp;
    persist();
    dom.resultEyebrow.textContent = 'Shift Complete';
    dom.resultHeading.textContent = stars === 3 ? 'Clean run. Stuff moved.' : stars === 2 ? 'Solid shift.' : 'Barely legal, but complete.';
    dom.starRow.textContent = '★ '.repeat(stars).trim() + ' ☆'.repeat(3 - stars);
    dom.resultText.textContent = getSuccessLine(stars);
    dom.rewardText.textContent = `+${coins} coins, +${xp} XP`;
    dom.nextLevelBtn.disabled = !LEVELS[state.currentLevel + 1] || !hasLevelUnlocked(state.currentLevel + 1);
    dom.nextLevelBtn.textContent = LEVELS[state.currentLevel + 1] ? 'Next Level' : 'All Prototype Levels Done';
    audio.success();
  } else {
    dom.resultEyebrow.textContent = 'Security Replay';
    dom.resultHeading.textContent = reason === 'damage' ? 'Forklift became a plot device.' : 'The clock won.';
    dom.starRow.textContent = '☆ ☆ ☆';
    dom.resultText.textContent = getFailLine(reason);
    dom.rewardText.textContent = 'No rewards. The pallet jack union is judging silently.';
    dom.nextLevelBtn.disabled = true;
    audio.crash();
  }
  dom.resultOverlay.classList.remove('hidden');
}

function getSuccessLine(stars) {
  if (stars === 3) return randPick([
    'Jada radioed, "Whoever trained you deserves a snack."',
    'Dock doors clear, pallets happy, mascot suspiciously quiet.',
    'That was smooth enough to make a safety manager smile. Briefly.'
  ]);
  if (stars === 2) return randPick([
    'A few bumps, but the freight moved. Stuff, Inc. calls that character development.',
    'The warehouse survived. Mostly. HR is choosing optimism.',
    'You delivered the goods and only lightly offended the concrete.'
  ]);
  return randPick([
    'You finished. The boxes are filing complaints, but you finished.',
    'A win is a win, even with tire marks shaped like regret.',
    'The last pallet made it in. Nobody ask about the first two turns.'
  ]);
}

function getFailLine(reason) {
  if (reason === 'damage') return randPick([
    'A pallet tipped in slow motion while Cal whispered, "I just fixed that."',
    'Boxes rained down like confetti, except the confetti had invoices.',
    'Stuffie the mascot stared through the replay. Somehow, that made it worse.'
  ]);
  return randPick([
    'The outbound truck left while your pallet was still having a journey.',
    'The store manager dramatically fainted beside an empty shelf.',
    'A customer somewhere looked at an out-of-stock sign and played a tiny violin.'
  ]);
}

function updateHud() {
  const level = LEVELS[state.currentLevel];
  dom.timeHud.textContent = formatTime(state.timeLeft);
  dom.deliveredHud.textContent = `${state.delivered}/${level.pallets.length}`;
  dom.damageHud.textContent = `${Math.round(state.damage)}%`;
  dom.coinsHud.textContent = save.coins;
  dom.xpHud.textContent = save.xp;
  dom.cameraHud.textContent = ['Chase', 'Driver', 'Wide'][state.cameraMode] || 'Chase';
}

function updateCamera(dt) {
  if (!world.playerGroup || !world.camera) return;
  const player = world.player;
  const forward = new THREE.Vector3(Math.sin(player.yaw), 0, Math.cos(player.yaw));
  const right = new THREE.Vector3(Math.cos(player.yaw), 0, -Math.sin(player.yaw));
  let desired;
  let look;
  if (state.cameraMode === 1) {
    desired = player.position.clone().addScaledVector(forward, -0.2).addScaledVector(right, 0.35);
    desired.y = 2.65;
    look = player.position.clone().addScaledVector(forward, 10);
    look.y = 1.6;
  } else if (state.cameraMode === 2) {
    desired = player.position.clone().addScaledVector(forward, -13).addScaledVector(right, 6);
    desired.y = 10.5;
    look = player.position.clone().addScaledVector(forward, 5);
    look.y = 1.2;
  } else {
    desired = player.position.clone().addScaledVector(forward, -9.5);
    desired.y = 5.8;
    look = player.position.clone().addScaledVector(forward, 5.5);
    look.y = 1.25;
  }
  world.camera.position.lerp(desired, 1 - Math.pow(0.001, dt));
  world.camera.lookAt(look);
}

function updateNpcs(dt) {
  for (const npc of world.npcObjects) {
    const pos = npc.group.position;
    if (npc.walkTarget) {
      const to = npc.walkTarget.clone().sub(pos);
      to.y = 0;
      const dist = to.length();
      if (dist > 0.15) {
        to.normalize();
        pos.addScaledVector(to, dt * 2.2);
        npc.group.rotation.y = Math.atan2(to.x, to.z);
      } else {
        npc.walkTarget = null;
      }
    } else {
      npc.wander += dt;
      npc.group.position.x = npc.base.x + Math.sin(npc.wander * 0.5) * 0.45;
      npc.group.position.z = npc.base.z + Math.cos(npc.wander * 0.4) * 0.35;
    }
    const dx = pos.x - world.player.position.x;
    const dz = pos.z - world.player.position.z;
    if (npc.walkTarget === null && npc.autoTalked && dx * dx + dz * dz < 13 && Math.abs(world.player.speed) < 1.1 && !state.dialogueOpen) {
      npc.autoTalked = false;
      openDialogue(npc, true);
      break;
    }
  }
}

function updateNpcsIdle(dt) {
  for (const npc of world.npcObjects) {
    npc.wander += dt;
    if (!npc.walkTarget) {
      npc.group.position.x = npc.base.x + Math.sin(npc.wander * 0.45) * 0.18;
      npc.group.position.z = npc.base.z + Math.cos(npc.wander * 0.38) * 0.18;
    }
  }
}

function updateWalkup(dt) {
  state.walkupCooldown -= dt;
  if (state.walkupCooldown > 0 || state.dialogueOpen || !state.running) return;
  state.walkupCooldown = 34 + Math.random() * 32;
  if (Math.random() > 0.58) return;
  const npc = randPick(world.npcObjects.filter((n) => !n.data.mascot));
  if (!npc) return;
  const forward = new THREE.Vector3(Math.sin(world.player.yaw), 0, Math.cos(world.player.yaw));
  const side = new THREE.Vector3(Math.cos(world.player.yaw), 0, -Math.sin(world.player.yaw));
  npc.walkTarget = world.player.position.clone().addScaledVector(forward, 5).addScaledVector(side, Math.random() > 0.5 ? 3 : -3);
  npc.autoTalked = true;
  showToast(`${npc.data.name} is walking over. This is either helpful or gossip.`);
}

function updateInteractionHint() {
  if (!state.running || state.paused || state.resultShown || state.dialogueOpen) {
    dom.interactionHint.classList.add('hidden');
    state.nearestNpc = null;
    return;
  }
  let nearest = null;
  let best = Infinity;
  for (const npc of world.npcObjects) {
    const dx = npc.group.position.x - world.player.position.x;
    const dz = npc.group.position.z - world.player.position.z;
    const d = Math.sqrt(dx * dx + dz * dz);
    if (d < 5.2 && d < best) {
      nearest = npc;
      best = d;
    }
  }
  state.nearestNpc = nearest;
  if (nearest) {
    dom.interactionHint.textContent = `Press F to talk to ${nearest.data.name}`;
    dom.interactionHint.classList.remove('hidden');
  } else {
    dom.interactionHint.classList.add('hidden');
  }
}

function interactNpc() {
  if (state.dialogueOpen) {
    closeDialogue();
    return;
  }
  if (!state.nearestNpc) {
    showToast('Nobody close enough to talk. The racks remain emotionally unavailable.');
    return;
  }
  audio.enable();
  openDialogue(state.nearestNpc, false);
}

function openDialogue(npc, walkup = false) {
  if (!npc) return;
  state.dialogueOpen = true;
  state.activeNpc = npc;
  world.player.speed = 0;
  dom.speakerAvatar.textContent = npc.data.initials;
  dom.speakerName.textContent = npc.data.name;
  dom.speakerRole.textContent = npc.data.role;
  dom.dialogueText.textContent = walkup ? randPick(npc.data.greetings) : randPick(npc.data.greetings);
  dom.dialogueChoices.innerHTML = '';
  const choices = [...npc.data.choices];
  choices.push({ label: 'Back to work', reply: 'Fair. The freight waits for no banter.', closeAfter: true });
  choices.forEach((choice) => {
    const btn = document.createElement('button');
    btn.textContent = choice.label;
    btn.addEventListener('click', () => {
      audio.dialogue();
      if (choice.closeAfter) {
        closeDialogue();
        return;
      }
      dom.dialogueText.textContent = choice.reply;
      dom.dialogueChoices.innerHTML = '';
      const done = document.createElement('button');
      done.textContent = 'Nice. Back to work.';
      done.addEventListener('click', closeDialogue);
      dom.dialogueChoices.appendChild(done);
    });
    dom.dialogueChoices.appendChild(btn);
  });
  dom.dialoguePanel.classList.remove('hidden');
  audio.dialogue();
}

function closeDialogue() {
  state.dialogueOpen = false;
  state.activeNpc = null;
  dom.dialoguePanel.classList.add('hidden');
}

function showToast(message, duration = 2600) {
  dom.centerToast.textContent = message;
  dom.centerToast.classList.remove('hidden');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => dom.centerToast.classList.add('hidden'), duration);
}

function togglePause() {
  if (!state.running || state.resultShown) return;
  state.paused = !state.paused;
  dom.pauseOverlay.classList.toggle('hidden', !state.paused);
}

function resume() {
  state.paused = false;
  dom.pauseOverlay.classList.add('hidden');
}

function cycleCamera() {
  state.cameraMode = (state.cameraMode + 1) % 3;
  updateHud();
  showToast(`Camera: ${['Chase', 'Driver', 'Wide'][state.cameraMode]}`);
}

function honk() {
  audio.enable();
  audio.horn();
  if (state.nearestNpc?.data.id === 'stuffie') {
    showToast('Stuffie did not blink. You are almost sure.');
  } else {
    showToast('Honk. Professionalism briefly left the warehouse.');
  }
}

function bindEvents() {
  dom.navHome.addEventListener('click', () => showScreen('home'));
  dom.navLevels.addEventListener('click', () => { renderLevels(); showScreen('levels'); });
  dom.navGarage.addEventListener('click', () => { renderGarage(); showScreen('garage'); });
  dom.navPlay.addEventListener('click', () => startLevel(state.currentLevel));
  dom.startShiftBtn.addEventListener('click', () => startLevel(state.currentLevel));
  dom.chooseLevelBtn.addEventListener('click', () => { renderLevels(); showScreen('levels'); });
  dom.soundBtn.addEventListener('click', () => audio.enable());
  dom.profileBtn.addEventListener('click', () => {
    dom.profileNameInput.value = save.profileName || '';
    dom.profileDialog.showModal();
  });
  dom.saveProfileBtn.addEventListener('click', (event) => {
    event.preventDefault();
    save.profileName = dom.profileNameInput.value.trim() || 'Guest Operator';
    persist();
    dom.profileDialog.close();
    showToast(`Welcome, ${save.profileName}. Try not to sign any pallets.`);
  });
  dom.clearSaveBtn.addEventListener('click', () => {
    if (!confirm('Clear local progress for this browser?')) return;
    localStorage.removeItem(SAVE_KEY);
    save = loadSave();
    persist();
    dom.profileDialog.close();
    showToast('Local save cleared. Fresh clipboard, fresh chaos.');
  });
  dom.pauseBtn.addEventListener('click', togglePause);
  dom.resumeBtn.addEventListener('click', resume);
  dom.pauseMenuBtn.addEventListener('click', () => { state.running = false; showScreen('home'); });
  dom.resetBtn.addEventListener('click', () => startLevel(state.currentLevel));
  dom.menuBtn.addEventListener('click', () => { state.running = false; showScreen('home'); });
  dom.cameraBtn.addEventListener('click', cycleCamera);
  dom.retryLevelBtn.addEventListener('click', () => startLevel(state.currentLevel));
  dom.backToMenuBtn.addEventListener('click', () => { state.running = false; showScreen('home'); });
  dom.nextLevelBtn.addEventListener('click', () => {
    const next = state.currentLevel + 1;
    if (LEVELS[next] && hasLevelUnlocked(next)) startLevel(next);
  });
  dom.touchAction.addEventListener('click', pickupOrDrop);
  dom.touchTalk.addEventListener('click', interactNpc);

  document.querySelectorAll('[data-touch]').forEach((button) => {
    const value = button.dataset.touch;
    const start = (event) => { event.preventDefault(); input.touch.add(value); };
    const end = (event) => { event.preventDefault(); input.touch.delete(value); };
    button.addEventListener('pointerdown', start);
    button.addEventListener('pointerup', end);
    button.addEventListener('pointercancel', end);
    button.addEventListener('pointerleave', end);
  });

  window.addEventListener('keydown', (event) => {
    if (event.repeat && !['Space', 'KeyE', 'KeyF', 'KeyC', 'KeyH', 'Escape'].includes(event.code)) return;
    input.keys.add(event.code);
    if (['Space', 'KeyE'].includes(event.code)) { event.preventDefault(); pickupOrDrop(); }
    if (event.code === 'KeyF') { event.preventDefault(); interactNpc(); }
    if (event.code === 'KeyC') cycleCamera();
    if (event.code === 'KeyH') honk();
    if (event.code === 'Escape') {
      if (state.dialogueOpen) closeDialogue();
      else togglePause();
    }
  });
  window.addEventListener('keyup', (event) => input.keys.delete(event.code));
}

bindEvents();
renderLevels();
renderGarage();
updateProfileUi();
showScreen('home');

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js').catch((error) => console.warn('Service worker registration failed', error));
}
