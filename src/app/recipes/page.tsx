"use client";import { ArrowLeft } from "lucide-react";import Link from "next/link";import { getCompleted, recipes } from "@/lib/store";
export default function RecipesPage(){const completed=getCompleted();const done=recipes.filter(r=>completed.includes(r.id));
  return(<div className="min-h-screen bg-[#FFF7ED]"><div className="max-w-lg mx-auto px-4 py-6">
    <Link href="/kitchen" className="flex items-center gap-2 text-gray-400 text-sm mb-6"><ArrowLeft size={16}/>Kitchen</Link>
    <h1 className="text-2xl font-black mb-6" style={{color:"#F97316"}}>Recipe Book</h1>
    <p className="text-sm text-gray-400 mb-4">{done.length} recipes completed!</p>
    {done.length===0?<p className="text-center py-12 text-gray-300">Complete a recipe to see it here!</p>:
    <div className="space-y-3">{done.map(r=>(<div key={r.id} className="card p-4"><p className="font-black">{r.emoji} {r.name}</p><p className="text-xs text-gray-400 mt-1">{r.funFact}</p><p className="text-xs text-gray-300 mt-2 italic">{r.realRecipe}</p></div>))}</div>}
  </div></div>);
}
