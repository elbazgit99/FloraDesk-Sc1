import * as home from './UI/home.js'
import * as weather from './UI/weather.js'
import { setSessionStorage, getSessionStorage } from './storage/session.js'
import { plantFormHandler } from './UI/home.js';


 async function App(){
  await home.homeInit()

// First visit: no saved page exists, so Home remains visible.
// Navigate to Weather: saves 'weatherPage'.
// Refresh: reads 'weatherPage' and restores Weather.
// Navigate back Home: saves 'homePage'.
// Refresh: reads 'homePage', so Home remains visible.

if (getSessionStorage('currentPage') === 'weatherPage') {
  await weatherPageHandler()
}
}App()

home.weatherBtn.addEventListener('click',weatherPageHandler )

async function weatherPageHandler() {
  setSessionStorage('currentPage','weatherPage')

    home.homePage.classList.add('hidden')
    weather.weatherPage.classList.remove('hidden')
    //after hide and display curresponding page new wait for the weather init to fullfiled
    await weather.weatherInit()
    // fullfield the hidd each btn not really needed in demand
    weather.backHomeBtn.classList.remove('hidden')
    home.weatherBtn.classList.add('hidden')
    home.filterBtnsSpn.classList.add('hidden')
  
    home.searchPlantsInput.classList.add('hidden')
    weather.weatherSearchContainer.classList.remove('hidden')
    weather.weatherSearchContainer.classList.add('flex')
    
    home.addCsvSpn.classList.add('hidden')
    home.KPIsSpn.classList.add('hidden')

}

weather.backHomeBtn.addEventListener('click',homePageHandler )
function homePageHandler() {
  setSessionStorage('currentPage','homePage')  

    weather.weatherPage.classList.add('hidden')
    home.homePage.classList.remove('hidden')
  
    home.weatherBtn.classList.remove('hidden')
    weather.backHomeBtn.classList.add('hidden')
    home.filterBtnsSpn.classList.remove('hidden')
  
    home.searchPlantsInput.classList.remove('hidden')
    weather.weatherSearchContainer.classList.add('hidden')
  
    home.addCsvSpn.classList.remove('hidden')
    home.KPIsSpn.classList.remove('hidden')

}



const plantForm = document.getElementById('plantForm')
plantForm.addEventListener('submit', plantFormHandler)