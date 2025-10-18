// Mobile menu toggle
  document.getElementById("menu-toggle").addEventListener("click", function() {
    const menu = document.getElementById("menu");
    menu.classList.toggle("hidden");
  });
const aquaticFacts = {
    'turtle': {
        name: 'Sea Turtle',
        fact: 'Sea turtles have been swimming in our oceans for over 100 million years! But plastic bags floating in the water can look like their favorite food, jellyfish.',
        threat: 'Plastic pollution, loss of nesting beaches.'
    },
    'coral': {
        name: 'Coral Reef',
        fact: 'Coral reefs are the “rainforests of the sea,” providing homes for 25% of all marine life!',
        threat: 'Rising ocean temperatures, pollution.'
    },
    'seagrass': {
        name: 'Seagrass Meadow',
        fact: 'Seagrass meadows soak up CO₂ up to 35 times faster than tropical rainforests!',
        threat: 'Coastal development, boat propellers.'
    }
};

function navigate(pageId) {
    document.querySelectorAll('.page-content').forEach(page => {
        page.style.display = 'none';
    });

    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('nav-active', 'text-blue-500');
        link.classList.add('text-gray-700');
    });

    const activeLink = document.querySelector(`.nav-link[data-page="${pageId}"]`);
    if (activeLink) {
        activeLink.classList.add('nav-active', 'text-blue-500');
        activeLink.classList.remove('text-gray-700');
    }

    window.history.pushState(null, '', `#${pageId}`);
}

function revealFact(species) {
    const factData = aquaticFacts[species];
    const factContainer = document.getElementById('fact-display');
    if (factData) {
        factContainer.innerHTML = `
            <div class="p-6 bg-white rounded-lg border-l-4 border-blue-500 shadow-xl mt-6 animate-fadeIn">
                <h3 class="text-2xl font-bold text-blue-800">${factData.name} Hero Fact!</h3>
                <p class="mt-3 text-gray-700">${factData.fact}</p>
                <p class="mt-2 text-red-500 text-sm">Main Threat: ${factData.threat}</p>
            </div>
        `;
    }
}

function submitPledge(event) {
    event.preventDefault();
    const nameInput = document.getElementById('pledge-name');
    const actionInput = document.getElementById('pledge-action');
    const resultDiv = document.getElementById('pledge-result');

    const name = nameInput.value.trim();
    const action = actionInput.value;

    if (name === "" || action === "") {
        resultDiv.innerHTML = `
            <div class="p-4 bg-yellow-100 border-l-4 border-yellow-500 rounded-lg mt-6">
                <p class="text-yellow-800">Please enter your name and choose an action!</p>
            </div>
        `;
        return;
    }

    let pledgeMessage = '';

    switch (action) {
        case 'plastic':
            pledgeMessage = `That's wonderful, ${name}! By reducing plastic, you're saving marine life.`;
            break;
        case 'water':
            pledgeMessage = `Amazing, ${name}! Conserving water keeps our seas healthy.`;
            break;
        case 'cleanup':
            pledgeMessage = `Bravo, ${name}! Helping clean waterways makes you a true Water Protector.`;
            break;
        case 'share':
            pledgeMessage = `Excellent, ${name}! Sharing knowledge helps protect oceans everywhere.`;
            break;
        default:
            pledgeMessage = `Fantastic, ${name}! Every action helps save aquatic life.`;
    }

    resultDiv.innerHTML = `
        <div class="p-6 bg-green-100 border-l-4 border-green-500 rounded-lg mt-6 shadow-xl animate-fadeIn">
            <p class="text-xl font-semibold text-green-700">Pledge Accepted!</p>
            <p class="mt-2 text-green-800">${pledgeMessage}</p>
        </div>
    `;

    nameInput.value = '';
    actionInput.value = '';
}

document.addEventListener('DOMContentLoaded', () => {
    const pledgeForm = document.getElementById('pledge-form');
    if (pledgeForm) {
        pledgeForm.addEventListener('submit', submitPledge);
    }

    const initialPage = window.location.hash.substring(1) || 'home';
    navigate(initialPage);
});

window.addEventListener('hashchange', () => {
    const pageId = window.location.hash.substring(1) || 'home';
    navigate(pageId);
});
