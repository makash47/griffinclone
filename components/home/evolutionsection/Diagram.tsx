"use client";

import Image from "next/image";
import { motion } from "motion/react";

const layers = [
    {
        src: "/gemini-svg (1).svg",
        callouts: [
            {
                label: ["YOUR UI"],
                dot: { x: 25, y: 15 },
                line: "92,15 135,42 135,128",
            },
            {
                label: ["EMBEDDED", "ACCOUNTS"],
                dot: { x: 355, y: 52 },
                line: "347,52 302,78 302,110",
            },
        ],
    },

    {
        src: "/gemini-svg (2).svg",
        callouts: [
            {
                label: ["GRIFFIN", "API"],
                dot: { x: 35, y: 20 },
                line: "106,20 150,46 150,126",
            },
            {
                label: ["TRIAL NOW", "IN OUR", "SANDBOX"],
                dot: { x: 345, y: 48 },
                line: "337,48 292,74 292,106",
            },
        ],
    },

    {
        src: "/gemini-svg (3).svg",
        callouts: [
            {
                label: ["REAL-TIME", "LEDGERS"],
                dot: { x: 32, y: 20 },
                line: "114,20 156,46 156,128",
            },
            {
                label: ["AUTOMATED", "COMPLIANCE"],
                dot: { x: 348, y: 44 },
                line: "340,44 296,70 296,108",
            },
        ],
    },

    {
        src: "/gemini-svg (4).svg",
        callouts: [
            {
                label: ["UK BANK", "LICENSE"],
                dot: { x: 42, y: 16 },
                line: "115,16 158,42 158,125",
            },

            {
                label: ["FSCS", "PROTECTED"],
                dot: { x: 325, y: 45 },
                line: "317,45 275,70 275,96",
            },

            {
                label: ["EARN", "INTEREST"],
                dot: { x: 410, y: 92 },
                line: "402,92 362,116 362,148",
            },
        ],
    },
];

const LAYER_Y:Record<number, number[]> = {
    0: [-135, -45, 45, 135],
    1: [0, 350, 700, 1050],
    2: [-350, 0, 350, 700],
    3: [-700, -350, 0, 350],
    4: [-1050, -700, -350, 0],
};

type Props = {
    activeStep: number;
};

const Diagram = ({ activeStep }: Props) => {
    return (
        <div className="relative h-[600px] w-full flex items-center justify-center px-8">
            {
                layers.map((layer, index) => {
                    const y = LAYER_Y[activeStep][index];
                    const isActive = activeStep === index + 1;
                    const opacity =
                        activeStep === 0 || isActive
                            ? 1
                            : 0.3;
                    return (
                        <motion.div
                            key={layer.src}
                            className="absolute w-[460px] flex items-center justify-center"
                            animate={{
                                y: y,
                                opacity: opacity
                            }}
                            transition={{
                                duration: 0.8,
                                ease: [0.22, 1, 0.36, 1]
                            }}
                        >
                            <Image
                                src={layer.src}
                                alt="diagram"
                                width={400}
                                height={280}
                            
                            />
                            {
                                isActive && (

                                    <svg
                                        className="absolute inset-0 pointer-events-none overflow-visible"
                                        viewBox="0 0 460 310"
                                    >
                                        {
                                            layer.callouts.map((callout, i) => (
                                                <g key={i}>
                                                    <circle
                                                        cx={callout.dot.x}
                                                        cy={callout.dot.y}
                                                        r="3"
                                                        fill="#06B6D4"
                                                    />
                                                    <motion.polyline
                                                        points={callout.line}
                                                        fill="none"
                                                        stroke="rgba(255,255,255,.5)"
                                                        strokeWidth="1"

                                                        initial={{
                                                            pathLength:0,
        
                                                        }}

                                                        animate={{
                                                            pathLength:isActive?1:0,
                                                        }}

                                                        transition={{
                                                            duration:0.8,
                                                            ease:'easeInOut'
                                                        }}
                                                    />                                               
                                                    {
                                                        callout.label.map((text, index) => (
                                                            <text
                                                                key={index}
                                                                x={callout.dot.x + 12}
                                                             y={callout.dot.y + index * 12}
                                                               fill="white"
                                                                fontSize="10"
                                                                fontFamily="monospace"
                                                              letterSpacing="2"
                                                            >
                                                               {text}
                                                            </text>
                                                        ))
                                                    }
                                                </g>
                                            ))

                                        }
                                    </svg>
                                )
                            }
                        </motion.div>
                    )

                })
            }
        </div>
    )
}

export default Diagram;