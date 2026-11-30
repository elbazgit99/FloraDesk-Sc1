import * as Papi from '../API/plantsApi.js'
import * as Wapi from '../API/weatherApi.js'

async function homeInit() {
  await Papi.getData()
  
}homeInit()

const plantCardsWrapper = document.getElementById('plantCardsWrapper')

export function displayPlants(plantsArr = Papi.plantsDb){
  plantCardsWrapper.replaceChildren()
  console.log(plantsArr);
  for(let plant of plantsArr){
    
    const plantCards = document.createElement('article')
    plantCards.classList = "border-2 border-gray-700"
    plantCards.id = plant.id

    const badge = document.createElement('span')
    badge.textContent = "badge cretiria"

    const plantImg = document.createElement('img')
    plantImg.classList = "h-[20%] w-[20%]"
    plantImg.src = plant.image

    const upperCardsDiv = document.createElement('div')
    upperCardsDiv.append(badge,plantImg)

    //lower DIV
    
    const plantName = document.createElement('h5')
    plantName.textContent = plant.name
    plantName.value = plant.name

    const plantScienName = document.createElement('small')
    plantScienName.textContent = plant.scientificName
    plantScienName.value = plant.scientificName

    const plantCatrg = document.createElement('span')
    plantCatrg.textContent = plant.category
    plantCatrg.value = plant.category

    //STATISTICS SPAN
    const plantStatus = document.createElement('span')

    const plantStock = document.createElement('small')
    plantStock.textContent = plant.quantity
    
    const plantPrice = document.createElement('small')
    plantPrice.textContent = plant.price
    
    const plantExposition = document.createElement('small')
    plantExposition.textContent = plant.plantExposition

    plantStatus.append(plantStock, plantPrice, plantExposition)
    //STATISTICS SPAN

    const LowerCardsDiv = document.createElement('div')
    LowerCardsDiv.append(plantName, plantScienName, plantCatrg, plantStatus)

    const actionSpn = document.createElement('span')

    const editeBtn = document.createElement('button')
    const deletBtn = document.createElement('button')
    actionSpn.append(editeBtn, deletBtn)

    plantCards.append(upperCardsDiv,LowerCardsDiv, actionSpn)
    plantCardsWrapper.append(plantCards)
  }

  
}

