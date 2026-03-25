"use client"

import { motion } from "framer-motion"

export default function Component1(){
    return(
        <div className="flex gap-4 items-center justify-center h-screen">
            <motion.div 
            className="w-32 h-32 rounded-xl bg-black"
            initial={{y:100,opacity:0}}
            animate={{y:0,opacity:1}}
            transition={{duration:0.5,ease:"easeOut"}}
            // whileHover={{scale:1.1}}
            // whileTap={{scale:0.95}}
            >
            </motion.div>


            <motion.div
            className="px-16 py-8 rounded-xl bg-black text-white flex items-center justify-center"
            // whileHover={{scale:1.1,backgroundColor:"gray"}}
            whileTap={{scale:0.95}}
            transition={{type:"spring", stiffness:300, damping:10}}

            >Click me</motion.div>




        </div>
    )
}