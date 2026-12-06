// import * as Papi from '../API/plantsApi.js'
import * as Wapi from '../API/weatherApi.js'

export async function weatherInit() {
  await Wapi.getWeatherData()
  
}weatherInit()


