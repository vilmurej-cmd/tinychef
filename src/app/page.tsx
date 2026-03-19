"use client";import { motion } from "framer-motion";import { ArrowRight } from "lucide-react";import Link from "next/link";
export default function HomePage(){return(<div className="min-h-screen bg-[#FFF7ED]">
  <section className="min-h-screen flex flex-col items-center justify-center px-4">
    <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="text-center max-w-lg">
      <motion.div className="text-7xl mb-6 inline-block" animate={{rotate:[0,5,-5,0]}} transition={{duration:3,repeat:Infinity}}>👨‍🍳</motion.div>
      <h1 className="text-5xl font-black tracking-tight mb-4" style={{color:"#F97316"}}>TINY CHEF</h1>
      <p className="text-xl text-gray-400 mb-10">Cook, learn, and eat!</p>
      <Link href="/kitchen" className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl orange-gradient text-white font-black text-lg group">Let&apos;s Cook! <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/></Link>
    </motion.div>
  </section>
  <footer className="py-8 px-4 text-center"><p className="text-xs text-gray-300">A <a href="https://vilmureventures.com" className="text-gray-400">Vilmure Ventures</a> App — Zero Ads</p></footer>
</div>);}
