const navButtons = document.querySelectorAll('.nav-button');
const recordList = document.getElementById('record-list');
const statusMessage = document.getElementById('status-message');
const sectionTitle = document.getElementById('section-title');
const sectionDescription = document.getElementById('section-description');
const listTitle = document.getElementById('list-title');
const refreshButton = document.getElementById('refresh-button');


// Image files included with the project. These names are used to match database
// records to the correct local image without requiring image URLs in MySQL.
const imageFiles = {
    "heroes": [
        "Axel.png",
        "Azura.png",
        "Chrome.png",
        "Cyber.png",
        "Dimitri.png",
        "Elliot.png",
        "Jade.png",
        "Luna.png",
        "Rylee.png",
        "Stormy.png"
    ],
    "weapons": [
        "Bluebolt.png",
        "BronzeBlade.png",
        "Cobra.png",
        "CrushClaws.png",
        "DesertViper.png",
        "DuelDaggers.png",
        "GoldenDagger.png",
        "NailBat.png",
        "PsychicArrow.png",
        "RainScepter.png",
        "RuneHammer.png",
        "RustedDagger.png",
        "SG552.png",
        "SpellPentacle.png",
        "Starfang.png",
        "SteamHatchet.png",
        "Stormsword1.png",
        "Stormsword2.png",
        "Stormsword3.png",
        "WalkerSpear.png"
    ],
    "items": [
        "Apple.png",
        "BBQBaconBurger.png",
        "BBQCorn.png",
        "Bacon.png",
        "BaconWrappedPepper.png",
        "Baguette.png",
        "Burrito.png",
        "ChurroStick.png",
        "ControlManual.png",
        "EmptyBottle.png",
        "FancyCream.png",
        "FriedNoodles.png",
        "FriedShrimp.png",
        "FrostySandwich.png",
        "FunCake.png",
        "HealingPotion.png",
        "HeavenKey.png",
        "HolyWater.png",
        "HotDog.png",
        "IceCream.png",
        "LoadedSandwich.png",
        "Pizza.png",
        "Popcorn.png",
        "RecoverySpray.png",
        "SP-Ultra.png",
        "Salami.png",
        "SandwichWrap.png",
        "Spaghetti.png",
        "Steak.png",
        "StrangeUSB.png",
        "SuperSalad.png",
        "SushiRoll.png",
        "SwirlyCream.png",
        "TacoSoup.png"
    ],
    "armors": [
        "CactusShield.png",
        "AncientPendant.png",
        "BasicUndershirt.png",
        "BloodstonePendant.png",
        "BodyHarness.png",
        "BronzeShield.png",
        "CalyxeanCrest.png",
        "CloverEarclip.png",
        "CombatBoots.png",
        "DetectiveCloak.png",
        "DevilHood.png",
        "DragonEyeNecklace.png",
        "EnduranceBrooch.png",
        "FancyCorset.png",
        "FancyJacket.png",
        "FlatCap.png",
        "Glowflower.png",
        "GoldenEarclip.png",
        "GothicEarclip.png",
        "HazardHelmet.png",
        "HistoricHelmet.png",
        "IronShield.png",
        "JesterOutfit.png",
        "LeatherChestplate.png",
        "MagicHat.png",
        "MithrilShield.png",
        "MonsterHood.png",
        "MythicCloak.png",
        "OreRing.png",
        "PilotGoggles.png",
        "PlatinumClock.png",
        "QuartzEarclip.png",
        "Queen'sDress.png",
        "RaverOutfit.png",
        "RedRibbon.png",
        "RefinedShield.png",
        "RougeCloak.png",
        "SingleStripeBeanie.png",
        "SpellRobe.png",
        "SprintShoes.png",
        "SteampunkNecklace.png",
        "StripedScarf.png",
        "StripedSweater.png",
        "TalonRing.png",
        "Tearstone.png",
        "Tracksuit.png",
        "TripJacket.png",
        "ValkyrieArmor.png",
        "VintageArmor.png",
        "WarCuffs.png",
        "WingEars.png",
        "Wristwatch.png"
    ],
    "element_icons": [
        "Air.png",
        "Dark.png",
        "Demonic.png",
        "Dragon.png",
        "Earth.png",
        "Electric.png",
        "Fire.png",
        "Galactic.png",
        "Ice.png",
        "Iron.png",
        "Life.png",
        "Light.png",
        "Plant.png",
        "Poison.png",
        "Spirit.png",
        "Water.png"
    ]
};

