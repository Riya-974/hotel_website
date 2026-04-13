import axios from 'axios';
import React, { useState } from 'react'
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/Admin'
import { toast } from 'react-toastify';


const AllHotels = () => {
const [products, setproducts] = useState([])
const [auth]=useAuth()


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



const deletehotel=async(id)=>{
    try {

        const res=await axios.delete(`http://localhost:2003/api/v1/hotels/deletehotel/${id}`,{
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
                   <Link to={"/createhotel"}> <button className='bg-blue-800 text-white p-[10px] rounded-2xl '>Register Now</button></Link>
                </div>
            </div>

            <div className="w-full md:p-10 p-4">
                <h2 className="pb-4 text-lg font-medium">All Products</h2>
                <div className="flex flex-col items-center max-w-4xl w-full overflow-hidden rounded-md bg-white border border-gray-500/20">
                    <table className="md:table-auto table-fixed w-full overflow-hidden">
                        <thead className="text-gray-900 text-sm text-left">
                            <tr>
                                <th className="px-4 py-3 font-semibold truncate">Product</th>
                                <th className="px-4 py-3 font-semibold truncate">LOCATION</th>
                                <th className="px-4 py-3 font-semibold truncate hidden md:block">HOTEL OWNER</th>
                                <th className="px-4 py-3 font-semibold truncate">CONTACT</th>
                                <th className="px-4 py-3 font-semibold truncate">RATING</th>
                                <th className="px-4 py-3 font-semibold truncate">PRICE/NIGHT</th>
                                <th className="px-4 py-3 font-semibold truncate">AMENITIES</th>
                                <th className="px-4 py-3 font-semibold truncate">ACTION</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm text-gray-500">
                            {products.map((product, index) => (
                                <tr key={index} className="border-t border-gray-500/20">
                                    <td className="md:px-4 pl-2 md:pl-4 py-3 flex items-center space-x-3 truncate">
                                        <div className="border border-gray-300 rounded overflow-hidden">
                                            <img src={product.image} alt="Product" className="w-16" />
                                        </div>
                                       
                                    </td>
                                    <td className="px-4 py-3">{product.hoteladdress}</td>
                                    <td className="px-4 py-3 max-sm:hidden">{product.owner}</td>
                                     <td className="px-4 py-3 max-sm:hidden">{product.contact}</td>
                                     <td className="px-4 py-3 max-sm:hidden">{product.rating}</td>
                                     <td className="px-4 py-3 max-sm:hidden">{product.price}</td>
                                     <td className="px-4 py-3 max-sm:hidden">{product.amenities}</td>
                                      <td  className="px-4 py-3 max-sm:hidden"><button onClick={()=>deletehotel(product._id)}>DELETE</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AllHotels