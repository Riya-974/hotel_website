import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Main from './compoments/main'

import Login from './pages/Login'

  import { ToastContainer} from 'react-toastify';
import Home from './pages/Home';
import AllHotels from './pages/AllHotels';
import AllRoom from './pages/AllRoom';
import CreateHotel from './pages/CreateHotel';
import AddRoom from './pages/AddRoom';



const App = () => {
  const browserRouter=createBrowserRouter([
    {
      path:"/",
      element:<Main/>,
      children:[

        {
          path:"/allhotels",
          element:<AllHotels/>
        },
        {
          path:"/rooms",
          element:<AllRoom/>
        },

         {
          path:"/addrooms",
          element:<AddRoom/>
        },
          {
          path:"/createHotel",
          element:<CreateHotel/>
        }
       

      ]
    },

    {
      path:"/login",
      element:<Login/>
    }
  ])
  return (
    <div className='w-[100vw] min-h-screen '>
        <RouterProvider router={browserRouter} />
        <ToastContainer/>


    </div>
  
  )
}

export default App