import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useContext, useRef, useState } from "react";
import { NavBarContext } from "../../context/NavContext";
import { useLocation, useNavigate } from "react-router-dom";

const NavbarFull = () => {

  const currentPath = useLocation().pathname

  const navigate = useNavigate()
  // console.log(currentPath)

  const [navOpen, setNavOpen] = useContext(NavBarContext)

  const navAnimationRef = useRef(null)
  const navPageRef = useRef(null)
  
  useGSAP(()=>{
    const tl = gsap.timeline()
    tl.from(".staircase",{
      height: 0,
      stagger:{
        amount: -1
      }
    })
    tl.to(".link",{
      opacity: 0,
    })
    tl.to('.link', {
            opacity: 1,
            rotateY: 0,
            stagger: {
                amount: 0.9
            }
        })

    
    tl.to(navAnimationRef.current,{
      display: "none"
    })
  })

  // Early return if nav is not open
  if (!navOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className='fixed top-0 h-20 w-full z-100 bg-black flex justify-between items-start'>
            <div 
        onClick={()=>{
          setNavOpen(false)
          navigate("/")
          // console.log("Clickeeedd")
        }}
        className='pt-3 lg:pt-1 pl-2 h-[10vw] lg:h-18 w-[15vw] lg:w-[9vw] flex justify-start items-center cursor-pointer'>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 44" className='h-full w-full'>
                            <path fill={`${currentPath == "/agence" ? "black" : "white"}`} d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
            </svg>
        </div>

        <div
        onClick={(elem)=>{
          console.log(elem.target)
          if(navOpen === true){
            setNavOpen(false)
            navigate(-1)
          }
        }}
        className='mr-8 mt-2 h-fit w-fit transition-all'>
            <svg
              width="80"
              height="80"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <line 
                x1="4" y1="4" x2="20" y2="20" 
                stroke="white" strokeWidth="2" strokeLinecap="round" 
              />
              <line 
                x1="20" y1="4" x2="4" y2="20" 
                stroke="white" strokeWidth="2" strokeLinecap="round" 
              />
            </svg>
        </div>
        </div>
    
    <div ref={navPageRef} className="h-full w-full text-white bg-black pt-35">

      <div className="relative text-white"> {/* names div */}

        {/*   infinite horizontal scroll
                2div
                div outer overflow-hidden bss..
                  div inner flex move -translate-[50%] overlow-x-hidden.. 50% left jaega same elements repeat ho rhe so illusion of infinite scroll 
          */}

        <div className="link origin-top relative h-[7.5vw] flex items-center gap-2 group w-full border-y border-white overflow-hidden text-black"> {/* Projets */}
          <h1 className=" text-white text-[8vw] leading-[9vw] h-full font-[font2] text-center w-full uppercase">Projets</h1>

          <div className="moveX overflow-x-hidden absolute shrink-0 top-0 bg-[#cffa4f] h-0 group-hover:h-full transition-all duration-300 flex items-center gap-2">

            <h2 className='uppercase text-[8vw] whitespace-nowrap font-[font2] leading-[7vw] pt-1'>pour tout voir</h2>
            <img className='lg:h-26 h-14 rounded-full shrink-0 lg:w-86 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
            <h2 className='uppercase text-[8vw] whitespace-nowrap font-[font2] leading-[7vw] pt-1'>pour tout voir</h2>
            <img className='lg:h-26 h-14 rounded-full shrink-0 lg:w-86 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />

            <h2 className='uppercase text-[8vw] whitespace-nowrap font-[font2] leading-[7vw] pt-1'>pour tout voir</h2>
            <img className='lg:h-26 h-14 rounded-full shrink-0 lg:w-86 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
            <h2 className='uppercase text-[8vw] whitespace-nowrap font-[font2] leading-[7vw] pt-1'>pour tout voir</h2>
            <img className='lg:h-26 h-14 rounded-full shrink-0 lg:w-86 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
          
          </div>  
          
        </div>

        <div className="link origin-top relative h-[7.5vw] flex items-center gap-2 group w-full border-b border-white overflow-hidden text-black"> {/* Agence */}
          <h1 className=" text-white text-[8vw] leading-[9vw] h-full font-[font2] text-center w-full uppercase">Agence</h1>

          <div className="moveX overflow-x-hidden absolute shrink-0 top-0 bg-[#cffa4f] h-0 group-hover:h-full transition-all duration-300 flex items-center gap-2">

            <h2 className='uppercase text-[8vw] whitespace-nowrap font-[font2] leading-[7vw] pt-1'>pour tout savoir</h2>
            <img className='lg:h-26 h-14 rounded-full shrink-0 lg:w-86 w-32 object-cover' src="https://k72.ca/images/teamMembers/SophieA_640X290.jpg?w=640&h=290&s=bdc8ef56f1cefd0ff7f1fd097f28b2f0" alt="" />
            <h2 className='uppercase text-[8vw] whitespace-nowrap font-[font2] leading-[7vw] pt-1'>pour tout savoir</h2>
            <img className='lg:h-26 h-14 rounded-full shrink-0 lg:w-86 w-32 object-cover' src="https://k72.ca/images/teamMembers/blank_copie_2.jpg?w=640&h=290&s=b6f8d41383b2ee7821dcaec8b68295ec" alt="" />

            <h2 className='uppercase text-[8vw] whitespace-nowrap font-[font2] leading-[7vw] pt-1'>pour tout savoir</h2>
            <img className='lg:h-26 h-14 rounded-full shrink-0 lg:w-86 w-32 object-cover' src="https://k72.ca/images/teamMembers/SophieA_640X290.jpg?w=640&h=290&s=bdc8ef56f1cefd0ff7f1fd097f28b2f0" alt="" />
            <h2 className='uppercase text-[8vw] whitespace-nowrap font-[font2] leading-[7vw] pt-1'>pour tout savoir</h2>
            <img className='lg:h-26 h-14 rounded-full shrink-0 lg:w-86 w-32 object-cover' src="https://k72.ca/images/teamMembers/blank_copie_2.jpg?w=640&h=290&s=b6f8d41383b2ee7821dcaec8b68295ec" alt="" />
          
          </div>  
        </div>


        <div className="link origin-top relative h-[7.5vw] flex items-center gap-2 group w-full border-b border-white overflow-hidden text-black"> {/* Contact */}
          <h1 className=" text-white text-[8vw] leading-[9vw] h-full font-[font2] text-center w-full uppercase">Contact</h1>

          <div className="moveX overflow-x-hidden absolute shrink-0 top-0 bg-[#cffa4f] h-0 group-hover:h-full transition-all duration-300 flex items-center gap-3">

            <h2 className='uppercase text-[8vw] whitespace-nowrap font-[font2] leading-[7vw] pt-1'>Pour envoyer un fax </h2>
            <svg viewBox="0 0 16 16" width="80px" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M1.24264 8.24264L8 15L14.7574 8.24264C15.553 7.44699 16 6.36786 16 5.24264V5.05234C16 2.8143 14.1857 1 11.9477 1C10.7166 1 9.55233 1.55959 8.78331 2.52086L8 3.5L7.21669 2.52086C6.44767 1.55959 5.28338 1 4.05234 1C1.8143 1 0 2.8143 0 5.05234V5.24264C0 6.36786 0.44699 7.44699 1.24264 8.24264Z" fill="#000000"></path> </g></svg>

            <h2 className='uppercase text-[8vw] whitespace-nowrap font-[font2] leading-[7vw] pt-1'>Pour envoyer un fax </h2>
            <svg viewBox="0 0 16 16" width="80px" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M1.24264 8.24264L8 15L14.7574 8.24264C15.553 7.44699 16 6.36786 16 5.24264V5.05234C16 2.8143 14.1857 1 11.9477 1C10.7166 1 9.55233 1.55959 8.78331 2.52086L8 3.5L7.21669 2.52086C6.44767 1.55959 5.28338 1 4.05234 1C1.8143 1 0 2.8143 0 5.05234V5.24264C0 6.36786 0.44699 7.44699 1.24264 8.24264Z" fill="#000000"></path> </g></svg>
            
            <h2 className='uppercase text-[8vw] whitespace-nowrap font-[font2] leading-[7vw] pt-1'>Pour envoyer un fax </h2>
            <svg viewBox="0 0 16 16" width="80px" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M1.24264 8.24264L8 15L14.7574 8.24264C15.553 7.44699 16 6.36786 16 5.24264V5.05234C16 2.8143 14.1857 1 11.9477 1C10.7166 1 9.55233 1.55959 8.78331 2.52086L8 3.5L7.21669 2.52086C6.44767 1.55959 5.28338 1 4.05234 1C1.8143 1 0 2.8143 0 5.05234V5.24264C0 6.36786 0.44699 7.44699 1.24264 8.24264Z" fill="#000000"></path> </g></svg>
            
          </div>  
        </div>

        <div className="link origin-top relative h-[7.5vw] flex items-center gap-2 group w-full border-b border-white overflow-hidden text-black"> {/* Blogue */}
          <h1 className=" text-white text-[8vw] leading-[9vw] h-full font-[font2] text-center w-full uppercase">Blogue</h1>

          <div className="moveX overflow-x-hidden absolute shrink-0 top-0 bg-[#cffa4f] h-0 group-hover:h-full transition-all duration-300 flex items-center gap-2">

            <h2 className='uppercase text-[8vw] whitespace-nowrap font-[font2] leading-[7vw] pt-1'>Lire les articles</h2>
            <img className='lg:h-26 h-14 rounded-full shrink-0 lg:w-86 w-32 object-cover' src="https://k72.ca/images/teamMembers/SophieA_640X290.jpg?w=640&h=290&s=bdc8ef56f1cefd0ff7f1fd097f28b2f0" alt="" />
            <h2 className='uppercase text-[8vw] whitespace-nowrap font-[font2] leading-[7vw] pt-1'>Lire les articles</h2>
            <img className='lg:h-26 h-14 rounded-full shrink-0 lg:w-86 w-32 object-cover' src="https://k72.ca/images/teamMembers/blank_copie_2.jpg?w=640&h=290&s=b6f8d41383b2ee7821dcaec8b68295ec" alt="" />

            <h2 className='uppercase text-[8vw] whitespace-nowrap font-[font2] leading-[7vw] pt-1'>Lire les articles</h2>
            <img className='lg:h-26 h-14 rounded-full shrink-0 lg:w-86 w-32 object-cover' src="https://k72.ca/images/teamMembers/SophieA_640X290.jpg?w=640&h=290&s=bdc8ef56f1cefd0ff7f1fd097f28b2f0" alt="" />
            <h2 className='uppercase text-[8vw] whitespace-nowrap font-[font2] leading-[7vw] pt-1'>Lire les articles</h2>
            <img className='lg:h-26 h-14 rounded-full shrink-0 lg:w-86 w-32 object-cover' src="https://k72.ca/images/teamMembers/blank_copie_2.jpg?w=640&h=290&s=b6f8d41383b2ee7821dcaec8b68295ec" alt="" />
          
          </div>  
        </div>

      </div>

      <div className="flex justify-between items-end mt-22"> {/* footer */}
        <div className="flex gap-2 items-center ml-2">
            <div className="w-10 h-10 bg-black">
                <svg width="36px" height="36px" viewBox="0 0 24 24" widths="24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="black"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <rect width="24" height="24" fill="black"></rect> <circle cx="12" cy="12" r="9" stroke="white" stroke-linejoin="round"></circle> <path d="M12 3C12 3 8.5 6 8.5 12C8.5 18 12 21 12 21" stroke="white" stroke-linejoin="round"></path> <path d="M12 3C12 3 15.5 6 15.5 12C15.5 18 12 21 12 21" stroke="white" stroke-linejoin="round"></path> <path d="M3 12H21" stroke="white" stroke-linejoin="round"></path> <path d="M19.5 7.5H4.5" stroke="white" stroke-linejoin="round"></path> <g filter="url(#filter0_d_15_556)"> <path d="M19.5 16.5H4.5" stroke="white" stroke-linejoin="round"></path> </g> <defs> <filter id="filter0_d_15_556" x="3.5" y="16" width="17" height="3" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"> <feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood> <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"></feColorMatrix> <feOffset dy="1"></feOffset> <feGaussianBlur stdDeviation="0.5"></feGaussianBlur> <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"></feColorMatrix> <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_15_556"></feBlend> <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_15_556" result="shape"></feBlend> </filter> </defs> </g></svg>

            </div>
            <h2 className="font-[font2] capitalize text-xl">MONTREAL_18:15:11</h2>
        </div>

        <div className="flex items-center gap-2">
            <div className="text-xs -translate-y-[50%] uppercase font-[font2] cursor-pointer hover:text-[#cffa4f] transition-colors">Politique de confidentialité</div>
            <div className="text-xs -translate-y-[50%] uppercase font-[font2] cursor-pointer hover:text-[#cffa4f] transition-colors">Avis de confidentialité</div>
            <div className="text-xs -translate-y-[50%] uppercase font-[font2] cursor-pointer hover:text-[#cffa4f] transition-colors">Rapport éthique</div>
            <div className="text-xs -translate-y-[50%] uppercase font-[font2] cursor-pointer hover:text-[#cffa4f] transition-colors">Options de consentement</div>
        </div>

        <div className="flex gap-2 mr-2">
            <div className="leading-[2vw] pt-[2px] px-3 font-[font2] text-3xl border-2 border-white rounded-full cursor-pointer hover:border-[#cffa4f] hover:text-[#cffa4f] transition-colors duration-150 ">FB</div>
            <div className="leading-[2vw] pt-[2px] px-3 font-[font2] text-3xl border-2 border-white rounded-full cursor-pointer hover:border-[#cffa4f] hover:text-[#cffa4f] transition-colors duration-150 ">IG</div>
            <div className="leading-[2vw] pt-[2px] px-3 font-[font2] text-3xl border-2 border-white rounded-full cursor-pointer hover:border-[#cffa4f] hover:text-[#cffa4f] transition-colors duration-150 ">IN</div>
            <div className="leading-[2vw] pt-[2px] px-3 font-[font2] text-3xl border-2 border-white rounded-full cursor-pointer hover:border-[#cffa4f] hover:text-[#cffa4f] transition-colors duration-150 ">BE</div>
        </div>

      </div>

      
    </div>
    </div>

  );
};

export default NavbarFull;
