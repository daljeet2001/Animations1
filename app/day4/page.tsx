"use client"
// import { motion, useScroll } from "framer-motion";

// export default function Day4(){
//     const { scrollYProgress } = useScroll(); 
//     return(
//         <>
//               <motion.div 
//               className="fixed top-0 left-0 h-1 w-full  bg-white origin-left"
//               style={{scaleX:scrollYProgress}}>

//         </motion.div>

//         <div className="h-[200vh] p-20"> 
//             Scroll Down
//         </div>

//         </>

  

//     )
// }


// import { motion, useScroll, useTransform } from "framer-motion";

// export default function Day4(){
//     const {scrollY} = useScroll();

//     const y = useTransform(scrollY,[0,500],[0,-100])
//     const opacity = useTransform(scrollY,[0,300],[1,0])
//     const scale = useTransform(scrollY,[0,300],[1,0.8])
//     return(
//         <div className="h-[200vh] flex flex-col items-center mt-40 justify-start">
//             {/* <motion.div style={{y}} className="h-40 w-40 rounded-xl bg-blue-500 flex items-center justify-center text-white"> 
// Box
//             </motion.div> */}

//             <motion.h1 style={{y,opacity,scale}} className="text-5xl font-bold">Modern UI</motion.h1>

//         </div>
//     )
// }

import Task4 from "../components/task4"
export default function Day4(){
    return(
        <> 
    
<Task4/>
     
        
        </>

    )
}