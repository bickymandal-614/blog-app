import React from 'react'
import Hero from '../home/Hero'
import Treanding from '../home/Treanding'
import Devotional from '../home/Devotional'
import Creator from '../home/Creator'

const Home = () => {
  return (
    <>
      <div className='md:mx-18'>
        <Hero />
        <Treanding />
        <Devotional />
        <Creator />
      </div>
    </>
  )
}

export default Home