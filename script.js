// =========================================================================
// --- BASE DE DONNÉES DE LA FERME (140 Mots du Jardinage sur 7 Niveaux) ---
// =========================================================================
const farmData = [
    // NIVEAU 1 : Les Animaux de la Ferme (20 mots)
    { en: "Cow", fr: "Vache", emoji: "🐄", level: 1 },
    { en: "Horse", fr: "Cheval", emoji: "🐎", level: 1 },
    { en: "Pig", fr: "Cochon", emoji: "🐖", level: 1 },
    { en: "Sheep", fr: "Mouton", emoji: "🐑", level: 1 },
    { en: "Chicken", fr: "Poulet / Poule", emoji: "🐓", level: 1 },
    { en: "Rooster", fr: "Coq", emoji: "🐓", level: 1 },
    { en: "Duck", fr: "Canard", emoji: "🦆", level: 1 },
    { en: "Goat", fr: "Chèvre", emoji: "🐐", level: 1 },
    { en: "Donkey", fr: "Âne", emoji: "🫏", level: 1 },
    { en: "Goose", fr: "Oie", emoji: "🪿", level: 1 },
    { en: "Turkey", fr: "Dindon / Dinde", emoji: "🦃", level: 1 },
    { en: "Rabbit", fr: "Lapin", emoji: "🐇", level: 1 },
    { en: "Bull", fr: "Taureau", emoji: "🐂", level: 1 },
    { en: "Calf", fr: "Veau", emoji: "🐄", level: 1 },
    { en: "Lamb", fr: "Agneau", emoji: "🐑", level: 1 },
    { en: "Piglet", fr: "Porcelet", emoji: "🐖", level: 1 },
    { en: "Chick", fr: "Poussin", emoji: "🐥", level: 1 },
    { en: "Foal", fr: "Poulin", emoji: "🐎", level: 1 },
    { en: "Flock", fr: "Troupeau (Moutons / Oiseaux)", emoji: "👥", level: 1 },
    { en: "Herd", fr: "Troupeau (Grands animaux)", emoji: "👥", level: 1 },

    // NIVEAU 2 : Outils & Équipements de Base (20 mots)
    { en: "Shovel", fr: "Pelle", emoji: "🛠️", level: 2 },
    { en: "Rake", fr: "Râteau", emoji: "🧹", level: 2 },
    { en: "Hoe", fr: "Binette", emoji: "⛏️", level: 2 },
    { en: "Pitchfork", fr: "Fourche", emoji: "🔱", level: 2 },
    { en: "Wheelbarrow", fr: "Brouette", emoji: "🛒", level: 2 },
    { en: "Bucket", fr: "Seau", emoji: "🪣", level: 2 },
    { en: "Hose", fr: "Tuyau d'arrosage", emoji: "🐍", level: 2 },
    { en: "Pruner", fr: "Sécateur", emoji: "✂️", level: 2 },
    { en: "Axe", fr: "Hache", emoji: "🪓", level: 2 },
    { en: "Sickle", fr: "Faucille", emoji: "🔪", level: 2 },
    { en: "Scythe", fr: "Faux", emoji: "🪚", level: 2 },
    { en: "Rope", fr: "Corde", emoji: "🪢", level: 2 },
    { en: "Ladder", fr: "Échelle", emoji: "🪜", level: 2 },
    { en: "Boots", fr: "Bottes de pluie", emoji: "🥾", level: 2 },
    { en: "Gloves", fr: "Gants de travail", emoji: "🧤", level: 2 },
    { en: "Fence", fr: "Clôture", emoji: "🚧", level: 2 },
    { en: "Gate", fr: "Barrière", emoji: "🚪", level: 2 },
    { en: "Wire", fr: "Fil de fer / Clôture électrique", emoji: "🧵", level: 2 },
    { en: "Net", fr: "Filet de protection", emoji: "🕸️", level: 2 },
    { en: "Shears", fr: "Cisailles", emoji: "✂️", level: 2 },

    // NIVEAU 3 : Les Véhicules & Machines Agricoles (20 mots)
    { en: "Tractor", fr: "Tracteur", emoji: "🚜", level: 3 },
    { en: "Plow", fr: "Charrue", emoji: "🚜", level: 3 },
    { en: "Harvester", fr: "Moissonneuse", emoji: "🚜", level: 3 },
    { en: "Trailer", fr: "Remorque", emoji: "🚛", level: 3 },
    { en: "Mower", fr: "Tondeuse / Faucheuse", emoji: "🚜", level: 3 },
    { en: "Seeder", fr: "Semoir", emoji: "⚙️", level: 3 },
    { en: "Sprayer", fr: "Pulvérisateur", emoji: "💨", level: 3 },
    { en: "Baler", fr: "Presse à balles (Foin)", emoji: "📦", level: 3 },
    { en: "Combine", fr: "Moissonneuse-batteuse", emoji: "🚜", level: 3 },
    { en: "Engine", fr: "Moteur", emoji: "⚙️", level: 3 },
    { en: "Fuel", fr: "Carburant", emoji: "⛽", level: 3 },
    { en: "Tank", fr: "Citerne / Réservoir", emoji: "🛢️", level: 3 },
    { en: "Drone", fr: "Drone agricole", emoji: "🛸", level: 3 },
    { en: "Blade", fr: "Lame", emoji: "➖", level: 3 },
    { en: "Generator", fr: "Générateur", emoji: "⚡", level: 3 },
    { en: "Pump", fr: "Pompe hydraulique", emoji: "🚰", level: 3 },
    { en: "Conveyor", fr: "Tapis roulant", emoji: "🛣️", level: 3 },
    { en: "Mill", fr: "Moulin mécanique", emoji: "🏭", level: 3 },
    { en: "Loader", fr: "Chargeur frontal", emoji: "🚜", level: 3 },
    { en: "Spreader", fr: "Épandeur", emoji: "🚜", level: 3 },

    // NIVEAU 4 : Les Cultures, Fruits & Légumes (20 mots)
    { en: "Wheat", fr: "Blé", emoji: "🌾", level: 4 },
    { en: "Corn", fr: "Maïs", emoji: "🌽", level: 4 },
    { en: "Barley", fr: "Orge", emoji: "🌾", level: 4 },
    { en: "Oats", fr: "Avoine", emoji: "🌾", level: 4 },
    { en: "Hay", fr: "Foin", emoji: "🌾", level: 4 },
    { en: "Straw", fr: "Paille", emoji: "🌾", level: 4 },
    { en: "Grain", fr: "Grain / Céréale", emoji: "🥣", level: 4 },
    { en: "Crop", fr: "Culture / Récolte sur pied", emoji: "🌱", level: 4 },
    { en: "Seed", fr: "Graine", emoji: "🌰", level: 4 },
    { en: "Fruit", fr: "Fruit", emoji: "🍎", level: 4 },
    { en: "Vegetable", fr: "Légume", emoji: "🥦", level: 4 },
    { en: "Potato", fr: "Pomme de terre", emoji: "🥔", level: 4 },
    { en: "Alfalfa", fr: "Luzerne", emoji: "🌿", level: 4 },
    { en: "Sunflowers", fr: "Tournesols", emoji: "🌻", level: 4 },
    { en: "Root", fr: "Racine", emoji: "🪵", level: 4 },
    { en: "Sprout", fr: "Jeune pousse", emoji: "🌱", level: 4 },
    { en: "Harvest", fr: "Récolte (Action / Résultat)", emoji: "🧺", level: 4 },
    { en: "Yield", fr: "Rendement agricole", emoji: "📊", level: 4 },
    { en: "Pod", fr: "Gousse / Cosse", emoji: "🫛", level: 4 },
    { en: "Biomass", fr: "Biomasse", emoji: "🍂", level: 4 },

    // NIVEAU 5 : Les Infrastructures, Bâtiments & Lieux (20 mots)
    { en: "Barn", fr: "Grange", emoji: "🏚️", level: 5 },
    { en: "Stable", fr: "Écurie", emoji: "🏠", level: 5 },
    { en: "Coop", fr: "Poulailler", emoji: "🏠", level: 5 },
    { en: "Greenhouse", fr: "Serre", emoji: "🏚️", level: 5 },
    { en: "Silo", fr: "Silo", emoji: "🛢️", level: 5 },
    { en: "Field", fr: "Champ", emoji: "🌱", level: 5 },
    { en: "Meadow", fr: "Prairie / Pré", emoji: "🌿", level: 5 },
    { en: "Pasture", fr: "Pâturage", emoji: "🍀", level: 5 },
    { en: "Orchard", fr: "Verger", emoji: "🍎", level: 5 },
    { en: "Shed", fr: "Hangar / Abri", emoji: "🏚️", level: 5 },
    { en: "Sty", fr: "Porcherie", emoji: "🏠", level: 5 },
    { en: "Pen", fr: "Enclos / Parc à bétail", emoji: "🧱", level: 5 },
    { en: "Mill", fr: "Moulin", emoji: "🌾", level: 5 },
    { en: "Well", fr: "Puits", emoji: "🚰", level: 5 },
    { en: "Farmhouse", fr: "Maison de ferme", emoji: "🏡", level: 5 },
    { en: "Yard", fr: "Cour", emoji: "🔲", level: 5 },
    { en: "Granary", fr: "Grenier à grain", emoji: "📄", level: 5 },
    { en: "Vineyard", fr: "Vigne / Vignoble", emoji: "🍇", level: 5 },
    { en: "Trough", fr: "Auge / Mangeoire", emoji: "📥", level: 5 },
    { en: "Paddock", fr: "Paddock", emoji: "🧱", level: 5 },

    // NIVEAU 6 : Nature, Sols & Météo Agricole (20 mots)
    { en: "Soil", fr: "Sol / Terre arable", emoji: "🟫", level: 6 },
    { en: "Mud", fr: "Boue", emoji: "💩", level: 6 },
    { en: "Clay", fr: "Argile", emoji: "🧱", level: 6 },
    { en: "Fertilizer", fr: "Engrais", emoji: "🧪", level: 6 },
    { en: "Compost", fr: "Compost", emoji: "♻️", level: 6 },
    { en: "Manure", fr: "Fumier", emoji: "💩", level: 6 },
    { en: "Sun", fr: "Soleil", emoji: "☀️", level: 6 },
    { en: "Rain", fr: "Pluie", emoji: "🌧️", level: 6 },
    { en: "Drought", fr: "Sécheresse", emoji: "🏜️", level: 6 },
    { en: "Frost", fr: "Givre / Gel", emoji: "❄️", level: 6 },
    { en: "Climate", fr: "Climat", emoji: "🌍", level: 6 },
    { en: "Drainage", fr: "Drainage du sol", emoji: "🚰", level: 6 },
    { en: "Moisture", fr: "Humidité du sol", emoji: "💧", level: 6 },
    { en: "Biome", fr: "Biome / Écosystème local", emoji: "🌍", level: 6 },
    { en: "Irrigation", fr: "Irrigation", emoji: "💦", level: 6 },
    { en: "Stream", fr: "Ruisseau", emoji: "🏞️", level: 6 },
    { en: "Worm", fr: "Ver de terre", emoji: "🪱", level: 6 },
    { en: "Pest", fr: "Parasite / Ravageur", emoji: "🪲", level: 6 },
    { en: "Biodiversity", fr: "Biodiversité", emoji: "🌳", level: 6 },
    { en: "Weather", fr: "Météo", emoji: "🌦️", level: 6 },

    // NIVEAU 7 : Agro-Technologie & Concepts Avancés (20 mots)
    { en: "Permaculture", fr: "Permaculture", emoji: "🔄", level: 7 },
    { en: "Hydroponics", fr: "Hydroponie", emoji: "🧪", level: 7 },
    { en: "Automation", fr: "Automatisation", emoji: "🤖", level: 7 },
    { en: "Sensor", fr: "Capteur", emoji: "👁️", level: 7 },
    { en: "Breeding", fr: "Élevage / Sélection", emoji: "🧬", level: 7 },
    { en: "Organic", fr: "Biologique / Bio", emoji: "🍏", level: 7 },
    { en: "Hybrid", fr: "Hybride", emoji: "🧬", level: 7 },
    { en: "Incubation", fr: "Incubation", emoji: "🥚", level: 7 },
    { en: "Livestock", fr: "Bétail", emoji: "🐄", level: 7 },
    { en: "Fodder", fr: "Fourrage", emoji: "🌾", level: 7 },
    { en: "Silage", fr: "Ensilage", emoji: "🛢️", level: 7 },
    { en: "Agronomy", fr: "Agronomie", emoji: "🔬", level: 7 },
    { en: "Ecology", fr: "Écologie", emoji: "🌍", level: 7 },
    { en: "Sustainable", fr: "Durable", emoji: "⏳", level: 7 },
    { en: "Crop rotation", fr: "Rotation des cultures", emoji: "🔄", level: 7 },
    { en: "Drone mapping", fr: "Cartographie par drone", emoji: "🗺️", level: 7 },
    { en: "Smart grid", fr: "Réseau intelligent", emoji: "🌐", level: 7 },
    { en: "Cultivation", fr: "Culture / Labour", emoji: "🚜", level: 7 },
    { en: "Nutrient", fr: "Nutriment", emoji: "🧪", level: 7 },
    { en: "Microclimate", fr: "Microclimat", emoji: "🌱", level: 7 }
];

