
import * as home from './UI/home.js'
import * as weather from './UI/weather.js'

export async function App(){
  await home.homeInit()
  await weather.weatherInit()

}App()

console.log(home.openModalBtn);
console.log(home.plantsModal);