
import * as Papi from "../API/plantsApi.js";
import {
  plantTextValidator,
  plantNumbersValidator,
  plantImageValidator
} from "./validation.js";
import {
  saveLocalStorage,
  getLocalStorage
} from "../storage/local.js";


export const openModalBtn = document.getElementById("openModal");
export const plantsModal = document.getElementById("plantsModal");
export const closePlantsModal = document.getElementById("closePlantsModal");

export const homePage = document.getElementById("homePage");
export const weatherBtn = document.getElementById("weatherBtn");
export const filterBtnsSpn = document.getElementById("filterSpn");
export const searchPlantsInput = document.getElementById("searchPlantsInput");
export const addCsvSpn = document.getElementById("addCsvSpn");
export const KPIsSpn = document.getElementById("KPIs");

const plantForm = document.getElementById("plantForm");
const plantFormMsg = document.getElementById("plantFormMsg");

const plantId = document.getElementById("plantId");
const plantName = document.getElementById("plantName");
const plantScientificName = document.getElementById("plantScientificName");
const plantCategory = document.getElementById("plantCategory");
const plantExposure = document.getElementById("plantExposure");
const plantWatering = document.getElementById("plantWatering");
const plantQuantity = document.getElementById("plantQuantity");
const plantPrice = document.getElementById("plantPrice");
const plantImage = document.getElementById("plantImage");

const plantModalTitle = document.getElementById("plantModalTitle");
const addBtn = document.getElementById("addBtn");

const plantCardsWrapper = document.getElementById("plantCardsWrapper");

const categoryFilter = document.getElementById("CategoryFilter");
const sortPrices = document.getElementById("SortPrices");
const sortStock = document.getElementById("SortStock");

export async function homeInit() {
  const savedPlants = getLocalStorage("plants");

  if (savedPlants !== null) {
    Papi.plantsDb.push(...savedPlants);
  } else {
    await Papi.getData();
    saveLocalStorage("plants", Papi.plantsDb);
  }

  populateCategoryOptions();
  displayPlants();
  KPIsStatistics();
}