// --- ÉTATS GÉNÉRAUX & STATISTIQUES ---
let currentStreak = 0, maxStreak = 0, totalPoints = 0;
let highScores = { quiz: 0, speak: 0, timeattack: 0 };
let favoriteComponents = [];
let errorHistory = []; 
let unlockedBadges = []; 
let audioSpeed = 1.0;
let filterOnlyFavs = false;
let searchDirection = 'EN_FR';
let globalAudioCtx = null; 
let selectedVocabularyLevel = 1; 

// --- CONFIGURATION DES BADGES COGNITIFS ---
const badgesDatabase = [
    { id: "first_perfect", title: "Récolte Pure ! 🎯", desc: "Un perfect de 10/10 en audit d'écosystème. Zéro flétrissement.", icon: "🍃", color: "bg-amber-500 shadow-[0_4px_10px_rgba(245,158,11,0.4)]" },
    { id: "streak_15", title: "Super-Racine ! 🔥", desc: "Série légendaire de 15 éco-diagnostics d'affilée sans front stérile.", icon: "🔥", color: "bg-red-500 shadow-[0_4px_10px_rgba(239,68,68,0.4)]" },
    { id: "time_20", title: "Agro-Hacker d'Élite 🕒", desc: "20 noeuds stabilisés en mode Alerte Stress Hydrique !", icon: "🚀", color: "bg-cyan-500 shadow-[0_4px_10px_rgba(0,255,102,0.4)]" },
    { id: "polyglotte", title: "Maître Permaculteur 🦾", desc: "Tu as ouvert l'accès aux protocoles globaux et à l'agro-tech du niveau 7.", icon: "🔑", color: "bg-purple-500 shadow-[0_4px_10px_rgba(168,85,247,0.4)]" }
];