const sections = {
    characters: {
        title: 'Characters',
        description: 'Browse the characters and learn more about them.',
        empty: 'No characters have been added yet.'
    },
    weapons: {
        title: 'Weapons',
        description: 'Browse weapons and their stats.',
        empty: 'No weapons have been added yet.'
    },
    items: {
        title: 'Items',
        description: 'Browse useful items and their effects.',
        empty: 'No items have been added yet.'
    },
    armors: {
        title: 'Armors',
        description: 'Browse armors and their capabilities.',
        empty: 'No armors have been added yet.'
    }
};

let currentSection = 'characters';

navButtons.forEach((button) => {
    button.addEventListener('click', () => showSection(button.dataset.section));
});
refreshButton.addEventListener('click', loadRecords);

function showSection(section) {
    if (!sections[section]) return;
    currentSection = section;

    navButtons.forEach((button) => {
        button.classList.toggle('active', button.dataset.section === section);
    });

    sectionTitle.textContent = sections[section].title;
    sectionDescription.textContent = sections[section].description;
    listTitle.textContent = `${sections[section].title} List`;
    loadRecords();
}

async function loadRecords() {
    statusMessage.textContent = `Loading ${currentSection}...`;
    recordList.replaceChildren();

    try {
        const response = await fetch(`/api/${currentSection}`);
        if (!response.ok) {
            let detail = `Server returned ${response.status}.`;
            try {
                const error = await response.json();
                if (error.detail) detail = error.detail;
                else if (error.message) detail = error.message;
            } catch (_) { /* Keep the HTTP status message. */ }
            throw new Error(detail);
        }

        const records = await response.json();
        if (!Array.isArray(records) || records.length === 0) {
            statusMessage.textContent = `${sections[currentSection].empty} Add records to the MySQL ${sections[currentSection].title} table to see them here.`;
            return;
        }

        statusMessage.textContent = '';
        records.forEach((record) => recordList.appendChild(createRecordCard(record)));
    } catch (error) {
        statusMessage.textContent = `Could not load ${sections[currentSection].title.toLowerCase()}: ${error.message} Make sure the Spring Boot application and MySQL database are running, then try Refresh.`;
        console.error(`Could not load ${currentSection}:`, error);
    }
}

