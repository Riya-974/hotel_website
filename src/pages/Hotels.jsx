import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import {useNavigate} from "react-router-dom"
import axios from "axios"


const Hotels = () => {

  const [products, setproducts] = useState([])
  const navigate=useNavigate()


const getall=async()=>{
    try {

        const res=await axios.get("http://localhost:2003/api/v1/hotels/gethotel")

        setproducts(res.data.hotel)
        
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
            <h1 className="text-3xl font-semibold text-center mx-auto">MOST PICKED HOTELS</h1>
            <p className="text-sm text-slate-500 text-center mt-2 max-w-lg mx-auto">A visual collection of our most recent works - each piece crafted with intention, emotion, and style.</p>
            <div className="flex flex-wrap items-center justify-center mt-12 gap-4 max-w-5xl mx-auto">

              {
                products?.map((items)=>(

                  <div onClick={()=>navigate(`/hotel/${items._id}`)} key={items._id} className="relative group rounded-lg overflow-hidden">
                    <img src={items.image} alt="image" className="size-56 object-cover object-top" />
                    <div className="absolute inset-0 flex flex-col justify-end p-4 text-white bg-black/50 opacity-100 md:opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <h1 className="text-xl font-medium">{items.hotelname}</h1>
                              <p className=" text-sm w-[50px]">{items.hoteladdress}</p>
                              <p>Rs {items.price}/-</p>
                              
                      
                    </div>
                     </div>

                ))
              }
                
               
               
               
                
               
            </div>
        </>
    );
}

export default Hotels