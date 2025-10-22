import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

const Stairs = (props) => {
    // console.log(props.children)

    const childRef = useRef(null)

    let currentPath = useLocation().pathname // current location details.. current path of the screen... / or /home or /projects etc
    // const currentPath = locate.pathname // isko as a dependencies pass kro in useGSAP.. like useEffect me krte na...   useEffect(()=>{},[count]) // "Runs every times when 'count' changes"
    // console.log(locate.pathname) // why we need it? jab bhi path change ho.. hum ye stairs wala animation use krenge simple

    // const [currentpath, setCurrentpath] = useState(currentPath)

    const stairsDiv = useRef(null)
    
//     useGSAP(function(){
//     const tl = gsap.timeline() // timeline one by one to from(or any order) transition or animation hoga

//     tl.from(stairsDiv.current, {  // from.. so transition from this to current state
//       display: 'block' // from block mtlb normal to fixed.. mtlb jab tak animation chal rha hai tab tak display block imidiately
//     })
//     tl.from('.stairs',{ // from.. so transition from this to current state
//       height:0,  // soo.. h=0 to h=100%
//       stagger:{
//         amount: -0.20
//         /* 
//             Stagger means one element starts its animation slightly after (or before) the previous one.
//             A negative amount means the sequence overlaps — later items start before earlier ones finish.

//             mtlb har animation ke bich me 0.20sec ka gap hai!! simpleeeee
//             soo.. every 0.20 sec ek strip niche jane lagegiiii

//             and neg mtlb last wali phele.. fir second last.. mtlb ulta/ reverse... first strip se nhi last strip se animation start hoga
            
//             so.. effect like sare strips animation me thode time gap me niche aa rhe hai.. 
//         */
//       }
//     })

//     /* 
//     till above, what happens is ki...
//     1. display block hua.. initial fixed tha
//     2. height 0 se original height hui... mtlb 0 to full-screen tak.. so black puri screen cover kr lega upar se... 

//     so.. effect like sare strips animation me thode time gap me niche aa rhe hai.. coving the whole screen... simpleeee 
//     */ 

//     tl.to('.stairs',{
// /* 
// ab sare strips ne puri screen cover krli naaa... 
// so ab unhe y:100%.. mtlb y direction +ve mtlb niche translate kro.. 100% niche chale jaenge strips
// */
//       y: '100%', // so wahi.. sare strips niche chale jae.. 100% aage translate kre... upar explanation
//       stagger:{
//         amount:-0.20 // same thing here.. -ve mtlb.. last element se start hoga animation.. last elem 0se100 jeagaa.. fir second last and so on.. 3rd last 4th last..
//         // 0.20 sec of time gap between each animation
//       }
//     })

//     /* 
//     so yaha tak hua ye kiiiiii....
//     1. strips height 0 se height 100% hui.. animation ke sath
//     2. after strips original state mtlb fully covered black screen me aagyi... fir...
//     3. strips ko niche 100% translate kr diya
//     */

//     tl.to(stairsDiv.current, {
//       display: 'none' // display none.. mtlb strips dikh toh nhi rhi.. pr uska display bhi none kr do.. cuz fir screen ke btns and things nhi click ho skte.. cuz screen pr wo space still occupied rhegi.. though wo niche translate ho gye
//     })
//     tl.to('.stairs',{
//       y: '0%' // ab y ko fir se upar kr doo.. mtlb screen se 100% niche kiya tha n translateY.. ab wapas se Screen pr lekr aao.. and display is none.. so nhi dikhegaaa
//     })

//     gsap.from(childRef.current,{
//         opacity:0,
//         scale:0,
//         delay:0.8
//     })

//   }, { dependencies: [currentPath], revertOnUpdate: true }) // "Runs every time when 'currentPath' changes" and
//   Normally, useGSAP doesn’t reset animations on dependency change — it keeps the previous GSAP state alive.
  // Setting revertOnUpdate: true tells the hook:
// “Each time dependencies change, destroy the old animation and rerun it fresh.”


useGSAP(function () {

        // if (currentPath === "/"){
        //   gsap.to(stairsDiv.current, {
        //     display: 'none'
        // })
        // return;
        // };

        const tl = gsap.timeline()
        tl.to(stairsDiv.current, {
            display: 'block',
        })
        tl.from('.stairs', {
            height: 0,
            stagger: {
                amount: -0.2
            }
        })
        tl.to('.stairs', {
            y: '100%',
            stagger: {
                amount: -0.2
            }
        })
        tl.to(stairsDiv.current, {
            display: 'none'
        })
        tl.to('.stairs', {
            y: '0%',
        })

        gsap.from(childRef.current,{
            opacity:0,
            delay:1.3,
            scale:1.2
        })
    }, [currentPath])

return (
    <div>
      <div ref={stairsDiv} className='fixed h-screen w-screen z-10 top-0'>
        <div className='h-full w-full flex'>
          <div className='stairs bg-black w-1/5 h-full'></div> {/* first element */}
          <div className='stairs bg-black w-1/5 h-full'></div>
          <div className='stairs bg-black w-1/5 h-full'></div>
          <div className='stairs bg-black w-1/5 h-full'></div>
          <div className='stairs bg-black w-1/5 h-full'></div> {/* last element */}
        </div>
      </div>
      <div ref={childRef} className='h-screen w-screen'>
        {props.children}
      </div>
      
    </div>
  )
}

export default Stairs
