"use client";import { motion } from "framer-motion";import { ArrowLeft, Star } from "lucide-react";import Link from "next/link";import { getCompleted, recipes } from "@/lib/store";
const cats=["Breakfast","Lunch","Dinner","Snacks","Drinks","Desserts"];
export default function KitchenPage(){
  const completed=getCompleted();
  return(<div className="min-h-screen bg-[#FFF7ED]"><div className="max-w-lg mx-auto px-4 py-6">
    <div className="flex items-center justify-between mb-6"><Link href="/" className="flex items-center gap-2 text-gray-400 text-sm"><ArrowLeft size={16}/>Back</Link><div className="flex items-center gap-1"><Star size={16} fill="#FBBF24" style={{color:"#FBBF24"}}/><span className="font-black">{completed.length}/{recipes.length}</span></div></div>
    <h1 className="text-2xl font-black mb-6" style={{color:"#F97316"}}>What are we making?</h1>
    <div className="space-y-3">{recipes.map((r,i)=>{const done=completed.includes(r.id);return(
      <motion.div key={r.id} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.05}}>
        <Link href={`/cook?recipe=${r.id}`} className={`card p-5 flex items-center gap-4 block ${done?"opacity-60":""}`}>
          <span className="text-3xl">{r.emoji}</span>
          <div className="flex-1"><p className="font-black">{r.name}</p><p className="text-xs text-gray-400">{r.category} · {r.time} · {"⭐".repeat(r.difficulty)}</p></div>
          {done&&<span className="text-xl">✅</span>}
        </Link>
      </motion.div>
    )})}</div>
  </div></div>);
}
