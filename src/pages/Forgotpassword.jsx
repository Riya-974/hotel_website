import React from 'react'
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from "axios"



const Forgotpassword = () => {

    
        
        const API=import.meta.env.VITE_API
        const navigate=useNavigate()
        const [input, setinput] = useState({
          
            newpassword:"",
            email:"",
            answer:""
        })
    
        const onChangeHandle=(e)=>{
            setinput({...input,[e.target.name]:e.target.value})
        }
    
        const onSubmitHandle=async(e)=>{
            e.preventDefault()
            try {
    
                const res=await axios.post(`${API}/users/forgotpassword`,input)
    
                if(res.data.success){
                    toast.success(res.data.message)
                   
                    navigate("/login")
                    
                }else{
                    toast.error(res.data.error)
                }
                
            } catch (error) {
                console.log(error);
                
            }
        }
  return (
    <div className='w-[100vw] mx-[120]'>
<form onSubmit={onSubmitHandle}>
          <div className="bg-white text-gray-500 mx-4 md:p-6 p-4 text-left text-sm rounded shadow-[0px_0px_10px_0px] shadow-black/10">
            <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">Forget Password?</h2>
          
            <input name="email" onChange={onChangeHandle} value={input.email}   className="w-full border mt-1 border-gray-500/30 focus:border-indigo-500 outline-none rounded py-2.5 px-4" type="email" placeholder="Enter your email" />

             <input  name="newpassword" onChange={onChangeHandle} value={input.newpassword}  className="w-full border mt-1 border-gray-500/30 focus:border-indigo-500 outline-none rounded py-2.5 px-4" type="password" placeholder="New Paaword" />
   <input  name="answer" onChange={onChangeHandle} value={input.answer}   className="w-full border mt-1 border-gray-500/30 focus:border-indigo-500 outline-none rounded py-2.5 px-4" type="text" placeholder="Favourite  game" />

            <button type="submit" className="w-full my-3 bg-gray-800 active:scale-95 transition py-2.5 rounded text-white">Send Email</button>
            <p className="text-center mt-4">Don’t have an account? <Link to={"/register"}><span className="text-blue-500 underline">REGISTER</span></Link></p>
        </div>
        </form>
    </div>
  )
}

export default Forgotpassword