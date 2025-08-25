import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
       <>
    <nav className="  navbar navbar-expand-lg  p-4 ">
      <div className="container ">
        <Link className="navbar-brand text-white roboto  fs-2  font-bold" to="/Home">START FRAMEWORK</Link>
        <button className="navbar-toggler drop " type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon drop"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 roboto">
            <li className="nav-item ">
              <NavLink className="nav-link  text-white" aria-current="page" to="/About">About</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/Portofolio">Portofolio</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/Contact">Contact</NavLink>
            </li>
            
             
          </ul>
        </div>
      </div>
    </nav>
    
    </>
  )
}

export default Navbar