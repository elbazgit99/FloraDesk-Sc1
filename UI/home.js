import * as Papi from '../API/plantsApi'
import * as Wapi from '../API/weatherApi'

const plantCardsWrapper = document.getElementById('plantCardsWrapper')

export function displayPlants(plantsArr = Papi.plantsDb){
  
  // plantCardsWrapper.replaceChildren()
  plantsArr.forEach(plant => {
    console.log(plant);
    
    const planCard = document.createElement('article')
    planCard.classList = "border-2 border-gray-700"

    plantCardsWrapper.append(planCard)
  })
  
}


