// import * as Papi from '../API/plantsApi.js'
import * as Wapi from '../API/weatherApi.js'

export async function weatherInit() {
  await Wapi.getCities()
  displayCities()
  
}

export const weatherPage = document.getElementById('weatherPage')
export const backHomeBtn = document.getElementById('backHomeBtn');
export const searchCitiesInput = document.getElementById('searchCitiesInput')

function SetLetters(name) { return /^\p{L}+(?: \p{L}+)*$/u.test(name);}

const citiesWrapper = document.getElementById('citiesWrapper')

export function displayCities(citiesArr = Wapi.citiesDb, langue = 'en'){
  citiesWrapper.replaceChildren()

  citiesArr.forEach(city => {
    const cityName = document.createElement('p')

    if (city.names == langue) {
      cityName.textContent = city.names[langue] //BRACKET NOTATION
    }

    citiesWrapper.append(cityName)
  })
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


searchCitiesInput.addEventListener('input', (event) => {
  const citiessearchValue = event.target.value.toLowerCase();

  const filteredCities = Wapi.citiesDb.filter(city => {
    return  city.names.en.toLowerCase().includes(citiessearchValue) ||
            city.names.fr.toLowerCase().includes(citiessearchValue) ||
            city.names.ar?.includes(event.target.value) //optional chainin
  })

  displayCities(filteredCities)

});