import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import About from './Components/About/About'
import Home from './Components/Home/Home'
import Contact from './Components/Contact/Contact'
import Portofolio from './Components/Portofolio/Portofolio'
import Layout from './Components/Layout/Layout'
import Navbar from './Components/Navbar/Navbar'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { BrowserRouter } from 'react-router-dom';





export default function App(){

   const router =createBrowserRouter([
    {path:"", element:<Layout/>,
    children:[
    {path: "Home" , element:<Home/>},
    {path: "" , element:<Home/>},
    {path: "About" , element:<About/>},
    {path: "Contact" , element:<Contact/>},
    {path: "Portofolio" , element:<Portofolio/>},
    {path: "*" , element: <h1>NOT FOUND</h1> }
    ]},
   
  ])
  return<>
    
   <RouterProvider router={router}/>
   
   


   </>
}
