import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import { db } from "./db.js"
import userRoutes from "./routes/userRoutes.js"
import hotelRoutes from "./routes/hotelRoutes.js"
import roomRoutes from "./routes/roomRoutes.js"
import bookingRoutes from "./routes/bookingRoutes.js"
dotenv.config()

const app=express()

//middlewears
app.use(cors())
app.use(express.json())


app.get("/",(req,res)=>{
   return res.json({connted})
})
db()

//server

app.use("/api/v1/users",userRoutes)
app.use("/api/v1/hotels",hotelRoutes)
app.use("/api/v1/rooms",roomRoutes)
app.use("/api/v1/bookings",bookingRoutes)


const port=process.env.PORT



app.listen(port,()=>console.log(`server is running on ${port}`)
)