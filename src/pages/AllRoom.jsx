import axios from 'axios';
import React, { useState } from 'react'
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/Admin'
import { toast } from 'react-toastify';

const AllRoom = () => {
 const [products, setproducts] = useState([])
const [auth]=useAuth()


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



const deleteroom=async(id)=>{
    try {

        const res=await axios.delete(`http://localhost:2003/api/v1/rooms/deleteroom/${id}`,{
            headers:{
                authorization:auth?.token
            }
        })

        if(res.data.success){
            toast.success(res.data.message)
            getall()
        }else{
            toast.error(res.data.message)
        }

        
        
    } catch (error) {
        console.log(error);
        
        
    }
}







    return (
        <div className=" w-[100vw] ">
            <div className='flex justify-between shadow-2xl p-[10px] rounded-2xl'>
                <div className='m-[10px]'>
                <h1 className='font-extrabold text-2xl md:text-5xl '>Premium Hotel Collection</h1>
                <p>Discover exceptional stays around the world</p>
                </div>
                <div className=''>
                   <Link to={"/addrooms"}> <button className='bg-blue-800 text-white p-[10px] rounded-2xl '>ADD ROOM</button></Link>
                </div>
            </div>

            <div className="w-full md:p-10 p-4">
                <h2 className="pb-4 text-lg font-medium">All Products</h2>
                <div className="flex flex-col items-center max-w-4xl w-full overflow-hidden rounded-md bg-white border border-gray-500/20">
                    <table className="md:table-auto table-fixed w-full overflow-hidden">
                        <thead className="text-gray-900 text-sm text-left">
                            <tr>
                                <th className="px-4 py-3 font-semibold truncate">HOTEL</th>
                                <th className="px-4 py-3 font-semibold truncate">ROOM TYPE</th>
                                <th className="px-4 py-3 font-semibold truncate hidden md:block">LOCATION</th>
                               
                                <th className="px-4 py-3 font-semibold truncate">RATING</th>
                                <th className="px-4 py-3 font-semibold truncate">PRICE/NIGHT</th>
                                <th className="px-4 py-3 font-semibold truncate">AMENITIES</th>
                                <th className="px-4 py-3 font-semibold truncate">ACTION</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm text-gray-500">
                            {products?.map((product, index) => (
                                <tr key={index} className="border-t  border-gray-500/20">
                                    <td className="md:px-4 pl-2  md:pl-4 py-3 flex items-center space-x-3 truncate">
                                        <div className="border border-gray-300  rounded overflow-hidden">
                                            <img src={product.hotel.image} alt="Product" className="w-16" />
                                            
                                        </div>
                                        <span className='font-bold'>{product.hotel.hotelname}</span>
                                       
                                    </td>
                                   
                                    <td className="px-4 py-3 max-sm:hidden">{product.roomtype}</td>
                                     <td className="px-4 py-3">{product.hotel.hoteladdress}</td>
                                    
                                     <td className="px-4 py-3 max-sm:hidden">{product.hotel.rating}</td>
                                     <td className="px-4 py-3 max-sm:hidden">{product.pricepernight}</td>
                                     <td className="px-4 py-3 max-sm:hidden">{product.amenities}</td>
                                      <td  className="px-4 py-3 max-sm:hidden"><button onClick={()=>deleteroom(product._id)}>DELETE</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default AllRoom