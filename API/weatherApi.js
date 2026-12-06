import axios from "axios";
import { plantsDb } from "./plantsApi";
import * as UI from '../UI/weather.js'

const geocodingURL = "https://geocoding-api.open-meteo.com/v1/search"
const weatherURL = "https://api.open-meteo.com/v1/forecast"
const citiesURL = "https://raw.githubusercontent.com/mehdibo/morocco-cities/master/cities-norel.json";


export async function getWeatherData(latitude, longitude) {
  const params = {
  params: {
    latitude,
    longitude,
    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "wind_speed_10m",
      "apparent_temperature",
      "is_day",
      "precipitation"
    ].join(","),
    timezone: "auto",
    temperature_unit: "celsius",
    wind_speed_unit: "kmh"
  }
}
try {
  console.log("Latitude:", latitude);
  console.log("Longitude:", longitude);
  const {data} = await axios.get(weatherURL,params)
  plantsDb = data
  console.log(plantsDb);
  
} catch (error) {
  console.log("no weather featched",error);
  //is try catch catch errors
}
}
// getWeatherData()