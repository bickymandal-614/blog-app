import React from 'react'
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { useAuth } from '../context/AuthProvider';
import { Link } from 'react-router-dom';

const Treanding = () => {
    const {blogs} = useAuth()
    const responsive = {
        desktop: {
          breakpoint: { max: 3000, min: 1024 },
          items: 5
        },
        tablet: {
          breakpoint: { max: 1024, min: 464 },
          items: 3
        },
        mobile: {
          breakpoint: { max: 464, min: 0 },
          items: 1
        }
      };
  return (
    <>
    <div className='p-6'>
        <h1 className='text-2xl font-semibold mb-4'> Treanding</h1>
        <Carousel responsive={responsive} autoPlay={true}
  autoPlaySpeed={2000} showDots={true}
>
        { blogs?.length >0 ? blogs?.map((element)=> {
                return <div
                key={element._id}
                className="p-4 mr-2 bg-white border border-gray-400 rounded-lg hover:shadow-lg overflow-hidden transform hover:scale-95 transition-transform duration-300"
              >
                <Link 
                >
                    <div className=' group relative'>
                        <img 
                        src={element.blogImage} 
                        alt="blog image"
                        className='w-full h-48 object-cover rounded-t-lg'
                        />
                        <div className=" absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-75 group-hover:opacity-100 transition-transform duration-300"></div>
                        <h1 className=' absolute bottom-4 left-4 text-white text-xl font-bold group-hover:text-yellow-500 transition-colors duration-300'>{element.title}</h1>
                        <p className=" absolute bg-blue-500 inline px-2 text-white top-0 rounded-full ml-2 mt-2">{element?.category}</p>
                    </div>
                    <div className='flex  items-center gap-2 m-4'>
                        <img 
                        src={element.adminImage} 
                        alt="admin image" 
                        className='w-12 h-12 rounded-full border-2 border-yellow-400'
                        />
                        <h1 className='text-lg font-semibold text-gray-800'>{element.adminName}</h1>
                    </div>
                </Link>
                </div>
            }) : <div className='flex h-screen items-center justify-center'>Currently not have any blogs.</div>}
            
        </Carousel>
    </div>
    </>
  )
}

export default Treanding