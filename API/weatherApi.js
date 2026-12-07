import axios from "axios";

let weathert = []

const WEATHER_URL = "https://api.open-meteo.com/v1/forecast"

// Display the current temperature.
// Display wind speed.
// Display precipitation.
// Display a simple plant-care recommendation based on weather conditions.
// Example: risk of rain → reduce outdoor watering.
// Example: strong heat → monitor plant hydration.
// Include a loading indicator and a clear error message if the request fails.

export async function getWeatherData(latitude,longitude){
  const OPTIONS = {
    params :{
      latitude : latitude,
      longitude : longitude,
      current: "temperature_2m,relative_humidity_2m,wind_speed_10m",
      daily: "temperature_2m_max,temperature_2m_min,precipitation_probability_max",
      // forecast_days : 3,
      timezone : 'auto',
    }
  }
  try {
    const {data} = await axios.get(WEATHER_URL, OPTIONS)
    console.log(data.daily);
    
    return data 
    
  } catch (error) {
    console.log(error);
    
  }
}
