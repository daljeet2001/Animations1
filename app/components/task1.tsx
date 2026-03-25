"use client"
import { FaLongArrowAltRight } from "react-icons/fa";
import { motion } from "framer-motion"


export default function Task1({text}:{text:string}){
    return(
        <div className="h-screen flex items-center justify-center">

            <motion.div
            initial={{opacity:0,y:100}}
            animate={{opacity:1,y:0}}
            whileHover={{backgroundColor:"#F0F0F0", scale:1.05, boxShadow:"0px 8px 20px rgba(0,0,0,0.2)"}}
            whileTap={{scale:0.95}}
            transition={{type:"spring",stiffness:100, damping:20 }}
            // transition={{duration:0.5,ease:"easeOut"}}
            className="flex items-center justify-center gap-4 shadow-sm px-16 py-8 bg-white text-black rounded-xl"
            
            >

                {text}<FaLongArrowAltRight size={24}/>

            </motion.div>

        </div>
    )
}