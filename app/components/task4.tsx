"use client"

import { motion, useTransform, useScroll } from "framer-motion"


export default function Task4(){
    const { scrollY,scrollYProgress } = useScroll();
    const y = useTransform(scrollY,[0,500],[0,-100]);
    const bgY = useTransform(scrollY,[0,500],[0,-50])
    const opacity = useTransform(scrollY,[0,300],[1,0]);
    const scale = useTransform(scrollY,[0,300],[1,0.9]);
    const blur = useTransform(scrollY,[0,300],["0px", "4px"])


    return(
<>

<motion.div className="fixed left-0 top-0 h-1 w-full origin-left bg-white rounded-full z-50" style={{scaleX:scrollYProgress}}></motion.div>
 <motion.div className="relative w-full h-[200vh] flex items-center justify-center">
    <motion.div style={{y:bgY}} className="bg-[url('/he.jpg')] bg-cover bg-center absolute inset-0"/>

        <motion.h1 className="text-5xl font-bold text-white" style={{y,scale,filter:blur}}>Framer Motion</motion.h1>    

        </motion.div>
</>

       

    )
}