import axios from "axios";

let plantsDb = []

const url = 'db/data.json'

export async function getData(){
  try {
    const {data} = await  axios.get(url)
    plantsDb = data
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
