import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from "axios"
import toast from 'react-hot-toast'

const Register = () => {
  const[name,setName]=useState("")
  const [email,setEmail]= useState("")
  const [phone,setPhone]= useState("")
  const [photo,setPhoto]=useState("")
  const [education,setEducation]=useState("")
  const [role,setRole]=useState("")
  const [password,setPassword]=useState("")

  const navigate = useNavigate()

  const handleForm =async (e)=>{
    e.preventDefault()
    const formData = new FormData()
    formData.append("name",name)
    formData.append("email",email)
    formData.append("phone",phone)
    formData.append("photo",photo)
    formData.append("education",education)
    formData.append("role",role)
    formData.append("password",password)
    try {
      const response =await axios.post("http://localhost:3000/api/v1/users/register",formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      )
      toast.success(response.data.message)
      setName("")
      setEmail("")
      setPhone("")
      setPhoto("")
      setEducation("")
      setRole("")
      setPassword("")
      navigate("/login")
    } catch (error) {
      toast.error(error?.response?.data?.error?.errors?.email?.message || error?.response?.data?.error?.errors?.phone?.message || error.response.data.message)
    }
  }
  return (
    <>
      <div className='bg-gray-200 h-screen flex justify-center items-center w-full'>
        <div>
        
        <div className='bg-white p-4 rounded-xl'>
        <div className='font-bold text-xl text-center'>Blog <span className='font-bold text-blue-600 text-xl'>App</span></div>
          <h1 className='font-bold text-xl mb-2'>Register</h1>
          <form onSubmit={handleForm} className='flex flex-col gap-3'>
            <select 
            onChange={(e)=> setRole(e.target.value)}
            value={role}
            className='border border-gray-200 outline-blue-400 px-2 py-1 rounded-md font-semibold'>
              <option value="">Select Role</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </select>
            <input 
            onChange={(e)=>setName(e.target.value)}
            value={name}
            type="text" 
            placeholder='Your Name'  
            className=' outline-blue-400 border border-gray-200 pr-9 px-2 py-1 rounded-md'
            />
            <input 
            onChange={(e)=> setEmail(e.target.value)}
            value={email}
            type="email" 
            placeholder='Your Email Address'  
            className=' outline-blue-400 border border-gray-200 pr-9 px-2 py-1 rounded-md'
            required
            />
            <input 
            onChange={(e)=> setPhone(e.target.value)}
            value={phone}
            type="text" 
            placeholder='Your Phone'  
            className=' outline-blue-400 border border-gray-200 pr-9 px-2 py-1 rounded-md'
            />
            <input 
            onChange={(e)=> setPassword(e.target.value)}
            value={password}
            type="password" 
            placeholder='Your Password'  
            className=' outline-blue-400 border border-gray-200 pr-9 px-2 py-1 rounded-md'
            />
             <select 
             onChange={(e)=> setEducation(e.target.value)}
             value={education}
             className='border border-gray-200 outline-blue-400 px-2 py-1 rounded-md font-semibold'>
              <option value="">Select Your Education</option>
              <option value="bca">BCA</option>
              <option value="CSIT">CSIT</option>
              <option value="bba">BBA</option>
              <option value="mbs">MBS</option>
              <option value="bit">BIT</option>
              <option value="other">Others</option>
            </select>
            <input 
            onChange={(e)=> setPhoto(e.target.files[0])}
            type="file" 
            className=' outline-blue-400 border border-gray-200 pr-9 px-2 py-1 rounded-md'
            />
          </form>
          <div className='my-3'>
            <Link to={"/login"} className=' text-[14px] cursor-pointer text-center font-semibold'>Already registered? <span className='text-blue-500 font-bold  hover:border-b hover:border-b-blue-500'>Login Now</span></Link>
          </div>
          <button type='submit' onClick={handleForm} className='bg-blue-600 hover:bg-blue-700 hover:cursor-pointer text-white px-3 rounded-md py-1 font-semibold w-full'>Register</button>
        </div>
        </div>
      </div>
    </>
  )
}

export default Register