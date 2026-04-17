// 1. DATA: Define all possible categories and their styles
const config = {
    backgrounds: ['blue50', 'blue60', 'blue70', 'darkblue30', 'darkblue50', 'darkblue70', 'green50', 'green60', 'green70', 'grey40', 'grey70', 'grey80', 'red50', 'red60', 'red70', 'yellow50', 'yellow60', 'yellow70'],
    hair: ['default', 'bang', 'curls', 'elegant', 'fancy', 'quiff', 'short'],
    ears: ['default', 'tilt-backward', 'tilt-forward'],
    eyes: ['default', 'angry', 'naughty', 'panda', 'smart', 'star'],
    mouth: ['default', 'astonished', 'eating', 'laugh', 'tongue'],
    neck: ['default', 'bend-backward', 'bend-forward', 'thick'],
    leg: ['default', 'bubble-tea', 'cookie', 'game-console', 'tilt-backward', 'tilt-forward'],
    accessories: ['earings', 'flower', 'glasses', 'headphone'],
};

// 2. STATE: Keep track of what is currently selected
let currentCategory = 'hair';
let selections = {
    backgrounds: 'blue50',
    hair: 'default',
    ears: 'default',
    eyes: 'default',
    mouth: 'default',
    neck: 'default',
    leg: 'default',
    accessories: 'earings',
};

// 3. SELECTORS: Grab elements from the DOM
const categoryContainer = document.getElementById('category-buttons');
const styleContainer = document.getElementById('style-buttons');

// 4. FUNCTIONS: Reusable components

// Function to update the images on the screen
function renderAlpaca() {
    for (const category in selections) {
        const imgElement = document.getElementById(`layer-${category}`);
        if (imgElement) {
            imgElement.src = `assets/${category}/${selections[category]}.png`;
        }
    }
}

// Function to create Style buttons based on the active category
function renderStyleButtons() {
    styleContainer.innerHTML = '';
    
    const options = config[currentCategory];
    
    options.forEach(style => {
        const btn = document.createElement('button');
        btn.innerText = style.charAt(0).toUpperCase() + style.slice(1);
        
        // Add active class if this style is currently selected
        if (selections[currentCategory] === style) {
            btn.classList.add('active');
        }

        btn.addEventListener('click', () => {
            selections[currentCategory] = style;
            renderAlpaca();
            renderStyleButtons();
        });

        styleContainer.appendChild(btn);
    });
}

// Function to handle Category switching
function setupCategoryButtons() {
    const buttons = categoryContainer.querySelectorAll('button');
    
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from others
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update state and refresh style buttons
            currentCategory = btn.innerText.toLowerCase();
            renderStyleButtons();
        });
    });
}

// Function: Randomize
document.getElementById('btn-random').addEventListener('click', () => {
    for (const category in config) {
        const styles = config[category];
        const randomStyle = styles[Math.floor(Math.random() * styles.length)];
        selections[category] = randomStyle;
    }
    renderAlpaca();
    renderStyleButtons();
});

// Function: Simple Download
document.getElementById('btn-download').onclick = function() {
    // Create an invisible canvas element
    var canvas = document.createElement('canvas');
    var ctx = canvas.getContext('2d');

    canvas.width = 600;
    canvas.height = 600;

    // List the IDs of your images in the order they should be stacked (Bottom to Top)
    var layerIds = [
        'layer-background',
        'layer-neck',
        'layer-nose',
        'layer-mouth',
        'layer-eyes',
        'layer-hair',
        'layer-leg',
        'layer-accessories '
    ];

    // Loop through the IDs, find the <img> tag in the DOM, and draw it
    for (var i = 0; i < layerIds.length; i++) {
        var imgTag = document.getElementById(layerIds[i]);
        
        if (imgTag) {
            ctx.drawImage(imgTag, 0, 0, 600, 600);
        }
    }

    // Create a temporary link to trigger the download
    var link = document.createElement('a');
    link.download = 'alpaca.png';
    link.href = canvas.toDataURL("image/png");
    link.click();
};

// 5. INITIALIZE: Run everything when the page loads
setupCategoryButtons();
renderStyleButtons();
renderAlpaca();