function createRecordCard(record) {
    const card = document.createElement('article');
    card.className = 'character-card';

    const entries = Object.entries(record).filter(([, value]) => value !== null && value !== undefined && value !== '');
    const titleEntry = entries.find(([key]) => ['full_name', 'fullname', 'name', 'title', 'character_name', 'charactername', 'weapon_name', 'weaponname', 'item_name', 'itemname', 'armor_name', 'armorname'].includes(key.toLowerCase()));
    const title = document.createElement('h4');
    title.textContent = titleEntry ? String(titleEntry[1]) : `Record #${record.id ?? ''}`;
    card.appendChild(title);

    const imageEntry = entries.find(([key]) => ['image_path', 'image_url', 'imageurl', 'imagepath', 'image', 'photo', 'portrait'].includes(key.toLowerCase()));
    const matchedImage = imageEntry ? normalizeImagePath(String(imageEntry[1])) : findRecordImage(title.textContent, currentSection);

    if (matchedImage) {
        const image = document.createElement('img');
        image.className = 'record-image';
        image.src = matchedImage;
        image.alt = `${title.textContent} image`;
        image.loading = 'lazy';
        image.addEventListener('error', () => {
            // If a stored image path is stale, try the matching bundled image instead.
            if (imageEntry) {
                const fallback = findRecordImage(title.textContent, currentSection);
                if (fallback && image.src !== new URL(fallback, window.location.href).href) {
                    image.src = fallback;
                    return;
                }
            }
            image.remove();
        }, { once: true });
        card.appendChild(image);
    }

    const detailList = document.createElement('dl');
    detailList.className = 'record-details';
    entries.forEach(([key, value]) => {
        if (key === titleEntry?.[0] || key === imageEntry?.[0] || key.toLowerCase() === 'id') return;
        const row = document.createElement('div');
        row.className = 'record-detail';
        const label = document.createElement('dt');
        label.textContent = formatLabel(key);
        const detail = document.createElement('dd');
        detail.textContent = formatValue(value);
        row.append(label, detail);
        detailList.appendChild(row);
    });

    if (detailList.childElementCount > 0) card.appendChild(detailList);
    return card;
}

function normalizeImageName(value) {
    return String(value ?? '')
        .toLowerCase()
        .replace(/\.[^.]+$/, '')
        .replace(/[^a-z0-9]/g, '');
}

function findRecordImage(recordName, section) {
    const category = section === 'characters' ? 'heroes' : section;
    const candidates = imageFiles[category] || [];
    const recordKey = normalizeImageName(recordName);
    if (!recordKey) return null;

    // Explicit database-name aliases for the three Stormsword variants.
    // These names intentionally do not resemble the image filenames, so
    // resolve them directly rather than relying on fuzzy filename matching.
    const weaponImageAliases = {
        "stormsword": "Stormsword1.png",
        "stormswordfrozen": "Stormsword2.png",
        "stormswordecho": "Stormsword3.png"
    };
    if (category === 'weapons' && weaponImageAliases[recordKey]) {
        const aliasedFile = weaponImageAliases[recordKey];
        return candidates.includes(aliasedFile)
            ? `/images/${category}/${encodeURIComponent(aliasedFile)}`
            : null;
    }

    // Prefer an exact filename match.
    let match = candidates.find(file => normalizeImageName(file) === recordKey);

    // Database labels may use Roman numerals while image files use digits:
    // Stormsword I, II, III -> Stormsword1.png, Stormsword2.png, Stormsword3.png.
    if (!match) {
        const numericRecordKey = recordKey
            .replace(/iii$/, '3')
            .replace(/ii$/, '2')
            .replace(/i$/, '1');
        match = candidates.find(file => normalizeImageName(file) === numericRecordKey);
    }

    // Character records commonly include a surname, while the portrait is
    // named after the character's first name (e.g. "Chrome Silver" -> Chrome.png).
    if (!match && section === 'characters') {
        match = candidates
            .slice()
            .sort((a, b) => normalizeImageName(b).length - normalizeImageName(a).length)
            .find(file => recordKey.startsWith(normalizeImageName(file)));
    }

    // Support database labels such as "Bronze Blade" for BronzeBlade.png.
    if (!match) {
        match = candidates.find(file => {
            const fileKey = normalizeImageName(file);
            return fileKey.length >= 4 && recordKey.includes(fileKey);
        });
    }

    return match ? `/images/${category}/${encodeURIComponent(match)}` : null;
}

function normalizeImagePath(path) {
    // Accept absolute URLs and site-relative paths stored in MySQL.
    const value = path.trim().replace(/\\/g, '/');
    if (/^https?:\/\//i.test(value)) return value;
    if (value.startsWith('/')) return value;
    return `/${value.replace(/^\.\//, '')}`;
}

function formatLabel(value) {
    return value.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatValue(value) {
    if (typeof value === 'object') return JSON.stringify(value);
    return String(value);
}

showSection('characters');
