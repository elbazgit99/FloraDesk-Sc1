import axios from "axios";
import * as UI from '../UI/weather.js'

let weatherDb = []


//Axios automatically converts params into URL query parameters.
// axios.get(geocodingURL, {
  //   params: {
    //     name: "Casablanca"
    //   }
    // });
    // and generates a url similare to // https://geocoding-api.open-meteo.com/v1/search?name=Casablanca
    //params It adds query parameters to the URL. 


// Geocoding API: Convert a city name into latitude and longitude.
// Forecast API: Use those coordinates to retrieve weather information.
const geocodingURL = "https://geocoding-api.open-meteo.com/v1/search"
const weatherURL = "https://api.open-meteo.com/v1/forecast"
const citiesURL = "https://raw.githubusercontent.com/mehdibo/morocco-cities/master/cities-norel.json";
"https://github.com/mehdibo/morocco-cities/blob/master/all.json"






// export async function getWeatherData(latitude, longitude) {
//   const params = {
//   params: {
//     latitude,
//     longitude,
//     current: [
//       "temperature_2m",
//       "relative_humidity_2m",
//       "wind_speed_10m",
//       "apparent_temperature",
//       "is_day",
//       "precipitation"
//     ].join(","),
//     timezone: "auto",
//     temperature_unit: "celsius",
//     wind_speed_unit: "kmh"
//   }
// }
// try {
//   console.log("Latitude:", latitude);
//   console.log("Longitude:", longitude);
//   const { data } = await axios.get(weatherURL,params)
//   weatherDb = data
//   console.log(weatherDb);
//   return weatherDb
  
// } catch (error) {
//   console.log("no weather featched",error);
//   //is try catch catch errors
// }
// }
// // getWeatherData()