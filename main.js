import * as Papi from "./API/plantsApi.js";
import * as Wapi from "./API/weatherApi.js"

export async function App(){
  await Papi.getData()
  // await Wapi.getWeatherData()

}
App()