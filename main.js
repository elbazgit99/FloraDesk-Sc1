// import * as Papi from "./API/plantsApi.js";
// import * as Wapi from "./API/weatherApi.js"
import * as home from './UI/home.js'
import * as weather from './UI/weather.js'

export async function App(){
  await home.homeInit()
  await weather.weatherInit()
}
App()