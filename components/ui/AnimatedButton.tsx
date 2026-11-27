"use client";

import { useState } from "react";
import { motion } from "motion/react";
import ScrambleText from "./ScrambleText";

type Props = {
  text: string;
};

const AnimatedButton = ({ text }: Props) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{
        scale: 1.04,
      }}
      whileTap={{
        scale: 0.97,
      }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
      className="
      group
      relative
      overflow-hidden
      rounded-full
      bg-black
      px-6
      py-3
      text-xs
      font-medium
      text-white
      "
    >

      {/* Animated background */}
      <motion.span
        className="
        absolute
        inset-0
        z-0
        bg-neutral-200
        "
        initial={{
          x: "-100%",
        }}
        animate={{
          x: hovered ? "0%" : "100%",
        }}
        transition={{
          duration: 0.45,
          ease: "easeInOut",
        }}
      />


      {/* Button text */}
      <span
        className="
        relative
        z-10
        mix-blend-difference
        "
      >
        <ScrambleText text={text} />
      </span>


    </motion.button>
  );
};

export default AnimatedButton;