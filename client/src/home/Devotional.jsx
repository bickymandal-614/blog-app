import React from 'react'
import { useAuth } from '../context/AuthProvider'
import { Link } from 'react-router-dom'

const Devotional = () => {
  const {blogs}= useAuth()
  const devotionalBlogs = blogs?.filter((blog)=> blog.category === "devotional")
  return (
    <>
      <div className='p-6'>
        <div className="mt-4">
        <h1 className="text-2xl font-bold mb-6">Devotional</h1>
        <p className="text-center mb-8">
          The concept of gods varies widely across different cultures,
          religions, and belief systems
        </p>
        <div className='relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4'>
          {devotionalBlogs && devotionalBlogs.length >0 ? devotionalBlogs.map((element)=> {
             return <Link key={element._id} className=' scale transition-transform transform hover:scale-105 duration-300'>
             <img src={element.blogImage} alt="blog image" className='w-full sm:h-38 md:h-36 object-cover rounded-xl overflow-hidden' />
             <div className='absolute bottom-2 left-2 text-gray-200 hover:text-gray-100'>
             <h1 className='font-bold'>{element.title}</h1>
             <p>By: {element.adminName}</p>
             </div>
            </Link> 
          }): <div className='flex h-screen items-center justify-center'>Currently not have any blogs.</div>}
        </div>
        </div>
      </div>
    </>
  )
}

export default Devotional