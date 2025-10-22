import React, { useContext } from 'react'
import Video from '../components/home/Video'
import HomeHeroText from '../components/home/HomeHeroText.jsx'
import HomeBottomText from '../components/home/HomeBottomText.jsx'

function Home() {

  return (
    <div>
      <div className='h-screen w-screen fixed'>
        <Video />
      </div>
      <div className='h-screen w-screen relative flex flex-col justify-between items-center pt-4 pb-4'>
          <HomeHeroText />
          <HomeBottomText />
          
      </div>
    </div>
  )
}

export default Home
