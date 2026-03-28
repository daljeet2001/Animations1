"use client"
import { motion } from "framer-motion";

export default function Modal({close}:{close:()=>void}){
    return(
        <motion.div
        className="flex inset-0 h-screen mt-4 w-full items-center justify-center bg-black/40 backdrop-blur-sm"
        initial={{ opacity:0 }}
        animate={{ opacity:1 }}
        exit={{ opacity:0 }}
        onClick={close}
        >

            <motion.div
            className="bg-white rounded-2xl p-8"
            initial={{ opacity:0, y:100}}
            animate={{opacity:1,y:0}}
            exit={{opacity:0,y:100}}
            transition={{duration:0.5,ease:"easeOut"}}
            onClick={(e)=>e.stopPropagation()}
         

            >
                <h1 className="font-semibold text-2xl">Hello I am modal</h1>
                <button className="px-4 py-2 rounded-xl" onClick={close}>Close</button>


            </motion.div>

        </motion.div>
     
    )
}