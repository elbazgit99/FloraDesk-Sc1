  import * as Papi from "../API/plantsApi.js";

  export async function homeInit() {
    await Papi.getData()
    displayPlants()
    KPIsStatistics()
  }

  export const openModalBtn = document.getElementById('openModal')
  export const plantsModal = document.getElementById('plantsModal')

  export const homePage = document.getElementById('homePage')
  export const weatherBtn = document.getElementById('weatherBtn')
  export const filterBtnsSpn = document.getElementById('filterSpn')
  export const searchPlantsInput = document.getElementById('searchPlantsInput')
  export const addCsvSpn = document.getElementById('addCsvSpn')
  export const KPIsSpn = document.getElementById('KPIs')

  const plantCardsWrapper = document.getElementById("plantCardsWrapper");
  export function displayPlants(plantsArr = Papi.plantsDb) {
    plantCardsWrapper.replaceChildren();

    for (let plant of plantsArr) {
      const plantCards = document.createElement("article");
      plantCards.classList = `h-[25rem] flex flex-col overflow-hidden rounded-xl bg-transparent hover:bg-zinc-800
      shadow-[0_0_0_0_#27272a] hover:shadow-[0_0_0_8px_#27272a]
      transition-[box-shadow,background-color] duration-300`
      plantCards.id = plant.id;

      const badge = document.createElement("span");
      badge.classList = `hidden absolute grid place-items-center top-2 left-2 w-26 
      h-6 rounded-full bg-zinc-800 px-3  text-xs font-semibold text-red-400`
      if (plant.quantity <= 5) {
        badge.textContent = `${plant.quantity} Plants Left`
        badge.classList.remove("hidden")
        
      }
      if (plant.quantity == 1) {
        badge.textContent = `${plant.quantity} Plant Left`
        badge.classList.remove("hidden")
      }

      const plantImg = document.createElement("img");
      plantImg.classList = "h-36 w-full object-cover";
      plantImg.src = plant.image;

      const upperCardsDiv = document.createElement("div");
      upperCardsDiv.classList = "relative flex flex-col gap-2 ";
      upperCardsDiv.append(badge, plantImg)

      //lower DIV
      const plantName = document.createElement("h5");
      plantName.textContent = plant.name;
      plantName.value = plant.name;
      plantName.classList = "text-lg font-semibold text-white"

      const plantScienName = document.createElement("small")
      plantScienName.textContent = plant.scientificName;
      plantScienName.value = plant.scientificName;
      plantScienName.classList = "text-sm italic text-zinc-400"

      const plantCatrg = document.createElement("span")
      plantCatrg.textContent = plant.category;
      plantCatrg.value = plant.category;
      plantCatrg.classList = "w-fit rounded-md bg-green-900/30 px-2 py-1 text-xs text-green-400"
      //STATISTICS SPAN
      const plantStatus = document.createElement("span");
      plantStatus.classList = "mt-3 flex flex-col gap-2 text-sm text-zinc-300"
      

      const plantStock = document.createElement("small")
      plantStock.textContent = `quantity :ㅤ${plant.quantity}`
    
      const plantPrice = document.createElement("small");
      plantPrice.textContent = `price :ㅤ${plant.price} DH`

      const plantExposition = document.createElement("small");
      plantExposition.textContent = `exposition :ㅤ${plant.exposition}`

      plantStatus.append(plantStock, plantPrice, plantExposition);
      //STATISTICS SPAN

      const LowerCardsDiv = document.createElement("div");
      LowerCardsDiv.classList = "flex flex-1 flex-col gap-2 p-3";
      LowerCardsDiv.append(plantName, plantScienName, plantCatrg, plantStatus)

      const actionSpn = document.createElement("span");
      actionSpn.classList = "flex gap-2 px-3 justify-start items-center h-fit border-t border-zinc-700 "

      const editeBtn = document.createElement("button");
      editeBtn.textContent = "Edit";
      editeBtn.classList =  " py-2 text-sm text-zinc-200 underline hover:bg-zinc-700";

      const deletBtn = document.createElement("button");
      deletBtn.textContent = "Delete";
      deletBtn.classList = "py-2  text-sm text-red-400 underline hover:bg-red-900/30"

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



  export function KPIsStatistics(){
    const itemsInStock = document.querySelector('.itemsInStock')
    const itemsInStockHandler = Papi.plantsDb.length
    itemsInStock.textContent = itemsInStockHandler
    
    const unitsInStock = document.querySelector('.unitsInStock')
    const unitsInStockHandler = Papi.plantsDb.reduce((acc, plant) => {
      const {quantity} = plant
      return acc + quantity
    }, Number())
    unitsInStock.textContent = unitsInStockHandler

    
    const inventoryValue = document.querySelector('.inventoryValue')
    const inventoryValueHandler = Papi.plantsDb.reduce((acc, plant) => {
      const {price} = plant
      const { quantity } = plant
      const total = price * quantity
      return total + acc
    },0)
    inventoryValue.textContent = `${inventoryValueHandler} DH`
  //Rule to remember: map() transforms; reduce() accumulates.

  const inStockReview = document.getElementById('inStockReview')
  const inStockReviewHandler = Papi.plantsDb.filter(plant => plant.quantity <= 5)
  console.log(inStockReviewHandler);

  inStockReview.textContent = inStockReviewHandler.length
  }

  openModalBtn.addEventListener('click', () => {
  plantsModal.style.display = "flex"
  })