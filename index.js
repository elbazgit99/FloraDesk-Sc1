import * as home from './UI/home.js'
import * as weather from './UI/weather.js'


// try to use cloneNode() and content prop
// - content accesses the template's stored HTML.
// - cloneNode(true) copies the elements and all their descendants.


 async function App(){
  await home.homeInit()
  // await weather.weatherInit()
}App()


home.weatherBtn.addEventListener('click', async () => {
  home.homePage.classList.add('hidden')
  weather.weatherPage.classList.remove('hidden')
  //after hide and display curresponding page new wait for the weather init to fullfiled
  await weather.weatherInit()
  // fullfield the hidd each btn not really needed in demand
  weather.backHomeBtn.classList.remove('hidden')
  home.weatherBtn.classList.add('hidden')
  home.filterBtnsSpn.classList.add('hidden')


  home.searchPlantsInput.classList.add('hidden')
  weather.searchCitiesInput.classList.remove('hidden', 'w-full')
  home.addCsvSpn.classList.add('hidden')
  home.KPIsSpn.classList.add('hidden')
})

weather.backHomeBtn.addEventListener('click', () => {
  weather.weatherPage.classList.add('hidden')
  home.homePage.classList.remove('hidden')

  home.weatherBtn.classList.remove('hidden')
  weather.backHomeBtn.classList.add('hidden')
  home.filterBtnsSpn.classList.remove('hidden')

  weather.searchCitiesInput.classList.add('hidden')
  home.addCsvSpn.classList.remove('hidden')
  home.KPIsSpn.classList.remove('hidden')
})

