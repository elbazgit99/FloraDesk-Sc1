import * as home from './UI/home.js'
import * as weather from './UI/weather.js'

const homePage = document.getElementById('homePage')
const weatherPage = document.getElementById('weatherPage')

const weatherBtn = document.getElementById('weatherBtn')
const backHomeBtn = document.getElementById('backHomeBtn');
const filterBtnsSpn = document.getElementById('filterSpn')

const searchPlantsInput = document.getElementById('searchPlantsInput')
const searchCitiesInput = document.getElementById('searchCitiesInput')
const addCsvSpn = document.getElementById('addCsvSpn')
const KPIsSpn = document.getElementById('KPIs')

// try to use cloneNode() and content prop
// - content accesses the template's stored HTML.
// - cloneNode(true) copies the elements and all their descendants.


 async function App(){
  await home.homeInit()
  // await weather.weatherInit()
}App()


weatherBtn.addEventListener('click', async () => {
  homePage.classList.add('hidden')
  weatherPage.classList.remove('hidden')
  //after hide and display curresponding page new wait for the weather init to fullfiled
  await weather.weatherInit()
  // fullfield the hidd each btn not really needed in demand
  backHomeBtn.classList.remove('hidden')
  weatherBtn.classList.add('hidden')
  filterBtnsSpn.classList.add('hidden')


  searchPlantsInput.classList.add('hidden')
  searchCitiesInput.classList.remove('hidden', 'w-full')
  addCsvSpn.classList.add('hidden')
  KPIsSpn.classList.add('hidden')
})

backHomeBtn.addEventListener('click', () => {
  weatherPage.classList.add('hidden')
  homePage.classList.remove('hidden')

  weatherBtn.classList.remove('hidden')
  backHomeBtn.classList.add('hidden')
  filterBtnsSpn.classList.remove('hidden')

  searchCitiesInput.classList.add('hidden')
  addCsvSpn.classList.remove('hidden')
  KPIsSpn.classList.remove('hidden')
})

