import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/Auth'
import { useNavigate } from 'react-router-dom'

const Seeboooking = () => {
  const API=import.meta.env.VITE_API
  const [seebooking, setseebooking] = useState([])
  const [auth]=useAuth()
  const navigate=useNavigate()

  const getbooking=async()=>{
    try {
      const res=await axios.get(`${API}/bookings/my`,{
        headers:{
          authorization:auth?.token
        }
      })

        console.log("booking",res.data);

      setseebooking(res.data.booking)
      
    } catch (error) {
      console.log(error);
      
      
    }
  }


  useEffect(() => {
    if(auth?.token){
      getbooking()
    }
  }, [auth?.token])



  

 
    return (
        <div className="md:p-10 p-4 space-y-4">
            <h2 className="text-lg font-medium">MY Booking</h2>


       {
        !auth?.user && <h1>PLZZ LOGIN TO SEE YOUR BOOKING OR</h1> 
       }

            {seebooking.length===0 && <h1>BOOK ROOM TO SEE YOUR BOOKING</h1>}
            {seebooking?.map((order, index) => (
                <div onClick={()=>navigate(`/product/${order._id}`)} key={index} className="flex flex-col md:grid md:grid-cols-[2fr_1fr_1fr_1fr] md:items-center gap-5 p-5 max-w-4xl rounded-md border border-gray-300 text-gray-800">
                    <div className="flex gap-5">
                        <img  src={order.room.image1} className='w-[100px] h-[100px]' />
                        <div className='flex flex-col'>
                        <h1 className='font-bold'>{order.hotel.hotelname} </h1>
                        <h3 className='text-blue-600 font-bold'>{order.room.roomtype}</h3>
                        <p>{order?.hotel?.hoteladdress}</p>
                        <p>{order.person}</p>
                        </div>
                       
                    </div>

                    <div className="text-sm">
                        <p className='font-medium mb-1'>
                          checkIn:{new Date(order.checkIn).toLocaleString()}
                        </p>

                        <p className='font-medium mb-1'>
                          checkOut:{new Date(order.checkOut).toLocaleString()}
                        </p>
                       
                    </div>

                    <p className="font-medium text-base my-auto text-black/70">${order.totalPrice}</p>

                    <div className="flex flex-col text-sm">
                        <p>Method: {order.paymentMethod}</p>
                        <p>Payment: {order.isPaid ? "Paid" : "Pending"}</p>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default Seeboooking