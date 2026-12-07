import axios from "axios";
import * as UI from '../UI/weather.js'


export let citiesDb = []
export let weatherDb = []


//Axios automatically converts params into URL query parameters.
// axios.get(geocodingURL, {
  //   params: {
    //     name: "Casablanca"
    //   }
    // });
    // and generates a url similare to // https://geocoding-api.open-meteo.com/v1/search?name=Casablanca
    //params It adds query parameters to the URL. 


// Method   If found	                                 If not found
// map()	  Returns a new array	                       Still returns an array
// find()	  Returns the first matching element	       undefined
// filter()	Returns an array of matching elements	    []


// One more thing to watch: if an Arabic name is null, .includes() will cause an error.
// so use optional chaining ?.


// Axios returns a response object containing several properties:
// 1. data — the response body (your JSON).
// 2. status — HTTP status code (e.g. 200).
// 3. statusText — HTTP status message.
// 4. headers — response headers.
// 5. config — request configuration.
// 6. request — the request object.


// Geocoding API: Convert a city name into latitude and longitude.
// Forecast API: Use those coordinates to retrieve weather information.
const citiesURL = '/server/cities.json';
const geocodingURL = "https://geocoding-api.open-meteo.com/v1/search"
const weatherURL = "https://api.open-meteo.com/v1/forecast"

export async function getCities(){
  try {
    const { data } = await axios.get(citiesURL)
    // You can use .map() to extract only the city names:
    citiesDb = data.cities.data
    console.log(citiesDb);
    
    return citiesDb
    
  } catch (error) {
    console.error(error.message)
  }
  
}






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