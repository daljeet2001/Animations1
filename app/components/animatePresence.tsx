"use client"
import { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import Modal from './Modal';

export default function AnimatePresen(){
    const [ open, setOpen ] = useState(false);
    return(
        <div className="flex flex-col items-center justify-center h-screen p-8 ">
            <button onClick={()=>setOpen(true)} className="px-8 py-4 bg-white text-black rounded-xl">Open modal</button>


            <AnimatePresence>
                {open && <Modal close={()=>setOpen(false)} />}
            </AnimatePresence>

        </div>
    )
}