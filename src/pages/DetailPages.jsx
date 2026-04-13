import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import {useParams} from "react-router-dom"
import axios from "axios"
import { IoLocationSharp } from "react-icons/io5";
import { IoMdCall } from "react-icons/io";
import { FaUser } from "react-icons/fa";
import { FaStar } from "react-icons/fa6";
import { TiTick } from "react-icons/ti";
import {toast} from "react-toastify"
import { useAuth } from '../context/Auth'
import {useNavigate} from  "react-router-dom"


const DetailPages = () => {
    const API=import.meta.env.VITE_API
const [auth]=useAuth()
const userId=auth?.user?._id
const navigate=useNavigate()

    const {id}=useParams()
    const [room, setroom] = useState()
    const [productdata, setproductdata] = useState([])

    const [image1, setimage1] = useState(null)
    const [image2, setimage2] = useState(null)
    const [image3, setimage3] = useState(null)
    const [image4, setimage4] = useState(null)
     const [image, setimage] = useState(null)

    const formdata=()=>{
        room?.map((items)=>{
            if(items._id===id){

                setproductdata(items)
                setimage1(items.image1)
                 setimage(items.image1)
                  setimage2(items.image2)
                   setimage3(items.image3)
                    setimage4(items.image4)

                    return null

            }
        })
        }
    
console.log("type of ",productdata.amenities);

     



const getall=async()=>{
    try {

        const res=await axios.get("http://localhost:2003/api/v1/rooms/getroom")

        setroom(res.data.room)
        
    } catch (error) {
        console.log(error);
        
        
    }
}

useEffect(() => {
  getall()
}, [id])


useEffect(() => {
  formdata()

  
}, [room,id])



// booking

const [checkIn, setcheckIn] = useState("")
const [checkOut, setcheckOut] = useState("")
const [person, setperson] = useState(1)
const [available, setavailable] = useState(null)
const [totalPrice, settotalPrice] = useState(null)
const checkAval=async(e)=>{
    e.preventDefault()

    const res=await axios.post(`${API}/bookings/roomAvailable`,{
        
       room: productdata._id,
       checkIn,
       checkOut

    })

     if(res.data.success){
       
        toast.success(res.data.message)
        

        setavailable(true)
         settotalPrice(res.data.totalPrice)
     }else{
        toast.error(res.data.message)
     }
}


// create room

const bookroom=async()=>{
    try {

        const res=await axios.post(`${API}/bookings/booking`,{
            userId,
            room:productdata._id,
            checkIn,
            checkOut,
            person,
            paymentMethod:"COD"
     


        })

     

        if(res.data.success){
             settotalPrice(res.data.booking.totalPrice)
            toast.success(res.data.message)
            navigate("/my")
            setavailable(null)
            setcheckIn('')
            setcheckOut('')
            setperson(1)
            settotalPrice("")
        }else{
            toast.error(res.data.message)
        }
        
    } catch (error) {
        console.log(error);
        
        
    }
}


   




  return (
    productdata?(<div className="flex flex-col items-center space-y-4">

        <div className='flex justify-between items-center shadow-2xl w-[90%] p-[20px] rounded-2xl'>
            <div>
                <h1 className='font-black text-2xl'>{productdata.roomtype}</h1>
                <div className='flex items-center flex-wrap'>
               <IoLocationSharp />{productdata?.hotel?.hoteladdress}
                </div>
                <h5 className='flex items-center gap-2.5'> <FaStar />{productdata?.hotel?.rating}</h5>
                <h4>{productdata.isAvailable}</h4>
                

            </div>

            <div>
                <h1 className='text-2xl font-extrabold text-green-900'>{productdata.pricepernight}/night</h1>
                <p className='flex items-center gap-1.5' > <FaUser />{productdata?.hotel?.owner}</p>
                <p className='flex items-center gap-1.5'><IoMdCall />{productdata?.hotel?.contact}</p>
            </div>
        </div>
        <div className='md:flex md:w-[80%] justify-between md:m-[20px]p-[10px] md:p-[30px] shadow-2xl '>
  <div className=" w-full max-w-3xl">
    <img id="main-image" src={image} className="w-[200%] h-[500px] rounded-lg" alt="Main Image" />
  </div>
  <div className=" flex md:flex-col max-w-3xl gap-4" id="thumbnail-container">
    <img onClick={()=>setimage(image1)}  src={image1} className="md:w-[200px] thumb rounded-lg md:h-24 h-14 object-cover cursor-pointer hover:opacity-80"/>
    <img onClick={()=>setimage(image2)} src={image2} className="md:w-[200px] thumb rounded-lg md:h-24 h-14 object-cover cursor-pointer hover:opacity-80"  />
    <img onClick={()=>setimage(image3)}  src={image3} className="md:w-[200px] thumb rounded-lg md:h-24 h-14 object-cover cursor-pointer hover:opacity-80"  />
    <img onClick={()=>setimage(image4)}  src={image4} className="md:w-[200px] thumb rounded-lg md:h-24 h-14 object-cover cursor-pointer hover:opacity-80"  />
  </div>
  </div>

  <div className='md:flex md:w-[100vw] justify-center'>
    <div className='md:w-[60%]'>

  <div className='w-[100%] md:w-[90%] shadow-2xl p-[20px] rounded-2xl' >
    <h1 className='font-bold text-2xl'>About This Rooms</h1>
  <h2> {productdata.description}</h2> 
    </div>
    
    
  <div className='w-[100%] md:w-[90%] shadow-2xl p-[20px] rounded-2xl'>
    <h1 className='font-bold text-2xl'>Room Amenities</h1>
    <h4 className='flex items-center gap-1.5'>
        
        
    {productdata?.amenities?.split(",").map((items)=>(
        <span className='flex items-center justifiy-center gap-2.5  bg-sky-400 p-[10px] rounded-2xl' key={items._id}><TiTick />{items.trim()}</span>
    ))
    }</h4>
  </div>

      
  <div className='w-[100%] md:w-[90%] shadow-2xl p-[20px] rounded-2xl'>
    <h1 className='font-bold text-2xl'>Hotel Amenities</h1>
    <h4 className='flex items-center gap-1.5'>
        
        
    {productdata?.hotel?.amenities?.split(",").map((items)=>(
        <span className='flex items-center justify-between gap-2.5  bg-sky-400 p-[10px] rounded-2xl' key={items._id}><TiTick />{items.trim()}</span>
    ))
    }</h4>
  </div>
  </div>

  <div className='w-[100%] md:w-[20%] shadow-2xl p-[30px]'>
    <h1 className='font-bold text-2xl'>BOOK  THIS ROOM</h1>
    <form onSubmit={checkAval}>
        <div>
            <p className='ml-[5px] mt-[10px]'>Check-in-Date</p>
        <input onChange={(e)=>setcheckIn(e.target.value)} value={checkIn} className="w-[90%] p-[10px] border-1 border-black rounded-2xl" type="date"/>
        </div>

         <div>
            <p className='ml-[5px] mt-[10px]'>Check-out-Date</p>
        <input onChange={(e)=>setcheckOut(e.target.value)} value={checkOut} className="w-[90%] p-[10px] border-1 border-black rounded-2xl" type="date"/>
        </div>

        
         <div>
            <p className='ml-[5px] mt-[10px]'>Number-of-Guest</p>
        <input onChange={(e)=>setperson(e.target.value)} value={person} className="w-[90%] p-[10px] border-1 border-black rounded-2xl" type="number"/>
        </div>
        <br></br>
        <hr></hr>
        <div className='flex justify-between'>
            <p>Price per night</p>
            <h1 className='font-bold'>{totalPrice}/-</h1>
        </div>

        <button type="button" onClick={checkAval} className='bg-blue-600 text-white font-bold p-[10px] rounded-2xl w-[100%] mt-[20px]'>Check Avalibility</button>

        {
            available===true&&(
                <button type='button'  onClick={bookroom} className='bg-blue-600 text-white font-bold p-[10px] rounded-2xl w-[100%] mt-[20px]'>Book Now</button>

            )
        }
    </form>
  </div>

  </div>

  
</div>):(<div></div>)


  )
}

export default DetailPages


