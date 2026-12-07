import axios from "axios";

export let plantsDb = []

// • Context: In the add form, if the user enters a name that already exists in the list of cards, display an error message

const URL = '/server/plants.json'

export async function getData(){
  try {
    const {data} = await  axios.get(URL)
    
    plantsDb = data.plants
    console.log(plantsDb);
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






