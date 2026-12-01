"use client";

import { AnimatePresence, motion } from "motion/react";
import UICard from "./UiCard";


type Props = {
  current: {
    id: string;
  };
};


const FloatingCard = ({ current }: Props) => {

  return (
    <AnimatePresence mode="wait">

      <motion.div
        key={current.id}
        initial={{
          opacity:0,
          y:20,
        }}
        animate={{
          opacity:1,
          y:0,
        }}
        exit={{
          opacity:0,
          y:-20,
        }}
        transition={{
          duration:0.4,
        }}
        className="w-full max-w-[430px] rounded-2xl border border-white/20 bg-[#111]/90 p-4 backdrop-blur"
      >
        <UICard id={current.id}/>
      </motion.div>

    </AnimatePresence>
  );
};


export default FloatingCard;