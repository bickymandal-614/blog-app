import React, { createContext, useContext, useEffect, useState } from 'react'
import axios from "axios"

export const AuthContext = createContext()
export const AuthProvider = ({children}) => {
    const [blogs,setBlogs]= useState()
    const[isAuthenticated,setIsAuthenticated]= useState(false)
    const [profile,setProfile]= useState()

    useEffect(()=>{
        const fetchUserData = async()=>{
            try {
                const token = localStorage.getItem("jwt")
                if(token){
                    const {data}= await axios.get("http://localhost:3000/api/v1/users/my-details",{withCredentials: true})
                    setProfile(data.myDetails)
                }
            } catch (error) {
                console.log(error)
            }
        }

        const fetchData = async()=>{
            try {
                const response = await axios.get("http://localhost:3000/api/v1/blogs/get-all-blogs",{withCredentials: true})
                setBlogs(response.data.blogs)
            } catch (error) {
                console.log(error)
            }
        }
        fetchUserData()
        fetchData()
    },[isAuthenticated])
  return (
    <AuthContext.Provider value={{blogs, isAuthenticated,setIsAuthenticated, profile,setProfile}}>
        {children}
    </AuthContext.Provider>
  )
}

export const useAuth =()=> useContext(AuthContext)