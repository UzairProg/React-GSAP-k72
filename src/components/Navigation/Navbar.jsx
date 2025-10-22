import React, { useContext, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { NavBarContext } from '../../context/NavContext'

const Navbar = () => {
    const data = useContext(NavBarContext)
    // console.log(data)
    const navigate = useNavigate()

    const [navOpen, setNavOpen] = data

    const currentPath = useLocation().pathname
  return (
    <div className='fixed top-0 h-20 w-full z-10 flex justify-between items-start'>

        <div 
        onClick={()=>{
          navigate("/") 
        }}
        className='pt-3 lg:pt-1 pl-2 h-[10vw] lg:h-18 w-[15vw] lg:w-[9vw] flex justify-start items-center cursor-pointer'>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 44" className='h-full w-full'>
                            <path fill={`${currentPath == "/" ? "white" : "black"}`} d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
            </svg>
        </div>
        
        <div className='h-fit w-fit'
        onClick={(elem)=>{
          console.log(elem.target)
          if(navOpen === false){
            setNavOpen(true)
            navigate('/navbar')
          }
        }}
        >
        <div
        className='relative w-[16vw] h-13 bg-black group transition-all'>
            <div className='h-full w-full'></div>
            
            <div className='absolute w-14 h-2 top-4 right-10 border-white border-b-2 z-10 group-hover:border-black transition-colors duration-500'></div>
            <div className='absolute w-7 h-2 top-[22px] right-10 border-white border-b-2 z-10 group-hover:border-black transition-colors duration-500'></div>

            <div className='absolute bg-[#cffa4f] w-full top-0 h-0 group-hover:h-full transition-all duration-250'></div>
        </div>


        </div>
        
    </div>
  )
}

export default Navbar
