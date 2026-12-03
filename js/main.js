// Selección de elementos
// URLs de los visores centrados en Tarija (-21.53, -64.73)
const mapUrls = {
    'dndvi': 'https://www.openstreetmap.org/export/embed.html?bbox=-65.50%2C-22...',
    'windy-viento': 'https://embed.windy.com/embed.html?type=map&location=coord...',
    'windy-fuego': 'https://embed.windy.com/embed.html?type=map&location=coord...',
    'copernicus': 'https://browser.dataspace.copernicus.eu/?zoom=10&lat=-21.53...',
    'earth-nbr': 'https://earth.google.com/earth/d/1AdgZoiDiqhYrx_p78WdkmVyKfy-FSxBj?usp=sharing'
};

// Conmutación de mapas
layerButtons.forEach(button => {
    button.addEventListener('click', () => {
        const layerType = button.getAttribute('data-layer');

        if (layerType === 'earth-nbr') {
            window.open(mapUrls[layerType], '_blank', 'noopener,noreferrer');
            return;
        }

        if (mapUrls[layerType] && mapFrame) {
            layerButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            mapFrame.src = mapUrls[layerType];
        }
    });
});
