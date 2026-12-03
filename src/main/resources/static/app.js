const navButtons = document.querySelectorAll('.nav-button');
const recordList = document.getElementById('record-list');
const statusMessage = document.getElementById('status-message');
const sectionTitle = document.getElementById('section-title');
const sectionDescription = document.getElementById('section-description');
const listTitle = document.getElementById('list-title');
const refreshButton = document.getElementById('refresh-button');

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
    const titleEntry = entries.find(([key]) => ['full_name', 'name', 'title'].includes(key.toLowerCase()));
    const title = document.createElement('h4');
    title.textContent = titleEntry ? String(titleEntry[1]) : `Record #${record.id ?? ''}`;
    card.appendChild(title);

    const imageEntry = entries.find(([key]) => ['image_path', 'image_url', 'imageurl'].includes(key.toLowerCase()));
    if (imageEntry) {
        const image = document.createElement('img');
        image.className = 'record-image';
        image.src = normalizeImagePath(String(imageEntry[1]));
        image.alt = title.textContent;
        image.loading = 'lazy';
        image.addEventListener('error', () => image.remove());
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

function normalizeImagePath(path) {
    // Accept either a site-relative path or a path stored as images/... in MySQL.
    if (/^https?:\/\//i.test(path) || path.startsWith('/')) return path;
    return `/${path.replace(/^\.\//, '')}`;
}

function formatLabel(value) {
    return value.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatValue(value) {
    if (typeof value === 'object') return JSON.stringify(value);
    return String(value);
}

showSection('characters');
