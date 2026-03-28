"use client"

import { motion } from "framer-motion";
import Task2 from "../components/task2";

const container ={
    hidden:{},
    show:{
        transition:{
            staggerChildren:0.2
        }
    }
}

const item = {
    hidden:{opacity:0,y:50},
    show:{opacity:100,y:0}
}

export default function Page(){
    return(
        <div className="p-20 space-y-20 w-screen">

            <div className="h-screen w-full ">scroll down</div>

            {/* <motion.div 
            className="h-40 w-full bg-white rounded-xl text-white"
            initial={{y:100, opacity:100}}
            whileInView={{y:0,opacity:1}}
            transition={{duration:0.6, ease:"easeOut"}}
            viewport={{once:true,amount:0.3}}>
                component2
            </motion.div> */}

            {/* <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{once:true}}
            className="bg-white space-y-6 p-20">
                {[1,2,3].map((i,n)=>(
                    <motion.div key={i} className="bg-black h-20 rounded-xl" variants={item}>
                        {n}

                    </motion.div>
                ))}

            </motion.div> */}

            {/* <div className="h-40 w-screen bg-white text-white">
                component2
            </div> */}


            <Task2/>

            

        </div>
    )
}