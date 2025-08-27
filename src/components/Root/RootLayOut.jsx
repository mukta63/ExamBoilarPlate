import React from 'react'
import Home from '../pages/Home'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'

const RootLayOut = () => {
  return (
   <>
   <Home/>
   <Outlet/>
   <Footer/>
   </>
  )
}

export default RootLayOut