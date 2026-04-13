import React from 'react'
import { useState } from 'react'
import {useParams} from "react-router-dom"
import axios from "axios"
import { useEffect } from 'react'

const Cathotel = () => {

    const [hotel,sethotel] = useState([])
    const [room, setroom] = useState([])
    const API=import.meta.env.VITE_API
    const params=useParams()

    const cathotel=async()=>{
        try {

            const res=await axios.get(`${API}/rooms/hotelcat/${params.id}`)
            sethotel(res.data.hotel)

            setroom(res.data.room)

            
        } catch (error) {
            console.log(error);
            
            
        }
    }


    useEffect(() => {

        if(params.id){
            cathotel()
        }
     
    }, [params.id])
    

  return (
     <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
            
                * {
                    font-family: 'Poppins', sans-serif;
                }
            `}</style>
            <h1 className="text-3xl font-semibold text-center mx-auto">Latest Blog</h1>
            <p className="text-sm text-slate-500 text-center mt-2 max-w-lg mx-auto">
                Stay ahead of the curve with fresh content on code, design, startups, and everything in between.
            </p>


            {
                <h1 className='text-3xl font-bold text-center'>{room.length===0?"NO ROOMS FOUND":`${room.length} ROOM`}</h1>
            }
            
            <div className="flex items-center justify-center gap-8 pt-12">

              {
                room?.map((items)=>(

                   <div key={items._id} className="max-w-72 w-full hover:-translate-y-0.5 transition duration-300">
                    <img className="rounded-xl" src={items.image1} />
                    <h3 className="text-base text-slate-900 font-medium mt-3">Color Psychology in UI: How to Choose the Right Palette</h3>
                    <p className="text-xs text-indigo-600 font-medium mt-1">UI/UX design</p>
                </div>

                ))
              }
               
               
            </div>
        </>
  )
}

export default Cathotel