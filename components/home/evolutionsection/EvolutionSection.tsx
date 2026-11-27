'use client'
import LeftPanel from './LeftPanel'
import RightPanel from './RightPanel'
import { useMotionValueEvent, useScroll,useTransform } from 'motion/react'
import { useRef, useState } from 'react'

const EvolutionSection = () => {
    const sectionRef = useRef(null)
const [activeStep,setActiveStep] = useState(0);


    const {scrollYProgress} = useScroll({
        target:sectionRef,
        offset:[
            'start start',
            'end start'
        ]
    })


    const step = useTransform(
        scrollYProgress,
        [0,0.25,0.5,0.75,1],
        [0,1,2,3,4]
    )
    useMotionValueEvent(step,
        'change',
        (latest)=>{
            const current = Math.round(latest);
            setActiveStep(current)
        }
    )


  return (
    <section ref={sectionRef}
     className='relative h-[600vh] border-b border-white/20'>
        <div className='sticky top-0 h-screen'>

            <div className='h-full grid grid-cols-1 md:grid-cols-2 text-primary'>
                <div className='border-r border-white/20'>
                <LeftPanel activeStep={activeStep}/>
                </div>
                <div>
                <RightPanel activeStep={activeStep}/>
                </div>
            </div>

        </div>

    </section>
  )
}

export default EvolutionSection


