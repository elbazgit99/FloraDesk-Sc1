import axios from "axios";
import * as ui from '../UI/home.js'

export let plantsDb = []

const url = 'http://localhost:5173/db/data.json'

export async function getData(){
  try {
    const {data} = await  axios.get(url)
    console.log(data);
    
    plantsDb = data
    console.log(plantsDb);
    
    ui.displayPlants()
    return plantsDb


  } catch (error) {
    if (error.response) { //Server error (400 >>, 500)	error.response
      console.log(error.response.data);
      console.log(error.response.status);
    }else if(error.request){
      console.log("no response");
    }else{
      console.log(error.message);
      
    }
    
  }
}

// export async searchData(){
//   const {data} = await axios.get(url)
  
// }
