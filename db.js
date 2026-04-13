import mongoose from "mongoose"

export const db=()=>{
    try {

         mongoose.connect(process.env.MONGO_URL,{
            dbName:"Hotel_website"
        
    })

    console.log("MONGODB IS CONNNECTED");
    
        
    } catch (error) {
        console.log(error);
        
        
    }
   
}