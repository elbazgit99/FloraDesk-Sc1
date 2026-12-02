import * as Papi from "../API/plantsApi.js";
import * as Wapi from "../API/weatherApi.js";

async function homeInit() {
  await Papi.getData();
}
homeInit();

const plantCardsWrapper = document.getElementById("plantCardsWrapper");
export function displayPlants(plantsArr = Papi.plantsDb) {
  plantCardsWrapper.replaceChildren();
  console.log(plantsArr);
  for (let plant of plantsArr) {
    const plantCards = document.createElement("article");
    plantCards.classList = " border-2 border-gray-700";
    plantCards.id = plant.id;

    const badge = document.createElement("span");
    badge.textContent = "badge cretiria";

    const plantImg = document.createElement("img");
    plantImg.classList = "h-[50%] w-[100%]";
    plantImg.src = plant.image;

    const upperCardsDiv = document.createElement("div");
    upperCardsDiv.classList = "h-[45%] w-[100%]";
    upperCardsDiv.append(badge, plantImg);

    //lower DIV
    const plantName = document.createElement("h5");
    plantName.textContent = plant.name;
    plantName.value = plant.name;

    const plantScienName = document.createElement("small");
    plantScienName.textContent = plant.scientificName;
    plantScienName.value = plant.scientificName;

    const plantCatrg = document.createElement("span");
    plantCatrg.textContent = plant.category;
    plantCatrg.value = plant.category;

    //STATISTICS SPAN
    const plantStatus = document.createElement("span");
    plantStatus.classList = 'plantStatus '
    const plantStock = document.createElement("small");
    plantStock.textContent = `quantity:${plant.quantity}`

    const plantPrice = document.createElement("small");
    plantPrice.textContent = `price:${plant.price}`

    const plantExposition = document.createElement("small");
    plantExposition.textContent = `exposition:${plant.exposition}`

    plantStatus.append(plantStock, plantPrice, plantExposition);
    //STATISTICS SPAN

    const LowerCardsDiv = document.createElement("div");
    LowerCardsDiv.classList = "h-[45%] w-[100%]";
    LowerCardsDiv.append(plantName, plantScienName, plantCatrg, plantStatus);

    const actionSpn = document.createElement("span");
    actionSpn.classList = "h-[10%] w-[100%] flex justify-between";

    const editeBtn = document.createElement("button");
    editeBtn.textContent = "edite";
    editeBtn.classList = "border border-gray-200";

    const deletBtn = document.createElement("button");
    deletBtn.textContent = "delete";
    deletBtn.classList = "border border-gray-200";

    deletBtn.addEventListener("click", (event) => {
      let plantId = event.target.closest("article").id;
      console.log("plantId");

      deletePlantsHandler(plantId);
    });

    actionSpn.append(editeBtn, deletBtn);

    plantCards.append(upperCardsDiv, LowerCardsDiv, actionSpn);
    plantCardsWrapper.append(plantCards);
  }
}

function deletePlantsHandler(plantId) {
  const deletedArr = Papi.plantsDb.filter((plant) => plantId !== plant.id);
  displayPlants(deletedArr);
}
