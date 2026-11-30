
mapboxgl.accessToken = 'pk.eyJ1IjoiZGFpeHNyMiIsImEiOiJjbXgzY2E2azEwM2hhMzVwemw4ejViNWR1In0.-FObbjia0M31Targ1OY2HQ';

const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/streets-v12',
    center: [123.8854, 10.3157],
    zoom: 13
});

map.addControl(new mapboxgl.NavigationControl());

let selectedLocation = null;
let markers = [];

// SEARCH ELEMENTS

const searchInput = document.getElementById("searchInput");
const searchSuggestions = document.getElementById("searchSuggestions");

// LOCATION DATA

const locations = [
    {
        name: "Sample Hospital 1",
        type: "Hospital",
        address: "Pardo, Cebu City",
        contact: "09123456789",
        capacity: "100 patients",
        coordinates: [123.8854, 10.3157]
    },
    {
        name: "Sample Hospital 2",
        type: "Hospital",
        address: "Basak, Cebu City",
        contact: "09123456780",
        capacity: "150 patients",
        coordinates: [123.8920, 10.3080]
    },
    {
        name: "Evacuation Center 1",
        type: "Evacuation Center",
        address: "Pardo, Cebu City",
        contact: "09123456781",
        capacity: "200 people",
        coordinates: [123.8790, 10.3120]
    },
    {
        name: "Evacuation Center 2",
        type: "Evacuation Center",
        address: "Tisa, Cebu City",
        contact: "09123456782",
        capacity: "300 people",
        coordinates: [123.8680, 10.3100]
    },
    {
        name: "Evacuation Center 3",
        type: "Evacuation Center",
        address: "Basak, Cebu City",
        contact: "09123456783",
        capacity: "250 people",
        coordinates: [123.8950, 10.3180]
    },
    {
        name: "Safe Area 1",
        type: "Safe Area",
        address: "Pardo, Cebu City",
        contact: "09123456784",
        capacity: "500 people",
        coordinates: [123.8810, 10.3220]
    },
    {
        name: "Safe Area 2",
        type: "Safe Area",
        address: "Tisa, Cebu City",
        contact: "09123456785",
        capacity: "400 people",
        coordinates: [123.8710, 10.3170]
    },
    {
        name: "Relief Center 1",
        type: "Relief Center",
        address: "Pardo, Cebu City",
        contact: "09123456786",
        capacity: "300 families",
        coordinates: [123.8890, 10.3250]
    },
    {
        name: "Relief Center 2",
        type: "Relief Center",
        address: "Basak, Cebu City",
        contact: "09123456787",
        capacity: "200 families",
        coordinates: [123.8990, 10.3130]
    },
    {
        name: "Relief Center 3",
        type: "Relief Center",
        address: "Tisa, Cebu City",
        contact: "09123456788",
        capacity: "250 families",
        coordinates: [123.8650, 10.3210]
    }
];

// CATEGORY ICONS

const categoryIcons = {
    "Hospital": "🏥",
    "Evacuation Center": "🏫",
    "Safe Area": "🛡️",
    "Relief Center": "📦"
};

// CATEGORY COLORS

const categoryColors = {
    "Hospital": "#DC2626",
    "Evacuation Center": "#2563EB",
    "Safe Area": "#16A34A",
    "Relief Center": "#D97706"
};

// CREATE MARKERS

function createMarkers() {
    locations.forEach(location => {
        const markerElement = document.createElement("div");

        markerElement.className = "custom-marker";
        markerElement.textContent = categoryIcons[location.type];
        markerElement.style.backgroundColor = categoryColors[location.type];

        const marker = new mapboxgl.Marker({
            element: markerElement
        })
        .setLngLat(location.coordinates)
        .addTo(map);

        markerElement.addEventListener("click", () => {
            showLocation(location);

            map.flyTo({
                center: location.coordinates,
                zoom: 15,
                speed: 1.2
            });
        });

        markers.push({
            marker: marker,
            location: location
        });
    });
}

// CLEAR WALKING INFORMATION

function clearWalkingRoute() {
    const routeSummary = document.getElementById("routeSummary");
    const routeDistance = document.getElementById("routeDistance");
    const routeTime = document.getElementById("routeTime");

    if (routeSummary) {
        routeSummary.classList.remove("active");
    }

    if (routeDistance) {
        routeDistance.textContent = "--";
    }

    if (routeTime) {
        routeTime.textContent = "--";
    }
}

// SHOW LOCATION SIDEBAR

function showLocation(location) {
    selectedLocation = location;

    clearWalkingRoute();

    const locationPanel = document.getElementById("locationPanel");

    if (locationPanel) {
        locationPanel.classList.add("active");
    }

    document.getElementById("locationName").textContent = location.name;
    document.getElementById("locationType").textContent = location.type;
    document.getElementById("locationAddress").textContent = location.address;
    document.getElementById("locationContact").textContent = location.contact;
    document.getElementById("locationCapacity").textContent = location.capacity;

    const directionButton = document.getElementById("directionButton");

    if (directionButton) {
        directionButton.disabled = false;
        directionButton.textContent = "Get Walking Directions";
    }
}

// CLOSE SIDEBAR

function closePanel() {
    const locationPanel = document.getElementById("locationPanel");

    if (locationPanel) {
        locationPanel.classList.remove("active");
    }

    selectedLocation = null;
    clearWalkingRoute();
}

// FILTER LOCATIONS

function filterLocations(category) {
    markers.forEach(item => {
        if (category === "all" || item.location.type === category) {
            item.marker.addTo(map);
        } else {
            item.marker.remove();
        }
    });

    document.querySelectorAll(".filters button").forEach(button => {
        button.classList.remove("active");

        if (
            (category === "all" &&
            button.textContent.trim() === "All") ||

            button.getAttribute("onclick") ===
            `filterLocations('${category}')`
        ) {
            button.classList.add("active");
        }
    });

    closePanel();
}

