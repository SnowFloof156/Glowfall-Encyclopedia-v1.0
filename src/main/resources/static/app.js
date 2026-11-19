const navButtons = document.querySelectorAll('.nav-button');
const charactersSection = document.getElementById('characters-section');
const placeholderSection = document.getElementById('placeholder-section');
const sectionTitle = document.getElementById('section-title');
const sectionDescription = document.getElementById('section-description');
const placeholderTitle = document.getElementById('placeholder-title');
const characterList = document.getElementById('character-list');
const statusMessage = document.getElementById('status-message');

const sectionDescriptions = {
    characters: 'Browse the characters and learn more about them.',
    weapons: 'Browse weapons and their stats.',
    items: 'Browse useful items and their effects.',
    enemies: 'Browse enemies, stats, strengths, and weaknesses.'
};

navButtons.forEach((button) => {
    button.addEventListener('click', () => showSection(button.dataset.section));
});

document.getElementById('refresh-button').addEventListener('click', loadCharacters);

function showSection(section) {
    navButtons.forEach((button) => {
        button.classList.toggle('active', button.dataset.section === section);
    });

    sectionTitle.textContent = section.charAt(0).toUpperCase() + section.slice(1);
    sectionDescription.textContent = sectionDescriptions[section];
    const isCharacters = section === 'characters';
    charactersSection.classList.toggle('hidden', !isCharacters);
    placeholderSection.classList.toggle('hidden', isCharacters);
    placeholderTitle.textContent = `${sectionTitle.textContent} - Coming Soon`;
}

async function loadCharacters() {
    statusMessage.textContent = 'Loading characters...';
    characterList.replaceChildren();

    try {
        const response = await fetch('/api/characters');
        if (!response.ok) {
            throw new Error(`Server returned ${response.status}`);
        }

        const characters = await response.json();
        if (characters.length === 0) {
            statusMessage.textContent = 'No characters have been added yet. Add records to the MySQL characters table to see them here.';
            return;
        }

        statusMessage.textContent = '';
        characters.forEach((character) => characterList.appendChild(createCharacterCard(character)));
    } catch (error) {
        statusMessage.textContent = 'Could not load characters. Make sure the Spring Boot application and MySQL database are running, then try Refresh.';
        console.error('Could not load characters:', error);
    }
}

function createCharacterCard(character) {
    const card = document.createElement('article');
    card.className = 'character-card';

    const name = document.createElement('h4');
    name.textContent = character.name;
    card.appendChild(name);

    if (character.description) {
        const description = document.createElement('p');
        description.textContent = character.description;
        card.appendChild(description);
    }

    const stats = document.createElement('div');
    stats.className = 'stats';
    addStat(stats, 'HP', character.health);
    addStat(stats, 'Attack', character.attack);
    addStat(stats, 'Defense', character.defense);
    card.appendChild(stats);
    return card;
}

function addStat(container, label, value) {
    if (value === null || value === undefined) return;
    const stat = document.createElement('span');
    stat.className = 'stat';
    stat.textContent = `${label}: ${value}`;
    container.appendChild(stat);
}

loadCharacters();
