// Sample apartment data
const apartments = [
  {
    id: 1,
    name: "Modern Downtown Loft",
    price: 2500,
    bedrooms: 2,
    city: "Paderborn",
    petsAllowed: true,
    parking: true,
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop",
  },
  {
    id: 2,
    name: "Cozy Studio Apartment",
    price: 1200,
    bedrooms: 1,
    city: "Bielefeld",
    petsAllowed: false,
    parking: false,
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop",
  },
  {
    id: 3,
    name: "Spacious Family Home",
    price: 2800,
    bedrooms: 4,
    city: "Bielefeld",
    petsAllowed: true,
    parking: true,
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
  },
  {
    id: 4,
    name: "Beach View Paradise",
    price: 3000,
    bedrooms: 3,
    city: "Muenster",
    petsAllowed: true,
    parking: true,
    image:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400&h=300&fit=crop",
  },
  {
    id: 5,
    name: "City Center Studio",
    price: 1500,
    bedrooms: 1,
    city: "Paderborn",
    petsAllowed: false,
    parking: true,
    image:
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=400&h=300&fit=crop",
  },
  {
    id: 6,
    name: "Suburban Retreat",
    price: 1800,
    bedrooms: 3,
    city: "Bielefeld",
    petsAllowed: true,
    parking: true,
    image:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&h=300&fit=crop",
  },
  {
    id: 7,
    name: "Luxury Penthouse",
    price: 4500,
    bedrooms: 4,
    city: "Bielefeld",
    petsAllowed: false,
    parking: true,
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&h=300&fit=crop",
  },
  {
    id: 8,
    name: "Affordable Studio",
    price: 900,
    bedrooms: 1,
    city: "Muenster",
    petsAllowed: true,
    parking: false,
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
  },
  {
    id: 9,
    name: "Two Bedroom Classic",
    price: 2200,
    bedrooms: 2,
    city: "Paderborn",
    petsAllowed: false,
    parking: false,
    image:
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=400&h=300&fit=crop",
  },
  {
    id: 10,
    name: "Garden Apartment",
    price: 1600,
    bedrooms: 2,
    city: "Bielefeld",
    petsAllowed: true,
    parking: true,
    image:
      "https://images.unsplash.com/photo-1515263487990-61b07816b324?w=400&h=300&fit=crop",
  },
];

const priceRangeInput = document.getElementById("price-range");
const priceValueDisplay = document.getElementById("price-value");
const bedroomsSelect = document.getElementById("bedrooms");
const citySelect = document.getElementById("city");
const petsAllowedCheckbox = document.getElementById("pets-allowed");
const parkingCheckbox = document.getElementById("parking");
const resetButton = document.getElementById("reset-filters");
const apartmentsGrid = document.getElementById("apartments-grid");
const resultsCount = document.getElementById("results-count");

document.addEventListener("DOMContentLoaded", () => {
  displayApartments(apartments);
  attachEventListeners();
});

function attachEventListeners() {
  priceRangeInput.addEventListener("input", (e) => {
    priceValueDisplay.textContent = `$${e.target.value}`;
    filterApartments();
  });

  bedroomsSelect.addEventListener("change", filterApartments);
  citySelect.addEventListener("change", filterApartments);
  petsAllowedCheckbox.addEventListener("change", filterApartments);
  parkingCheckbox.addEventListener("change", filterApartments);
  resetButton.addEventListener("click", resetFilters);
}

function filterApartments() {
  const maxPrice = parseInt(priceRangeInput.value);
  const selectedBedrooms = bedroomsSelect.value;
  const selectedCity = citySelect.value;
  const needsPets = petsAllowedCheckbox.checked;
  const needsParking = parkingCheckbox.checked;

  const filtered = apartments.filter((apartment) => {
    if (apartment.price > maxPrice) return false;

    if (selectedBedrooms !== "all") {
      const bedroomNum = parseInt(selectedBedrooms);
      if (bedroomNum === 4) {
        if (apartment.bedrooms < 4) return false;
      } else {
        if (apartment.bedrooms !== bedroomNum) return false;
      }
    }

    if (selectedCity !== "all" && apartment.city !== selectedCity) {
      return false;
    }

    if (needsPets && !apartment.petsAllowed) return false;

    if (needsParking && !apartment.parking) return false;

    return true;
  });

  displayApartments(filtered);
}

function displayApartments(apartmentsToShow) {
  apartmentsGrid.innerHTML = "";

  if (apartmentsToShow.length === 0) {
    apartmentsGrid.innerHTML =
      '<p class="no-results">No apartments match your criteria. Try adjusting your filters.</p>';
    resultsCount.textContent = "Showing 0 apartments";
    return;
  }

  apartmentsToShow.forEach((apartment) => {
    const apartmentCard = createApartmentCard(apartment);
    apartmentsGrid.appendChild(apartmentCard);
  });

  resultsCount.textContent = `Showing ${apartmentsToShow.length} apartment${
    apartmentsToShow.length !== 1 ? "s" : ""
  }`;
}

function createApartmentCard(apartment) {
  const card = document.createElement("div");
  card.className = "apartment-card";

  card.innerHTML = `
    <img src="${apartment.image}" alt="${
    apartment.name
  }" class="apartment-image">
    <div class="apartment-details">
      <h3>${apartment.name}</h3>
      <p class="apartment-price">$${apartment.price}/month</p>
      <p class="apartment-location">${apartment.city}</p>
      <div class="apartment-features">
        <span class="feature">${apartment.bedrooms} Bedroom${
    apartment.bedrooms !== 1 ? "s" : ""
  }</span>
        ${
          apartment.petsAllowed
            ? '<span class="feature feature-highlight">Pets OK</span>'
            : ""
        }
        ${
          apartment.parking
            ? '<span class="feature feature-highlight">Parking</span>'
            : ""
        }
      </div>
    </div>
  `;

  return card;
}

function resetFilters() {
  priceRangeInput.value = 3000;
  priceValueDisplay.textContent = "$3000";
  bedroomsSelect.value = "all";
  citySelect.value = "all";
  petsAllowedCheckbox.checked = false;
  parkingCheckbox.checked = false;

  displayApartments(apartments);
}
