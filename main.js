import * as Papi from "./API/plantsApi";
import * as Wapi from "./API/weatherApi"

export async function init(){
  await Papi.getData()
  // await Wapi.getWeatherData()

}
init()