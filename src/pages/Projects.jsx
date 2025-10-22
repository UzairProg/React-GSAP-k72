import React from 'react'
import ProjectCard from '../components/projects/ProjectCard'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'

function Projects() {

  gsap.registerPlugin(ScrollTrigger)

  useGSAP(() =>{
    gsap.from('.lol',{
      height:"200px",
      scrollTrigger: {
        trigger: ".box",
        start: "top 70%",
        end: "top -180%",
        // markers: true,
        scrub: true,
      },
    })
  })

  const projects = [{
    image1: 'https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960-1280x960.jpg',
    image2: 'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg'
  }, {
    image1: 'https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg',
    image2: 'https://k72.ca/uploads/caseStudies/Opto/thumbnailimage_opto-1280x960.jpg'
  }, {
    image1: 'https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img-1280x960.jpg',
    image2: 'https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg'
  }]

  return (
    <div className='px-4'>
      <div className=''>
        <h1 className=' font-[font2] text-[12vw] uppercase pt-75 px-1'>Projets</h1>
      </div>

      <div className='-mt-12 z-100'>
        <div className='h-[200vw] w-full gap-2'>
            <div className='box w-full h-[200vw]'>
              {projects.map((elem)=>{
                return(
                  <div className='lol flex gap-2 mb-3'>
                    <ProjectCard image1={elem.image1} image2={elem.image2}/>
                  </div>
                )
              })}
              
          </div>
        </div>
          
      </div>
    </div>
  )
}

export default Projects