export function displayPlants(plantsArr = Papi.plantsDb) {
  plantCardsWrapper.replaceChildren();

  for (const plant of plantsArr) {
    const plantCard = document.createElement("article");
    plantCard.className = "h-[25rem] flex flex-col overflow-hidden rounded-xl bg-transparent hover:bg-zinc-800 shadow-[0_0_0_0_#27272a] hover:shadow-[0_0_0_8px_#27272a] duration-300";
    plantCard.id = plant.id;

    const badge = document.createElement("span");
    badge.className = "hidden absolute grid place-items-center top-2 left-2 w-26 h-6 rounded-full bg-zinc-800 px-3 text-xs font-semibold text-red-400";

    if (plant.quantity <= 5) {
      badge.textContent = `${plant.quantity} Plants Left`;
      badge.classList.remove("hidden");
    }

    if (plant.quantity === 1) {
      badge.textContent = `${plant.quantity} Plant Left`;
    }

    const plantImg = document.createElement("img");
    plantImg.className = "h-36 w-full object-cover";
    plantImg.src = plant.image;
    plantImg.alt = plant.name;

    const upperCardsDiv = document.createElement("div");
    upperCardsDiv.className = "relative flex flex-col gap-2";
    upperCardsDiv.append(badge, plantImg);

    const plantTitle = document.createElement("h5");
    plantTitle.textContent = plant.name;
    plantTitle.className = "text-lg font-semibold text-white";

    const plantScienName = document.createElement("small");
    plantScienName.textContent = plant.scientificName;
    plantScienName.className = "text-sm italic text-zinc-400";

    const plantCatrg = document.createElement("span");
    plantCatrg.textContent = plant.category;
    plantCatrg.className = "w-fit rounded-md bg-green-900/30 px-2 py-1 text-xs text-green-400";

    const plantStatus = document.createElement("span");
    plantStatus.className = "mt-3 flex flex-col gap-2 text-sm text-zinc-300";

    const plantStock = document.createElement("small");
    plantStock.textContent = `Quantity: ${plant.quantity}`;

    const plantPriceText = document.createElement("small");
    plantPriceText.textContent = `Price: ${plant.price} DH`;

    const plantExpositionText = document.createElement("small");
    plantExpositionText.textContent = `Exposition: ${plant.exposition}`;

    plantStatus.append(
      plantStock,
      plantPriceText,
      plantExpositionText
    );

    const lowerCardsDiv = document.createElement("div");
    lowerCardsDiv.className = "flex flex-1 flex-col gap-2 p-3";
    lowerCardsDiv.append(
      plantTitle,
      plantScienName,
      plantCatrg,
      plantStatus
    );

    const actionSpn = document.createElement("span");
    actionSpn.className = "flex gap-2 px-3 justify-start items-center h-fit border-t border-zinc-700";

    const editeBtn = document.createElement("button");
    editeBtn.textContent = "Edit";
    editeBtn.className = "py-2 text-sm text-zinc-200 underline hover:bg-zinc-700";

    editeBtn.addEventListener("click", () => {
      const selectedPlant = Papi.plantsDb.find(
        item => item.id === plantCard.id
      );

      if (!selectedPlant) return;

      plantForm.reset();

      plantId.value = selectedPlant.id;
      plantName.value = selectedPlant.name;
      plantScientificName.value = selectedPlant.scientificName;
      plantCategory.value = selectedPlant.category;
      plantExposure.value = selectedPlant.exposition;
      plantWatering.value = selectedPlant.watering;
      plantQuantity.value = selectedPlant.quantity;
      plantPrice.value = selectedPlant.price;
      plantImage.value = selectedPlant.image;

      plantName.setAttribute("readonly", "");
      plantScientificName.setAttribute("readonly", "");
      plantExposure.setAttribute("readonly", "");
      plantWatering.setAttribute("readonly", "");
      plantImage.setAttribute("readonly", "");

      plantFormMsg.textContent = "";

      plantModalTitle.textContent = "Update Plant";
      addBtn.textContent = "Update Plant";

      plantsModal.style.display = "flex";
    });

    const deletBtn = document.createElement("button");
    deletBtn.textContent = "Delete";
    deletBtn.className = "py-2 text-sm text-red-400 underline hover:bg-red-900/30";

    deletBtn.addEventListener("click", () => {
      Papi.deletePlant(plantCard.id);

      saveLocalStorage("plants", Papi.plantsDb);

      populateCategoryOptions();
      updatePlantsDisplay();
      KPIsStatistics();
    });

    actionSpn.append(editeBtn, deletBtn);
    plantCard.append(upperCardsDiv, lowerCardsDiv, actionSpn);
    plantCardsWrapper.append(plantCard);
  }
}

openModalBtn.addEventListener("click", () => {
  plantForm.reset();
  plantId.value = "";

  plantName.removeAttribute("readonly");
  plantScientificName.removeAttribute("readonly");
  plantExposure.removeAttribute("readonly");
  plantWatering.removeAttribute("readonly");
  plantImage.removeAttribute("readonly");

  plantFormMsg.textContent = "";

  plantModalTitle.textContent = "Add Plant";
  addBtn.textContent = "Add Plant";

  plantsModal.style.display = "flex";
});

closePlantsModal.addEventListener("click", () => {
  plantsModal.style.display = "none";
});

