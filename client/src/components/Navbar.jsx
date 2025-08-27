import React, { useState } from 'react'
import {NavLink, useNavigate} from "react-router-dom"
import { GiHamburgerMenu } from "react-icons/gi";
import { ImCross } from "react-icons/im";
import { useAuth } from '../context/AuthProvider';
import axios from 'axios';
import toast from 'react-hot-toast';

const Navbar = () => {
  const [show,setShow]= useState(false)
  const navData = [
    {
      id: 1,
      text: "Home",
      link: "/"
    },
    {
      id: 2,
      text: "Blogs",
      link: "/blogs"
    },
    {
      id: 3,
      text: "Creators",
      link: "/creators"
    },
    {
      id: 4,
      text: "About",
      link: "/about"
    },
    {
      id: 5,
      text: "Contact",
      link: "/contact"
    },
  ]
  const navigate = useNavigate()
  const {setIsAuthenticated}= useAuth()
  const logoutUser = async ()=>{
    try {
      const response = await axios.get("http://localhost:3000/api/v1/users/logout",{withCredentials: true})
      setIsAuthenticated(false)
      localStorage.clear("jwt")
      toast.success(response.data.message)
      navigate('/login')
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <>
      <div className='sticky'>
      <div className=' shadow-xl p-4 bg-white'>
        <div className='hidden md:flex justify-between items-center mx-18'>
          <div className='font-bold text-xl'>Blog <span className='font-bold text-blue-600 text-xl'>App</span></div>
          <div className='flex gap-5 font-semibold justify-between items-center text-[17px]'>{navData.map((item)=> <NavLink key={item.id} to={item.link} className={({isActive})=> isActive?"text-blue-500 font-bold": "text-black"}>{item.text}</NavLink>)}</div>
          <div className='flex gap-2 items-center justify-around'>
            <button className='bg-blue-600 hover:bg-blue-700 hover:cursor-pointer text-white px-3 rounded-md py-1 font-semibold'>Dashboard</button>
            <button onClick={logoutUser} className='bg-red-600 hover:bg-red-700 hover:cursor-pointer text-white px-3 rounded-md py-1 font-semibold'>Log Out</button>
          </div>
        </div>
        <div className=' flex  justify-between md:hidden'>
        <div className='font-bold text-xl'>Blog <span className='font-bold text-blue-600 text-xl'>App</span></div>
        <div>
          <button onClick={()=> setShow(!show)}>{show ?<ImCross size={25}/>: <GiHamburgerMenu size={25}/>}</button>
        </div>
        </div>
      </div>
        {show && <div className='flex md:hidden flex-col h-screen justify-center items-center text-xl gap-6 font-bold'>{navData.map((item)=> <NavLink key={item.id} to={item.link} onClick={()=> setShow(false)}>{item.text}</NavLink>)}</div>}
    </div>
    </>
  )
}

export default Navbar