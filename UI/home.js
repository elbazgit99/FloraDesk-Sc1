import * as Papi from "../API/plantsApi.js";
import * as Wapi from "../API/weatherApi.js";

async function homeInit() {
  await Papi.getData();
}
homeInit();

const plantCardsWrapper = document.getElementById("plantCardsWrapper");
export function displayPlants(plantsArr = Papi.plantsDb) {
  plantCardsWrapper.replaceChildren();

  for (let plant of plantsArr) {
    const plantCards = document.createElement("article");
    plantCards.classList = "h-[23rem] flex flex-col overflow-hidden rounded-xl border border-zinc-700 bg-zinc-900 shadow-md transition duration-200 hover:border-green-600"
    plantCards.id = plant.id;

    const badge = document.createElement("span");
    badge.textContent = "badge cretiria";
    badge.classList = " w-fit rounded-full bg-green-900/40 px-3 py-1 text-xs font-semibold text-green-400"

    const plantImg = document.createElement("img");
    plantImg.classList = "h-36 w-full object-cover";
    plantImg.src = plant.image;

    const upperCardsDiv = document.createElement("div");
    upperCardsDiv.classList = "flex flex-col gap-2";
    upperCardsDiv.append(badge, plantImg);

    //lower DIV
    const plantName = document.createElement("h5");
    plantName.textContent = plant.name;
    plantName.value = plant.name;
    plantName.classList = "text-lg font-semibold text-white"

    const plantScienName = document.createElement("small");
    plantScienName.textContent = plant.scientificName;
    plantScienName.value = plant.scientificName;
    plantScienName.classList = "text-sm italic text-zinc-400"

    const plantCatrg = document.createElement("span");
    plantCatrg.textContent = plant.category;
    plantCatrg.value = plant.category;
    plantCatrg.classList = "w-fit rounded-md bg-green-900/30 px-2 py-1 text-xs text-green-400"
    //STATISTICS SPAN
    const plantStatus = document.createElement("span");
    plantStatus.classList = "mt-3 flex flex-col gap-2 text-sm text-zinc-300"

    const plantStock = document.createElement("small");
    plantStock.textContent = `quantity:${plant.quantity}`

    const plantPrice = document.createElement("small");
    plantPrice.textContent = `price:${plant.price}`

    const plantExposition = document.createElement("small");
    plantExposition.textContent = `exposition:${plant.exposition}`

    plantStatus.append(plantStock, plantPrice, plantExposition);
    //STATISTICS SPAN

    const LowerCardsDiv = document.createElement("div");
    LowerCardsDiv.classList = "flex flex-1 flex-col gap-2 p-3";
    LowerCardsDiv.append(plantName, plantScienName, plantCatrg, plantStatus)

    const actionSpn = document.createElement("span");
    actionSpn.classList = "mt-auto flex items-center justify-between border-t border-zinc-700 p-3"

    const editeBtn = document.createElement("button");
    editeBtn.textContent = "edite";
    editeBtn.classList =  "rounded-md border border-zinc-600 px-4 py-2 text-sm text-zinc-200 transition hover:bg-zinc-700";

    const deletBtn = document.createElement("button");
    deletBtn.textContent = "delete";
    deletBtn.classList = "rounded-md border border-red-900 px-4 py-2 text-sm text-red-400 transition hover:bg-red-900/30"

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
