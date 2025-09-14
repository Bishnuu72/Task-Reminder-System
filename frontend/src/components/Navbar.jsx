import React from 'react'
import NavImg from "../../public/navbar.jpg";

const Navbar = () => {
  return (
    <>
        <div className="nav-details">
          <div className='container nav-bar'>
            <div className="nav-contents">
            <img src={NavImg} alt="Navbar Logo" />
            <p>Task Reminder System</p>
            </div>
            <button className="nav-btn">Signup</button>
          </div>
        </div>
    </>
  )
}

export default Navbar
