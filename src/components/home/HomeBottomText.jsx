import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='font-[font2] uppercase text-white text-[6vw] flex gap-6'>
      <div className='hover:text-yellow-300 hover:border-amber-300 border-3 pt-5 px-8 rounded-full leading-[4vw]'>
        <Link to="/projects">Projects</Link>
      </div>

      <div className='hover:text-yellow-300 hover:border-amber-300 border-3 pt-6 px-8 rounded-full leading-[3vw]'>
        <Link to="/agence">Agence</Link>
      </div>

    </div>
  )
}

export default HomeBottomText
