import axios from 'axios';
import React, { useState } from 'react'
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {useNavigate} from "react-router-dom"




const Rooms = () => {

  const [products, setproducts] = useState([])
  const navigate=useNavigate()



const getall=async()=>{
    try {

        const res=await axios.get("http://localhost:2003/api/v1/rooms/getroom")

        setproducts(res.data.room)
        
    } catch (error) {
        console.log(error);
        
        
    }
}

useEffect(() => {
  getall()
}, [])

  return (
      <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
            
                * {
                    font-family: 'Poppins', sans-serif;
                }
            `}</style>
            <h1 className="text-3xl font-semibold text-center mx-auto mt-[20px]">POPULAR ROOMS</h1>
            <p className="text-sm text-slate-500 text-center mt-2 max-w-lg mx-auto">
                Stay ahead of the curve with fresh content on code, design, startups, and everything in between.
            </p>
            
            <div className="flex items-center justify-center gap-8 pt-12">

              {
                products?.map((items)=>(

                   <div onClick={()=>navigate(`/product/${items._id}`)} key={items._id} className="max-w-72 w-full hover:-translate-y-0.5 transition duration-300">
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

export default Rooms