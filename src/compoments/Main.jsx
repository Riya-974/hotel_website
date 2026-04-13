import React from 'react'
import Nav from './Nav'
import Sidenav from './Sidenav'
import {Outlet} from "react-router-dom"
import Home from '../pages/Home'

const Main = () => {
  return (
    <div className=''>
       <Nav/>
<div className='flex'>
  <Sidenav/>
        <Outlet/>
        </div>

    </div>
  )
}

export default Main