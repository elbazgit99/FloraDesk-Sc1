import * as city from '../API/citiesApi.js'
import {getGeoCodingData} from '../API/geoApi.js'
import { getWeatherData} from '../API/weatherApi.js'
import * as weth from '../API/weatherApi.js'

export async function weatherInit() {
  await city.getCitiesData()
  displayCities()
  
}
export function titleValidator() {
  let msg = document.querySelector(".msg");
  let titleValue = titleInpt.value;
  localStorage.setItem("ticketTitle", titleValue);
  try {
    msg.textContent = "";
    titleInpt.style.outline = "";
    setRequired(titleInpt, true); //useless
    SetMaxLength(titleInpt, 100);
    if (titleValue.trim() == ``) {
      throw new Error(`ticket title is a must`);
    }
    if (!SetLetters(titleValue)) {
      throw new Error(
        `Invalid title, Only Letters are valid`,
        (titleInpt.style.outline = "solid 1px red"),
      );
    }
    return true;
  } catch (error) {
    msg.textContent = error.message;
    return false;
  }
}
export const weatherPage = document.getElementById('weatherPage')
export const backHomeBtn = document.getElementById('backHomeBtn');
export const searchCitiesInput = document.getElementById('searchCitiesInput')
export const weatherSearchContainer = document.getElementById('weatherSearchContainer')

function SetLetters(name) { return /^\p{L}+(?: \p{L}+)*$/u.test(name);}

const citiesSelection = document.getElementById('citiesSelection')

export function displayCities(citiesArr = city.citiesDb, langue = 'en'){
  const cityHolder = document.createElement('option')
  cityHolder.textContent = `Select city...`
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
  //comes with params getGeoCodingData(cityName)
  const geoCordinates = await getGeoCodingData(selectedCity)
  // With await, JavaScript waits until the Promise settles before continuing.
  const weatherData =  await getWeatherData(geoCordinates.latitude,geoCordinates.longitude)
  console.log(weatherData); //undefined
  
  return geoCordinates
}





searchCitiesInput.addEventListener('input', (event) => {
  const citiessearchValue = event.target.value.toLowerCase();

  const filteredCities = city.citiesDb.filter(city => {
    return  city.names.en.toLowerCase().includes(citiessearchValue) ||
            city.names.fr.toLowerCase().includes(citiessearchValue) ||
            city.names.ar?.includes(event.target.value) //optional chainin


  })
  displayCities(filteredCities)

});