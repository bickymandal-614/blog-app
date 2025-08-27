import React, { useEffect, useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { Link } from "react-router-dom";
import axios from "axios";
const Creator = () => {
  const [admins,setAdmins]=useState([])
  const responsive = {
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 5,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 3,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  useEffect(()=>{
    const fetchAdmins = async()=>{
      try {
        const {data} = await axios.get("http://localhost:3000/api/v1/users/admins",{withCredentials: true})
        setAdmins(data.admins)
      } catch (error) {
        console.log(error)
      }
    }
    fetchAdmins()
  },[])
  return (
    <>
      <div className="p-6">
        <h1 className="font-bold text-2xl">Top Creators</h1>
        <p className="text-gray-900 text-center">Here are the creators.</p>
        <Carousel showDots={true} responsive={responsive}>
            
      
        {admins && admins.length >0 ? admins.map((admin)=> {
          return <Link key={admin._id} className="">
            <div className='flex flex-col justify-center items-center  gap-2 m-4 '>
                        <img 
                        src={admin.photo} 
                        alt="admin image" 
                        className='w-24 h-24 rounded-full border-2 border-blue-400'
                        />
                        <h1 className='text-lg font-semibold text-gray-600'>{admin.name}</h1>
                    </div>
          </Link>
        }): <div className='flex h-screen items-center justify-center'>Currently not have admins.</div>}
      </Carousel>
      </div>
    </>
  )
};

export default Creator;