function getNextExerciseWord() {
    const currentLevelWords = farmData.filter(f => f.level === parseInt(selectedVocabularyLevel));
    const currentLevelErrors = errorHistory.filter(err => err.level === parseInt(selectedVocabularyLevel));
    if (currentLevelErrors.length > 0 && Math.random() < 0.35) {
        return currentLevelErrors[Math.floor(Math.random() * currentLevelErrors.length)];
    }
    return currentLevelWords[Math.floor(Math.random() * currentLevelWords.length)];
}

function checkAndUnlockBadge(badgeId) {
    if (!unlockedBadges.includes(badgeId)) {
        unlockedBadges.push(badgeId);
        localStorage.setItem('oe_unlocked_badges_farm', JSON.stringify(unlockedBadges));
        triggerConfetti();
        if(typeof renderBadgesUI === 'function') renderBadgesUI();
    }
}

// --- MODULE INJECTÉ : GESTION INTERACTIVE DU DARK MODE ---
function toggleDarkMode() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        if (icon) icon.className = "fa-solid fa-seedling text-brandOrange";
    } else {
        html.classList.add('dark');
        if (icon) icon.className = "fa-solid fa-seedling text-brandGreen";
    }
}

// --- MODULE AUDIO SYNC ---
let preferredVoice = null;
function initVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    let bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Neural') || voice.name.includes('Premium')));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && !voice.name.includes('Desktop'));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en'));
    if (bestVoice) preferredVoice = bestVoice;
}
if ('speechSynthesis' in window) {
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = initVoices;
    initVoices();
}

