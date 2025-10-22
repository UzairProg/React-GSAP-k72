import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
  return (
    <div className='font-[font1] text-center'>
      <div className='text-[9.5vw] uppercase leading-[9vw]'>
        L'étincelle
      </div>

      <div className='text-[9.5vw] uppercase leading-[9vw] flex items-start justify-center'>
        <span>qui</span>
        
        {/* <div className='w-[16vw] sm:h-10 lg:h-32 backdrop-blur-3xl py-2 relative flex items-center'> */}
          <div className='w-[17vw] h-[7vw] rounded-full overflow-hidden'>
            <Video />
          </div>
        {/* </div> */}
        
          
        <span>génère</span>
          
      </div>

      <div className='text-[9.5vw] uppercase leading-[9vw]'>
        la créativité
      </div>
    </div>
  )
}

export default HomeHeroText