// SELECT SEARCH RESULT

function selectSearchLocation(location) {
    const selectedMarker = markers.find(item =>
        item.location === location
    );

    if (selectedMarker) {
        selectedMarker.marker.addTo(map);
    }

    if (searchInput) {
        searchInput.value = location.name;
    }

    if (searchSuggestions) {
        searchSuggestions.classList.remove("active");
        searchSuggestions.innerHTML = "";
    }

    map.flyTo({
        center: location.coordinates,
        zoom: 16,
        speed: 1.2
    });

    showLocation(location);
}

// SHOW LIVE SEARCH SUGGESTIONS

function showSearchSuggestions() {
    if (!searchInput || !searchSuggestions) return;

    const searchValue = searchInput.value.toLowerCase().trim();

    searchSuggestions.innerHTML = "";

    if (!searchValue) {
        searchSuggestions.classList.remove("active");
        return;
    }

    const results = locations
        .map(location => {
            const name = location.name.toLowerCase();
            const type = location.type.toLowerCase();
            const address = location.address.toLowerCase();

            let score = 0;

            if (name.startsWith(searchValue)) {
                score = 3;
            } else if (type.startsWith(searchValue)) {
                score = 2;
            } else if (address.startsWith(searchValue)) {
                score = 1;
            } else if (
                name.includes(searchValue) ||
                type.includes(searchValue) ||
                address.includes(searchValue)
            ) {
                score = 1;
            }

            return {
                location: location,
                score: score
            };
        })
        .filter(item => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 4);

    if (results.length === 0) {
        const emptyMessage = document.createElement("div");

        emptyMessage.className = "no-suggestions";
        emptyMessage.textContent = "No locations found";

        searchSuggestions.appendChild(emptyMessage);
        searchSuggestions.classList.add("active");

        return;
    }

    results.forEach(item => {
        const location = item.location;

        const suggestion = document.createElement("div");
        suggestion.className = "suggestion-item";

        const icon = document.createElement("div");
        icon.className = "suggestion-icon";
        icon.style.backgroundColor = categoryColors[location.type];
        icon.textContent = categoryIcons[location.type];

        const details = document.createElement("div");
        details.className = "suggestion-details";

        const name = document.createElement("span");
        name.className = "suggestion-name";
        name.textContent = location.name;

        const address = document.createElement("span");
        address.className = "suggestion-address";
        address.textContent = `${location.type} • ${location.address}`;

        details.appendChild(name);
        details.appendChild(address);

        suggestion.appendChild(icon);
        suggestion.appendChild(details);

        suggestion.addEventListener("click", () => {
            selectSearchLocation(location);
        });

        searchSuggestions.appendChild(suggestion);
    });

    searchSuggestions.classList.add("active");
}

// SEARCH BUTTON

function searchLocation() {
    if (!searchInput) return;

    const searchValue = searchInput.value.toLowerCase().trim();

    if (!searchValue) {
        if (searchSuggestions) {
            searchSuggestions.classList.remove("active");
        }
        return;
    }

    const location = locations.find(item =>
        item.name.toLowerCase().includes(searchValue) ||
        item.type.toLowerCase().includes(searchValue) ||
        item.address.toLowerCase().includes(searchValue)
    );

    if (location) {
        selectSearchLocation(location);
    } else {
        if (searchSuggestions) {
            searchSuggestions.classList.remove("active");
        }

        alert("Location not found!");
    }
}

// SEARCH INPUT EVENTS

if (searchInput && searchSuggestions) {
    searchInput.addEventListener("input", showSearchSuggestions);

    searchInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            event.preventDefault();
            searchLocation();
        }

        if (event.key === "Escape") {
            searchSuggestions.classList.remove("active");
        }
    });

    document.addEventListener("click", function(event) {
        if (
            !searchInput.contains(event.target) &&
            !searchSuggestions.contains(event.target)
        ) {
            searchSuggestions.classList.remove("active");
        }
    });
}

// GET WALKING DISTANCE

function getDirections() {
    if (!selectedLocation) {
        alert("Please select an emergency location first.");
        return;
    }

    const button = document.getElementById("directionButton");

    if (button) {
        button.disabled = true;
        button.textContent = "Loading...";
    }

    // RANDOM PROTOTYPE VALUES

    const distances = [
        "1.2 km / 0.75 miles",
        "2.5 km / 1.55 miles",
        "3.8 km / 2.36 miles",
        "4.6 km / 2.86 miles",
        "5.1 km / 3.17 miles"
    ];

    const times = [
        "8 minutes",
        "15 minutes",
        "22 minutes",
        "30 minutes",
        "35 minutes"
    ];

    const randomIndex = Math.floor(Math.random() * distances.length);

    // DISPLAY WALKING INFORMATION

    const routeSummary = document.getElementById("routeSummary");
    const routeDistance = document.getElementById("routeDistance");
    const routeTime = document.getElementById("routeTime");

    if (routeSummary) {
        routeSummary.classList.add("active");
    }

    if (routeDistance) {
        routeDistance.textContent = distances[randomIndex];
    }

    if (routeTime) {
        routeTime.textContent = times[randomIndex];
    }

    if (button) {
        button.disabled = false;
        button.textContent = "Get Walking Directions";
    }
}


// LOAD MAP

map.on("load", function() {
    createMarkers();

    const allButton = document.querySelector(".filters button");

    if (allButton) {
        allButton.classList.add("active");
    }
});
