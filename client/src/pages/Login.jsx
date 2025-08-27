import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from "axios"
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthProvider'
const Login = () => {
  const [email,setEmail]=useState("")
  const [role,setRole]= useState("")
  const [password,setPassword]= useState("")

  const {setIsAuthenticated}= useAuth()
  const navigate = useNavigate()

  const handleForm =async(e)=>{
    e.preventDefault()
    try {
      const response = await axios.post("http://localhost:3000/api/v1/users/login",{role, email, password},{
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        }})
      localStorage.setItem("jwt", response.data.token)
      setIsAuthenticated(true)
      setEmail("")
      setRole("")
      setPassword("")
      toast.success(response.data.message)
      navigate("/")
    } catch (error) {
      toast.error(error.response.data.message)
    }
  }
  return (
    <>
      <div className='bg-gray-200 h-screen flex justify-center items-center'>
        <div>
        
        <div className='bg-white p-4 rounded-xl'>
        <div className='font-bold text-xl text-center'>Blog <span className='font-bold text-blue-600 text-xl'>App</span></div>
          <h1 className='font-bold text-xl mb-2'>Login</h1>
          <form 
          onSubmit={handleForm}
          className='flex flex-col gap-3'>
            <select 
            value={role}
            onChange={(e)=> setRole(e.target.value)}
            className='border border-gray-200 outline-blue-400 px-2 py-1 rounded-md font-semibold'>
              <option value="select role">Select Role</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </select>
            <input 
            onChange={(e)=> setEmail(e.target.value)}
            value={email}
            type="email" 
            placeholder='Your Email Address'  
            className=' outline-blue-400 border border-gray-200 pr-9 px-2 py-1 rounded-md'
            />
            <input 
            onChange={(e)=> setPassword(e.target.value)}
            value={password}
            type="password" 
            placeholder='Your Password'  
            className=' outline-blue-400 border border-gray-200 pr-9 px-2 py-1 rounded-md'
            />
          </form>
          <div className='my-3'>
            <Link to={"/register"} className=' text-[14px] cursor-pointer text-center font-semibold'>Don't have an accout? <span 
            className='text-blue-500 font-bold  hover:border-b hover:border-b-blue-500'>Register Now</span></Link>
          </div>
          <button type='submit' onClick={handleForm} className='bg-blue-600 hover:bg-blue-700 hover:cursor-pointer text-white px-3 rounded-md py-1 font-semibold w-full'>Login</button>
        </div>
        </div>
      </div>
    </>
  )
}

export default Login