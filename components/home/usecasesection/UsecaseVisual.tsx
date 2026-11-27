'use client'
import { useState } from "react";
import FloatingCard from "./FloatingCard";
import { visuals } from "./use-case-data"
import { AnimatePresence, motion } from "motion/react";

type Props={
    activeIndex:number,
}
const UsecaseVisual = ({activeIndex}:Props) => {
    const current = visuals[activeIndex]
    const [viewMode,setViewMode] = useState<"ui"|"api">("ui");
    const [isOn,setIsOn] = useState(false)
  return (
    <div className="relative flex items-center justify-center min-h-[500px] overflow-hidden">
<AnimatePresence>
<motion.img
src={current.image}
alt={current.id}
key={current.image}
className="absolute inset-0 h-full w-full object-cover"
initial={{
  opacity:0,
}}
animate={{
  opacity:1,
}}
transition={{
  duration:0.6,
  ease:'easeOut'
}}
exit={{
  opacity:0,
}}>

</motion.img>
</AnimatePresence>

        <div className="absolute inset-0 bg-black/30"></div>

{/* card */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center">
     
        <FloatingCard current={current} viewMode={viewMode}/>
        {/* <div className="mt-8 w-[130px] h-[25px] border border-white/30 rounded-full flex  items-center justify-between px-3 bg-black/90">
          <span className="font-mono text-sm">UI</span>
          <div onClick={()=>{setIsOn(!isOn)}} className={`w-[80px] h-[20px] bg-white/10 mx-3 rounded-full relative cursor-pointer transition-all duration-600 flex items-center`}>
          <div className={`absolute w-[18px] h-[18px] bg-primary rounded-full transition-transform duration-300${isOn?"translate-x-[60px]" : "translate-x-0"}`}></div>
          </div>
          <span className="font-mono text-sm">API</span>
        </div> */}
        <div
  onClick={() => setIsOn(!isOn)}
  className="mt-8 w-[130px] h-[25px] border border-white/30 rounded-full flex items-center justify-between px-3 bg-black/90 cursor-pointer select-none"
>
  <span
    className={`font-mono text-sm transition-colors duration-300 ${
      !isOn ? "text-primary" : "text-primary/40"
    }`}
  >
    UI
  </span>

  <div className="relative mx-3 flex h-[20px] w-[42px] items-center rounded-full bg-white/10">
    <div
      className={`absolute h-[16px] w-[16px] rounded-full bg-primary transition-transform duration-300 ease-out ${
        isOn ? "translate-x-[22px]" : "translate-x-0"
      }`}
    />
  </div>

  <span
    className={`font-mono text-sm transition-colors duration-300 ${
      isOn ? "text-primary" : "text-primary/40"
    }`}
  >
    API
  </span>
</div>
        
      </div>
     
    </div>
  )
}

export default UsecaseVisual