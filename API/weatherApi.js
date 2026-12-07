import axios from "axios";

let weathert = []

const WEATHER_URL = "https://api.open-meteo.com/v1/forecast"


export async function getWeatherData(latitude,longitude){
  try {
    const {data} = axios.get(WEATHER_URL)
    console.log(data);
    
    return data
    
  } catch (error) {
    console.log(error);
    
  }
}
getWeatherData()