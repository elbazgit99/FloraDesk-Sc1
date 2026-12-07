import axios from "axios";


// Read the selected city's name.
// Call getGeoCoding() from geoApi.js.
// Receive the latitude and longitude.

export let geoDb = []

const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search"

export async function getGeoCodingData(cityName){
  const GEO_OPTIONS = {
    params : {
      name : cityName,
    }
  }
  try {
    // Axios automatically converts this into a URL similar to: https://geocoding-api.open-meteo.com/v1/search?name=Casablanca
    const {data} = await axios.get(GEO_URL,GEO_OPTIONS)

    const {latitude, longitude} = data.results[0]  
    if (!data.results || data.results.length === 0) {
      return null 
    }
    return {latitude, longitude}
    
  } catch (error) {
    console.log(error.message);
    
  }
}
