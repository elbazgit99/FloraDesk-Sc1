import * as city from '../API/citiesApi.js'
import {getGeoCodingData} from '../API/geoApi.js'
import { getWeatherData} from '../API/weatherApi.js'
import { saveLocalStorage, getLocalStorage } from '../storage/local.js';


export async function weatherInit() {
  await city.getCitiesData()
  displayCities()

  const savedCity = getLocalStorage('selectedCity')
  citiesSelection.value = savedCity
  citiesSelection.dispatchEvent(new Event('change'))
  
}


export const weatherPage = document.getElementById('weatherPage')
export const backHomeBtn = document.getElementById('backHomeBtn');
export const searchCitiesInput = document.getElementById('searchCitiesInput')
export const weatherSearchContainer = document.getElementById('weatherSearchContainer')

const cityErrorModal = document.getElementById('cityErrorModal');
const closeCityErrorModal = document.getElementById('closeCityErrorModal');



const citiesSelection = document.getElementById('citiesSelection')

export function displayCities(citiesArr = city.citiesDb, langue = 'en'){
  const cityHolder = document.createElement('option')
  cityHolder.textContent = `Your City`
  cityHolder.selected
  cityHolder.disabled
  citiesSelection.replaceChildren()

  
  citiesArr.forEach(city => {
    const cityName = document.createElement('option')
    cityName.classList.add('optionsStyle')
    cityName.textContent = city.names[langue] //BRACKET NOTATION vs DOT NOTATION
  
    citiesSelection.append(cityHolder, cityName)
  })
}

// selectedCity gets the selected option's value.
// .find() retrieves the corresponding city object from citiesDb.
// getGeoCodingData() sends the city name to Open-Meteo.
// coordinates receives the returned latitude and longitude.

  citiesSelection.addEventListener('change',selectCitesHandler)
  async function selectCitesHandler(event){
    const  selectedCity = event.target.value
    saveLocalStorage("selectedCity",selectedCity)

    const geoCordinates = await getGeoCodingData(selectedCity)
    if (!geoCordinates) {
       cityErrorModal.classList.remove('hidden');
      return null
    }
    // With await, JavaScript waits until the Promise settles before continuing.
    const weatherData =  await getWeatherData(geoCordinates.latitude,geoCordinates.longitude)
    const temperature = weatherData.current.temperature_2m
    const windSpeed = weatherData.current.wind_speed_10m
    const currentPrecipitation =  weatherData.current.precipitation
    console.log(currentPrecipitation);
    
    const humidity = weatherData.current.relative_humidity_2m
    displayWeather(temperature,windSpeed,currentPrecipitation,humidity)
    plantsCareAdvices(temperature, currentPrecipitation)
    
    return geoCordinates
  }



  export function displayWeather(temperature, windSpeed, currentPrecipitation,humidity){
  document.getElementById('currentTemperature').textContent = temperature
  document.getElementById('windSpeed').textContent = windSpeed
  document.getElementById('precipitation').textContent = currentPrecipitation
  document.getElementById('humidity').textContent = humidity

  }


// JavaScript calls getGeoCodingData() and waits for the coordinates.
// It creates the geoCordinates constant.
// It calls getWeatherData() and waits for the weather response.
// It creates the weatherData constant and assigns the returned object to it.
// return weatherData sends that object's value back to the caller.

searchCitiesInput.addEventListener('input', (event) => {
  const citiessearchValue = event.target.value.toLowerCase();

  const filteredCities = city.citiesDb.filter(city => {
    return  city.names.en.toLowerCase().includes(citiessearchValue) ||
            city.names.fr.toLowerCase().includes(citiessearchValue) ||
            city.names.ar?.includes(event.target.value) //optional chainin

  })
  displayCities(filteredCities)

});

// plant-care advice:
// - Rain risk → Reduce outdoor watering.
// - Strong heat → Monitor plant hydration.


export function plantsCareAdvices(temperature, currentPrecipitation){
  const advice = document.getElementById('plantCareAdvice')
  advice.textContent = ''
  if (currentPrecipitation > 0) {
    advice.textContent = `RAIN DETECTED : Reduce outdoore watering`
    advice.classList = 'text-red-600'
  }
  if (temperature >= 30) {
    advice.textContent += `STRONG HEAT DETECTED : Monitor plants hydration`
    advice.classList = 'text-red-600'
  }
  if (advice.textContent == '') {
    advice.textContent = `Continue regular plant care.`
    advice.classList = 'text-green-500'
  }
}

closeCityErrorModal.addEventListener('click', () => {
  cityErrorModal.classList.add('hidden');
});