import React from 'react'
import { useState } from 'react'
import { toast } from 'react-toastify'
import axios from "axios"
import { useAuth } from '../context/Admin'
import { useNavigate } from 'react-router-dom'

const CreateHotel = () => {
    const [auth]=useAuth()
  const API=import.meta.env.VITE_API
    const [hotelname, sethotelname] = useState("")
    const [hoteladdress, sethoteladdress] = useState("")
    const [rating, setrating] = useState("")
     const [price, setprice] = useState("")
      const [amenities, setamenities] = useState("")
       const [owner, setowner] = useState("")
        const [contact, setcontact] = useState("")
       
        const [image, setimage] = useState(null)
        const navigate=useNavigate()


        const onSubmitHandler=async(e)=>{
              e.preventDefault()
            try {


                const formdata=new FormData()

                formdata.append("hotelname",hotelname)
                  formdata.append("price",price)
                    formdata.append("rating",rating)
                      formdata.append("amenities",amenities)
                        formdata.append("hoteladdress",hoteladdress)
                         formdata.append("contact",contact)
                          formdata.append("owner",owner)
                            formdata.append("image",image)



                const res=await axios.post(`http://localhost:2003/api/v1/hotels/createhotel`,formdata,{
                    headers:{
                        authorization:auth?.token
                    }
                })

                if(res.data.success){
                    toast.success(res.data.message)
                    navigate("/allhotels")

                }else{
                    toast.error(res.data.message)
                }
                
            } catch (error) {
                console.log(error);
                
                
            }
        }



  return (
    <div className="py-10 flex flex-col justify-between bg-white">
            <form onSubmit={onSubmitHandler} className="md:p-10 p-4 space-y-5 max-w-lg">
                <div>
                    <p className="text-base font-medium">Product Image</p>
                    <div className="flex flex-wrap items-center gap-3 mt-2">
                        <label>
                            <img src={!image?"upload":URL.createObjectURL(image)} className='w-[200px] h-[200px] border-2 border-black'/>
                            <input hidden type="file" onChange={(e)=>setimage(e.target.files[0])}/>
                        </label>
                       
                            
                        
                    </div>
                </div>
                <div className="flex flex-col gap-1 max-w-md">
                    <label className="text-base font-medium" htmlFor="product-name">Hotel Name</label>
                    <input onChange={(e)=>sethotelname(e.target.value)} value={hotelname} id="product-name" type="text" placeholder="Type here" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" required />
                </div>

                 <div className="flex flex-col gap-1 max-w-md">
                    <label className="text-base font-medium" htmlFor="product-name">Owner Name</label>
                    <input onChange={(e)=>setowner(e.target.value)} value={owner} id="product-name" type="text" placeholder="Type here" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" required />
                </div>
                <div className="flex flex-col gap-1 max-w-md">
                    <label className="text-base font-medium" htmlFor="product-description">Hotel Address</label>
                    <textarea onChange={(e)=>sethoteladdress(e.target.value)} value={hoteladdress} id="product-description" rows={4} className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 resize-none" placeholder="Type here"></textarea>
                </div>
            
                <div className="flex items-center gap-5 flex-wrap">
                    <div className="flex-1 flex flex-col gap-1 w-32">
                        <label className="text-base font-medium" htmlFor="product-price">Rating</label>
                        <input onChange={(e)=>setrating(e.target.value)} value={rating} id="product-price" type="number" placeholder="0" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" required />
                    </div>
                    <div className="flex-1 flex flex-col gap-1 w-32">
                        <label className="text-base font-medium" htmlFor="offer-price"> Price</label>
                        <input  onChange={(e)=>setprice(e.target.value)} value={price} id="offer-price" type="number" placeholder="0" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" required />
                    </div>

                     <div className="flex-1 flex flex-col gap-1 w-32">
                        <label className="text-base font-medium" htmlFor="offer-price"> PhoneNo:</label>
                        <input  onChange={(e)=>setcontact(e.target.value)} value={contact} id="offer-price" type="number" placeholder="+91-" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" required />
                    </div>

                </div>

                   <div className="flex flex-col gap-1 max-w-md">
                    <label className="text-base font-medium" htmlFor="product-description">Hotel Amenenities</label>
                    <textarea onChange={(e)=>setamenities(e.target.value)} value={amenities} id="product-description" rows={4} className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 resize-none" placeholder="Type here"></textarea>
                </div>
                <button type="submit" className="px-8 py-2.5 bg-indigo-500 text-white font-medium rounded">ADD</button>
            </form>
        </div>
  )
}

export default CreateHotel