function setAudioSpeed(speed) {
    audioSpeed = speed;
    const btnNormal = document.getElementById('speed-normal');
    const btnSlow = document.getElementById('speed-slow');
    if (btnNormal && btnSlow) {
        if (speed === 1.0) {
            btnNormal.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg font-black shadow-sm border border-brandGreen";
            btnSlow.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg flex items-center gap-1 hover:bg-gray-800 font-bold border border-white/10";
        } else {
            btnNormal.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg font-bold hover:bg-gray-800 border border-white/10";
            btnSlow.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg flex items-center gap-1 font-black shadow-sm border border-brandGreen";
        }
    }
}

function playAudio(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = audioSpeed;
        if (!preferredVoice) initVoices();
        if (preferredVoice) utterance.voice = preferredVoice;
        window.speechSynthesis.speak(utterance);
    } else {
        const encodedText = encodeURIComponent(text.toLowerCase());
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
        const audio = new Audio(audioUrl);
        audio.playbackRate = audioSpeed;
        audio.play().catch(e => console.log("Audio failure:", e));
    }
}

function playSoundEffect(type) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    if (!globalAudioCtx) globalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (globalAudioCtx.state === 'suspended') globalAudioCtx.resume();
    const osc = globalAudioCtx.createOscillator();
    const gain = globalAudioCtx.createGain();
    osc.connect(gain); gain.connect(globalAudioCtx.destination);
    if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, globalAudioCtx.currentTime); 
        osc.frequency.setValueAtTime(880.00, globalAudioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.3);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.3);
    } else if (type === 'fail') {
        osc.frequency.setValueAtTime(220.00, globalAudioCtx.currentTime);
        osc.frequency.setValueAtTime(130.81, globalAudioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.12, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.4);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.4);
    }
}

function triggerConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#FF6600', '#00FF66', '#6C5CE7', '#FFD166'][Math.floor(Math.random() * 4)];
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.5})`;
        confetti.style.animationDelay = Math.random() * 1.2 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// --- HISTORIQUE DES FAUTES ---
function registerError(compObj) {
    if (!errorHistory.some(f => f.en === compObj.en)) {
        errorHistory.push(compObj);
        localStorage.setItem('oe_error_history_farm', JSON.stringify(errorHistory));
    }
}
function removeError(englishName) {
    errorHistory = errorHistory.filter(f => f.en !== englishName);
    localStorage.setItem('oe_error_history_farm', JSON.stringify(errorHistory));
}

function getUserPlayerLevel() {
    return Math.floor(totalPoints / 150) + 1;
}

// --- TITRES ET CARRIÈRE ---
function updateLevelAndTitle() {
    const pLevel = getUserPlayerLevel();
    const levelEl = document.getElementById('user-level');
    const titleEl = document.getElementById('user-title');
    if (levelEl) levelEl.innerText = pLevel;

    let title = "Noob du Sécateur 🪓";
    if (pLevel >= 3) title = "Ouvrier des Serres Urbaines 🫗";
    if (pLevel >= 6) title = "Hacker de Chlorophylle 🌿";
    if (pLevel >= 5) checkAndUnlockBadge("polyglotte"); 
    if (pLevel >= 9) title = "Ingénieur de l'Écosystème 🧬";
    if (pLevel >= 12) title = "Architecte du Sol Vivant 🟫";
    if (pLevel >= 15) title = "Dieu de la Permaculture G.O.A.T 🌍";

    if (titleEl) titleEl.innerText = title;
    if (typeof updateLevelLockUI === 'function') updateLevelLockUI();
}

function resetStats() {
    if (confirm("Confirmer la purge complète de l'EEPROM et l'annulation de tes segments d'apprentissage Agricoles ?")) {
        const keysToRemove = ['oe_total_points_farm', 'oe_high_quiz_farm', 'oe_high_speak_farm', 'oe_high_timeattack_farm', 'oe_max_streak_farm', 'oe_fav_farm', 'oe_error_history_farm', 'oe_unlocked_badges_farm'];
        keysToRemove.forEach(key => localStorage.removeItem(key));
        totalPoints = 0; highScores = { quiz: 0, speak: 0, timeattack: 0 }; maxStreak = 0; currentStreak = 0; errorHistory = []; unlockedBadges = []; favoriteComponents = [];
        document.getElementById('total-points').innerText = totalPoints;
        document.getElementById('streak-count').innerText = currentStreak;
        document.getElementById('stat-high-quiz').innerText = 0;
        document.getElementById('stat-high-speak').innerText = 0;
        document.getElementById('stat-high-timeattack').innerText = 0;
        document.getElementById('stat-max-streak').innerText = 0;
        updateLevelAndTitle();
        if (typeof renderDict === 'function') renderDict();
        if (typeof updateFlashcard === 'function') updateFlashcard();
        if (typeof renderBadgesUI === 'function') renderBadgesUI();
        if (typeof renderErrorHistory === 'function') renderErrorHistory();
        alert("Matrice moléculaire réinitialisée !");
    }
}

function saveStats() {
    localStorage.setItem('oe_total_points_farm', totalPoints);
    localStorage.setItem('oe_high_quiz_farm', highScores.quiz);
    localStorage.setItem('oe_high_speak_farm', highScores.speak); 
    localStorage.setItem('oe_high_timeattack_farm', highScores.timeattack);
    localStorage.setItem('oe_max_streak_farm', maxStreak);
}

function loadStats() {
    totalPoints = parseInt(localStorage.getItem('oe_total_points_farm')) || 0;
    highScores.quiz = parseInt(localStorage.getItem('oe_high_quiz_farm')) || 0;
    highScores.speak = parseInt(localStorage.getItem('oe_high_speak_farm')) || 0; 
    highScores.timeattack = parseInt(localStorage.getItem('oe_high_timeattack_farm')) || 0;
    maxStreak = parseInt(localStorage.getItem('oe_max_streak_farm')) || 0;
    favoriteComponents = JSON.parse(localStorage.getItem('oe_fav_farm')) || [];
    errorHistory = JSON.parse(localStorage.getItem('oe_error_history_farm')) || [];
    unlockedBadges = JSON.parse(localStorage.getItem('oe_unlocked_badges_farm')) || [];
    
    document.documentElement.classList.add('dark');
    
    const totalPointsEl = document.getElementById('total-points');
    if (totalPointsEl) totalPointsEl.innerText = totalPoints;
    updateLevelAndTitle();
}