"use client";import { motion, AnimatePresence } from "framer-motion";import { ArrowLeft, ArrowRight, BookOpen, ChefHat } from "lucide-react";import Link from "next/link";import { useSearchParams } from "next/navigation";import { useState, Suspense } from "react";import { markCompleted, recipes } from "@/lib/store";
function CookContent(){
  const params=useSearchParams();const id=params.get("recipe")||"r1";
  const recipe=recipes.find(r=>r.id===id)||recipes[0];
  const[step,setStep]=useState(0);const[done,setDone]=useState(false);const[showReal,setShowReal]=useState(false);
  const complete=()=>{markCompleted(recipe.id);setDone(true)};
  if(done)return(<div className="min-h-screen bg-[#FFF7ED] flex items-center justify-center px-4"><motion.div initial={{scale:0.8,opacity:0}} animate={{scale:1,opacity:1}} className="text-center">
    <span className="text-6xl block mb-4">🎉</span><h1 className="text-3xl font-black mb-2" style={{color:"#F97316"}}>Chef&apos;s Kiss!</h1>
    <p className="text-gray-400 mb-2">You made {recipe.name}!</p>
    <p className="text-sm text-gray-300 mb-6" style={{color:"#22C55E"}}>Fun fact: {recipe.funFact}</p>
    {!showReal?<button onClick={()=>setShowReal(true)} className="card px-6 py-3 text-sm font-bold flex items-center gap-2 mx-auto mb-4"><BookOpen size={16}/>See Real Recipe</button>:
    <div className="card p-5 text-left mb-4"><p className="text-xs font-bold text-gray-400 uppercase mb-2">Real Recipe (make with a grown-up!)</p><p className="text-sm text-gray-600">{recipe.realRecipe}</p></div>}
    <Link href="/kitchen" className="inline-block px-6 py-3 rounded-2xl orange-gradient text-white font-bold">Back to Kitchen</Link>
  </motion.div></div>);
  const currentStep=recipe.steps[step];
  return(<div className="min-h-screen bg-[#FFF7ED]"><div className="max-w-md mx-auto px-4 py-6">
    <Link href="/kitchen" className="flex items-center gap-2 text-gray-400 text-sm mb-6"><ArrowLeft size={16}/>Kitchen</Link>
    <div className="text-center mb-4"><span className="text-4xl">{recipe.emoji}</span><h1 className="text-xl font-black mt-2" style={{color:"#F97316"}}>{recipe.name}</h1><p className="text-xs text-gray-400">Step {step+1} of {recipe.steps.length}</p></div>
    <div className="w-full h-2 rounded-full bg-gray-100 mb-6"><div className="h-full rounded-full orange-gradient transition-all" style={{width:`${((step+1)/recipe.steps.length)*100}%`}}/></div>
    <AnimatePresence mode="wait"><motion.div key={step} initial={{opacity:0,x:50}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-50}} className="card p-8 text-center mb-6">
      <p className="text-2xl font-black mb-4">{currentStep.instruction}</p>
      {currentStep.math&&<p className="text-sm px-3 py-1.5 rounded-full inline-block mb-2" style={{backgroundColor:"#34D39920",color:"#059669"}}>🔢 {currentStep.math}</p>}
      {currentStep.science&&<p className="text-sm px-3 py-1.5 rounded-full inline-block" style={{backgroundColor:"#A78BFA20",color:"#7C3AED"}}>🔬 {currentStep.science}</p>}
    </motion.div></AnimatePresence>
    <div className="flex justify-between"><button onClick={()=>setStep(Math.max(0,step-1))} disabled={step===0} className="px-6 py-3 rounded-2xl bg-gray-100 font-bold text-sm disabled:opacity-20">← Back</button>
    {step<recipe.steps.length-1?<button onClick={()=>setStep(step+1)} className="px-6 py-3 rounded-2xl orange-gradient text-white font-bold text-sm">Done! Next →</button>:
    <button onClick={complete} className="px-6 py-3 rounded-2xl orange-gradient text-white font-bold text-sm">🎉 Finish!</button>}</div>
  </div></div>);
}
export default function CookPage(){return<Suspense fallback={<div className="min-h-screen bg-[#FFF7ED] flex items-center justify-center">Loading...</div>}><CookContent/></Suspense>}
