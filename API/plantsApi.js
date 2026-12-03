import axios from "axios";
import * as ui from '../UI/home.js'

export let plantsDb = []

const url = 'http://localhost:5173/server/data.json'

export async function getData(){
  try {
    const {data} = await  axios.get(url)
    
    plantsDb = data.plants
    console.log(plantsDb);
    
    ui.displayPlants()
    KPIsStatistics()
    return plantsDb


  } catch (error) {
    if (error.response) { //Server error (400 >>, 500)	error.response
      console.log(error.response.data);
      console.log(error.response.status);
    }else if(error.request){
      console.log("no response");
    }else{
      console.log(error.message);
      
    }
    
  }
}

export function KPIsStatistics(){
  const itemsInStock = document.querySelector('.itemsInStock')
  itemsInStock.textContent = plantsDb.length

  // acc the first value, (plant = currentValue which is the intire values )
  const quantities = plantsDb.reduce((acc, plant) => {
    const {quantity} = plant
    return acc + quantity
  }, Number())
  const unitsInStock = document.querySelector('.unitsInStock')
  unitsInStock.textContent = quantities
  // console.log("quantities",quantities);
  const prices = plantsDb.reduce((acc, plant) => {
    const {price} = plant
    return price + acc
  },0)
  const inventoryValue = document.querySelector('.inventoryValue')
  inventoryValue.textContent = `${prices} DH`
 // const { quantity } = plantsDb tries to find a property named quantity directly on the array. But your quantity property belongs to each plant object inside the array.
 //Rule to remember: map() transforms; reduce() accumulates.
//in stock review
  let units = plantsDb.filter(plant => plant.quantity == 0)
  console.log(units);
 
 
// const  quantities = plantsDb.map(({quantity}) => quantity) then i need reduce to calcualte the total
  
}
