import React from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Ai = () => {

    const navigate=useNavigate()


    function speak(message){
        let utterence= new SpeechSynthesisUtterance(message)
        window.speechSynthesis.speak(utterence)
    }


    const speechRecognition=window.SpeechRecognition || window.webkitSpeechRecognition 
    const recognition=new speechRecognition()

    recognition.onresult=(e)=>{
        const  transcript=e.results[0][0].transcript.trim()

        if(transcript.toLowerCase().includes("hotel") ||
        transcript.toLowerCase() .includes("hotels") ||
        transcript.toLowerCase().includes("show hotel") ||
        transcript.toLowerCase().includes("hotel dekao achha wala")||
        transcript.toLowerCase().includes("hotels dekao")
    ) {

        speak("opening hotel")
        navigate("/hotel")
        
    }else if(transcript.toLowerCase().includes("room") ||
    transcript.toLowerCase().includes("rooms") ||
    transcript.toLowerCase().includes("open room") ||
    transcript.toLowerCase().includes("room dekao")){
        speak("opening room")
        navigate("/room")
    }else if(transcript.toLowerCase().includes("home") ||
    transcript.toLowerCase().includes("homes") ||
    transcript.toLowerCase().includes("open home page")){
        speak("opening hom page")
        navigate("/")
    }else if(transcript.toLowerCase().includes("show booking") ||
    transcript.toLowerCase().includes("show my booking") ||
    transcript.toLowerCase().includes("booking") ||
    transcript.toLowerCase().includes("mera booking dekao") ||
    transcript.toLowerCase().includes("/maine kon kon room book kiya hai")){
        speak("opening booking page")

          navigate("/my")

    }else if(transcript.toLowerCase().includes("about") ||
    transcript.toLowerCase().includes("abouts") ||
    transcript.toLowerCase().includes("about hotels") 
   ){

    speak("opening about page")

          navigate("/about")

   }   else if(transcript.toLowerCase().includes("logout") 
  
   ){

    speak ("opening login page")

          navigate("/login")

    }else{
        speak("try again")
        toast.error("Try Again")
    }

      

        
    }
  return (
    <div  onClick={()=>recognition.start()}>

        <img src={"/ai.jpg"} className='w-[5%] rounded-full'/>

    </div>
  )
}

export default Ai