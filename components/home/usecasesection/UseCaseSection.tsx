
"use client";
import {motion} from 'motion/react'
import { useEffect, useState } from "react";
import { useCases } from "./use-case-data";
import ScrambleText from "@/components/ui/ScrambleText";
import UsecaseVisual from './UsecaseVisual';

const UseCasesSection = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isManual,setIsManual] = useState(false)
  const AUTO_TIME=7000;

  useEffect(()=>{
    const timer = setInterval(()=>{
      if(isManual) return;
      setActiveIndex((prev)=>{
        if(prev===useCases.length-1){
          return 0;
        }
        return prev+1
      })

    },7000)

    return(()=>clearInterval(timer))

  },[isManual])

  return (
    <section className="w-full bg-[#0A0A0A] text-[#EAE5DC]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-2">

        {/* Left Panel */}
        <div className="border-b border-white/10 px-6 py-16 lg:border-b-0 lg:border-r lg:px-16 lg:py-20">
          <h2 className="font-cambon text-4xl sm:text-5xl">
            Designed to help you build
          </h2>
          <div className="mt-16">
            {
              useCases.map((item, index) => {
                const isActive = index === activeIndex;
                return (
                  <div key={item.id}
                    onClick={()=>{
 setActiveIndex(index);
 setIsManual(true);
}}
                    className="relative cursor-pointer border-b border-white/20 py-6">
                      {isActive&&<motion.div className='absolute bottom-0 left-0 w-full border-b h-[2px] bg-primary'
                      initial={{scaleX:0}}
                      animate={{scaleX:1}}
                      transition={{
                        duration:isManual?0:7,
                        ease:'linear'
                      }}
                      style={{transformOrigin:"left"}}>

                      </motion.div>
              }
                    <h3
                      className={`font-cambon text-[32px] transition-all duration-300
                       ${isActive
                          ? "text-primary"
                          : "text-primary/40"
                        }`}
                    >
                      {item.title}
                    </h3>
                    {isActive && (
                      <motion.div
                      initial={false}
                     animate={{
                      height:isActive?'auto':0,
                      opacity:isActive?1:0
                     }}
                     transition={{
                      duration:0.45,
                      ease:[0.22,1,0.36,1]
                     }}
                      className="mt-5 font-sans text-[18px] overflow-hidden">
                        <p className="text-primary">
                          {item.description}
                        </p>
                        <div className="mt-6 space-y-3">
                          {item.features.map((feature) => {
                            const Icon = feature.icon;
                            return (
                              <div
                                key={feature.label}
                                className="flex items-center gap-3"
                              >
                                <Icon
                                  className="h-4 w-4 text-primary/70"
                                />

                                <span className="text-primary/80">
                                  {feature.label}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                        <button className="mt-8 py-2 px-4 border border-white/20 text-primary uppercase font-sans rounded-full text-[14px]">
                       <ScrambleText text="Learn More"/>
                       </button>
                      </motion.div>

                    )}
                  </div>
                )
              })
            }
          </div>
        </div>
        <UsecaseVisual activeIndex={activeIndex}/>

      </div>
    </section>
  );
};

export default UseCasesSection;