export function plantFormHandler(event) {
  event.preventDefault();

  if (
    !plantTextValidator() ||
    !plantNumbersValidator() ||
    !plantImageValidator()
  ) {
    return;
  }

  if (plantId.value) {
    const selectedPlant = Papi.plantsDb.find(
      plant => plant.id === plantId.value
    );

    if (!selectedPlant) return;

    selectedPlant.category = plantCategory.value.trim();
    selectedPlant.quantity = Number(plantQuantity.value);
    selectedPlant.price = Number(plantPrice.value);

  } else {
    const newPlant = {
      id: `plt-${Date.now()}`,
      name: plantName.value.trim(),
      scientificName: plantScientificName.value.trim(),
      category: plantCategory.value.trim(),
      exposition: plantExposure.value.trim(),
      watering: plantWatering.value.trim(),
      quantity: Number(plantQuantity.value),
      price: Number(plantPrice.value),
      image: plantImage.value.trim()
    };

    Papi.plantsDb.unshift(newPlant);
  }

  saveLocalStorage("plants", Papi.plantsDb);

  populateCategoryOptions();
  updatePlantsDisplay();
  KPIsStatistics();

  plantForm.reset();
  plantId.value = "";
  plantsModal.style.display = "none";
}

export function KPIsStatistics() {
  const itemsInStock = document.querySelector(".itemsInStock");
  itemsInStock.textContent = Papi.plantsDb.length;

  const unitsInStock = document.querySelector(".unitsInStock");

  const unitsInStockHandler = Papi.plantsDb.reduce((acc, plant) => {
    return acc + Number(plant.quantity);
  }, 0);

  unitsInStock.textContent = unitsInStockHandler;

  const inventoryValue = document.querySelector(".inventoryValue");

  const inventoryValueHandler = Papi.plantsDb.reduce((acc, plant) => {
    return acc + Number(plant.price) * Number(plant.quantity);
  }, 0);

  inventoryValue.textContent = `${inventoryValueHandler} DH`;

  const inStockReview = document.getElementById("inStockReview");

  const inStockReviewHandler = Papi.plantsDb.filter(
    plant => plant.quantity < 5
  );

  inStockReview.textContent = inStockReviewHandler.length;
}


function populateCategoryOptions() {
  const selectedCategory = categoryFilter.value;
  const defaultOption = categoryFilter.querySelector("option");

  defaultOption.selected = true;
  categoryFilter.replaceChildren(defaultOption);

  Papi.plantsDb.forEach(plant => {
    const categoryExists = Array.from(categoryFilter.options).some(
      option => option.value === plant.category
    );

    if (!categoryExists) {
      const option = document.createElement("option");
      option.value = plant.category;
      option.textContent = plant.category;
      categoryFilter.append(option);
    }
  });

  if (Array.from(categoryFilter.options).some(
    option => option.value === selectedCategory
  )) {
    categoryFilter.value = selectedCategory;
  }
}

function updatePlantsDisplay() {
  const searchValue = searchPlantsInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;

  const filteredPlants = Papi.plantsDb.filter(plant => {
    return (
      plant.name.toLowerCase().includes(searchValue) &&
      (!selectedCategory || plant.category === selectedCategory)
    );
  });

  if (sortPrices.value === "low-high") {
    filteredPlants.sort((a, b) => a.price - b.price);
  } else if (sortPrices.value === "high-low") {
    filteredPlants.sort((a, b) => b.price - a.price);
  }

  if (sortStock.value === "low-high") {
    filteredPlants.sort((a, b) => a.quantity - b.quantity);
  } else if (sortStock.value === "high-low") {
    filteredPlants.sort((a, b) => b.quantity - a.quantity);
  }

  displayPlants(filteredPlants);
}

function filterPlantsByName() {
  updatePlantsDisplay();
}

function filterPlantsByCategory() {
  updatePlantsDisplay();
}

function sortPlantsByPrice() {
  sortStock.value = "";
  updatePlantsDisplay();
}

function sortPlantsByStock() {
  sortPrices.value = "";
  updatePlantsDisplay();
}

searchPlantsInput.addEventListener("input", filterPlantsByName);
categoryFilter.addEventListener("change", filterPlantsByCategory);
sortPrices.addEventListener("change", sortPlantsByPrice);
sortStock.addEventListener("change", sortPlantsByStock);
