const locations = {
    batumi: [41.643, 41.631],
    tbilisi: [41.716, 44.783]
};

const i18n = {
    ka: {
        batumi: "ბათუმი",
        tbilisi: "თბილისი",
        status: "სტატუსი",
        price: "ფასი",
        hour: "სთ",
        free: "თავისუფალია",
        low: "ცოტა ადგილია",
        full: "ადგილები არ არის"
    },
    ru: {
        batumi: "Батуми",
        tbilisi: "Тбилиси",
        status: "Статус",
        price: "Цена",
        hour: "ч",
        free: "Свободно",
        low: "Мало мест",
        full: "Мест нет"
    },
    en: {
        batumi: "Batumi",
        tbilisi: "Tbilisi",
        status: "Status",
        price: "Price",
        hour: "h",
        free: "Available",
        low: "Limited",
        full: "Full"
    }
};

let currentLang = 'ka';
const map = L.map('map').setView(locations.batumi, 14);

L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap'
}).addTo(map);

const clubs = [
    { name: "Elizeum", coords: [41.6446, 41.6302], seats: 6, price: 6, phone: "995511334444", image: "elizeum.webp" },
    { name: "Portal", coords: [41.6439, 41.6322], seats: 8, price: 8, phone: "995555154526", image: "portal.jpg" },
    { name: "Controller", coords: [41.6427, 41.6308], seats: 9, price: 9, phone: "995595020273", image: "controller.png" },
    { name: "Sector Batumi", coords: [41.6455, 41.6250], seats: 12, price: 5, phone: "995555000001", image: "sector.jpg" }
];

let markerLayer = L.layerGroup().addTo(map);

function initMarkers() {
    markerLayer.clearLayers(); 
    const lang = i18n[currentLang];

    clubs.forEach(club => {
        let statusText = club.seats > 5 ? lang.free : (club.seats > 0 ? lang.low : lang.full);
        let statusClass = club.seats > 5 ? "status-free" : (club.seats > 0 ? "status-low" : "status-full");

        const popupHTML = `
            <img src="img/${club.image}" class="club-image" onerror="this.src='https://via.placeholder.com/250x150?text=GoGame'">
            <div class="club-card">
                <h3>${club.name}</h3>
                <p>${lang.status}: <span class="${statusClass}">${statusText} (${club.seats})</span></p>
                <p>${lang.price}: <b>${club.price} GEL/${lang.hour}</b></p>
                <div class="chat-box">
                    <a href="https://t.me/+${club.phone}" target="_blank" class="chat-link tg">Telegram</a>
                    <a href="https://wa.me/${club.phone}" target="_blank" class="chat-link wa">WhatsApp</a>
                </div>
            </div>
        `;

        L.marker(club.coords).addTo(markerLayer).bindPopup(popupHTML);
    });
}

function changeLang(langCode) {
    currentLang = langCode;
    document.getElementById('btn-batumi').innerText = i18n[langCode].batumi;
    document.getElementById('btn-tbilisi').innerText = i18n[langCode].tbilisi;
    initMarkers();
}

function zoomTo(city) {
    if (locations[city]) {
        map.setView(locations[city], city === 'tbilisi' ? 13 : 14);
    }
}

initMarkers();