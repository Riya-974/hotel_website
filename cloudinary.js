import {v2 as cloudinary} from "cloudinary"
import dotenv from "dotenv"
dotenv.config()
import fs from "fs"

const uploadcloudinary=async(filePath)=>{
    cloudinary.config({

        cloud_name:process.env.CLOUD_NAME,
        api_key:process.env.API_KEY,
        api_secret:process.env.API_SECRET
    })

    try {

        if (!filePath) return null

        const uploadResult=await cloudinary.uploader.upload(filePath)
        fs.unlinkSync(filePath)
        return uploadResult.secure_url
        
    } catch (error) {

        if(fs.existsSync(filePath)) fs.unlinkSync(filePath)
            console.log({message:"clodinary upload fail",error});
        return null
            
        
    }
}


export default uploadcloudinary