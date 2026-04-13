import React, { useEffect } from 'react'
import { useState } from 'react'
import { toast } from 'react-toastify'
import axios from "axios"
import { useAuth } from '../context/Admin'
import { useNavigate } from 'react-router-dom'

const AddRoom = () => {
  const [auth]=useAuth()
  const API=import.meta.env.VITE_API
    const [roomtype, setroomtype] = useState("")
    const [description, setdescription] = useState("")
     const [pricepernight, setpricepernight] = useState("")
      const [amenities, setamenities] = useState("")
       const [hotel, sethotel] = useState("")
        const [isAvailable, setisAvailable] = useState(false)
        const [hotelcat,sethotelcat]=useState([])
       
        const [image1, setimage1] = useState(null)
        const [image2, setimage2] = useState(null)
        const [image3, setimage3] = useState(null)
        const [image4, setimage4] = useState(null)

        const navigate=useNavigate()


        const onSubmitHandler=async(e)=>{
              e.preventDefault()
            try {


                const formdata=new FormData()

                formdata.append("roomtype",roomtype)
                  formdata.append("pricepernight",pricepernight)
                      formdata.append("amenities",amenities)
                        formdata.append("description",description)
                         formdata.append("isAvailable",isAvailable)
                          formdata.append("hotel",hotel)
                            formdata.append("image1",image1)
                             formdata.append("image2",image2)
                              formdata.append("image3",image3)
                               formdata.append("image4",image4)



                const res=await axios.post(`http://localhost:2003/api/v1/rooms/createroom`,formdata,{
                    headers:{
                        authorization:auth?.token
                    }
                })

                if(res.data.success){
                    toast.success(res.data.message)
                    navigate("/rooms")

                }else{
                    toast.error(res.data.message)
                }
                
            } catch (error) {
                console.log(error);
                
                
            }
        }

const getall=async()=>{
    try {

        const res=await axios.get("http://localhost:2003/api/v1/hotels/gethotel")

        sethotelcat(res.data.hotel)
        
    } catch (error) {
        console.log(error);
        
        
    }
}

useEffect(() => {
  getall()
}, [])



  return (
    <div className="py-10 flex flex-col justify-between bg-white">
            <form onSubmit={onSubmitHandler} className="md:p-10 p-4 space-y-5 max-w-lg">
                <div>
                    <p className="text-base font-medium">Product Image</p>
                    <div className="flex flex-wrap items-center gap-3 mt-2">
                        <label>
                            <img src={!image1?"upload":URL.createObjectURL(image1)} className='w-[200px] h-[200px] border-2 border-black'/>
                            <input hidden type="file" onChange={(e)=>setimage1(e.target.files[0])}/>
                        </label>

                          <label>
                            <img src={!image2?"upload":URL.createObjectURL(image2)} className='w-[200px] h-[200px] border-2 border-black'/>
                            <input hidden type="file" onChange={(e)=>setimage2(e.target.files[0])}/>
                        </label>

                          <label>
                            <img src={!image3?"upload":URL.createObjectURL(image3)} className='w-[200px] h-[200px] border-2 border-black'/>
                            <input hidden type="file" onChange={(e)=>setimage3(e.target.files[0])}/>
                        </label>

                          <label>
                            <img src={!image4?"upload":URL.createObjectURL(image4)} className='w-[200px] h-[200px] border-2 border-black'/>
                            <input hidden type="file" onChange={(e)=>setimage4(e.target.files[0])}/>
                        </label>
                       
                            
                        
                    </div>
                </div>
                <div className="flex flex-col gap-1 max-w-md">
                    <label className="text-base font-medium" htmlFor="product-name">Room Type</label>
                    <input onChange={(e)=>setroomtype(e.target.value)} value={roomtype} id="product-name" type="text" placeholder="Type here" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" required />
                </div>

                 
                <div className="flex flex-col gap-1 max-w-md">
                    <label className="text-base font-medium" htmlFor="product-description">Hotel Description</label>
                    <textarea onChange={(e)=>setdescription(e.target.value)} value={description} id="product-description" rows={4} className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 resize-none" placeholder="Type here"></textarea>
                </div>
            
                <div className="flex items-center gap-5 flex-wrap">
                    
                    <div className="flex-1 flex flex-col gap-1 w-32">
                        <label className="text-base font-medium" htmlFor="offer-price"> Price Per Night</label>
                        <input  onChange={(e)=>setpricepernight(e.target.value)} value={pricepernight} id="offer-price" type="number" placeholder="0" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" required />
                    </div>

                </div>

                 <div className="w-full flex flex-col gap-1">
                    <label className="text-base font-medium" htmlFor="category">Category</label>
                    <select onChange={(e)=>sethotel(e.target.value)} value={hotel} id="category" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40">
                        <option >Select Hotel</option>
                     { hotelcat?.map((item) => (
                            <option key={item._id} value={item._id}>{item.hotelname}</option>
                        ))}
                    </select>
                </div>

                   <div className="flex flex-col gap-1 max-w-md">
                    <label className="text-base font-medium" htmlFor="product-description">Room Amenenities</label>
                    <textarea onChange={(e)=>setamenities(e.target.value)} value={amenities} id="product-description" rows={4} className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 resize-none" placeholder="Type here"></textarea>
                </div>
                <div class="flex flex-wrap items-center justify-center gap-6 md:gap-14">

              <label className="flex gap-3 items-center cursor-pointer">
  <input onChange={(e)=>setisAvailable(e.target.checked)}  type="checkbox" defaultChecked className="hidden peer" />
  <span className="w-5 h-5 border border-slate-300 rounded relative flex items-center justify-center peer-checked:border-blue-600 peer-checked:bg-blue-600">
    <svg width={11} height={8} viewBox="0 0 11 8" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="m10.092.952-.005-.006-.006-.005A.45.45 0 0 0 9.43.939L4.162 6.23 1.585 3.636a.45.45 0 0 0-.652 0 .47.47 0 0 0 0 .657l.002.002L3.58 6.958a.8.8 0 0 0 .567.242.78.78 0 0 0 .567-.242l5.333-5.356a.474.474 0 0 0 .044-.65Zm-5.86 5.349V6.3Z" fill="#F5F7FF" stroke="#F5F7FF" strokeWidth=".4" />
    </svg>
  </span>
  <span className="text-gray-700 select-none">Available</span>
</label>

</div>
                <button type="submit" className="px-8 py-2.5 bg-indigo-500 text-white font-medium rounded">ADD</button>
            </form>
        </div>
 
  )
}

export default AddRoom