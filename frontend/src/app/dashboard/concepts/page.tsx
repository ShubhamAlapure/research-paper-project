"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Brain, GraduationCap, Sparkles, Loader2, BookOpen, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"
import axios from "axios"

export default function ConceptPage() {
  const [concept, setConcept] = useState("")
  const [context, setContext] = useState("")
  const [level, setLevel] = useState<"beginner" | "advanced">("beginner")
  const [isLoading, setIsLoading] = useState(false)
  const [explanation, setExplanation] = useState("")
  const [error, setError] = useState<string | null>(null)

  const handleExplain = async () => {
    if (!concept.trim()) return

    setIsLoading(true)
    setError(null)
    setExplanation("")

    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/explain`, {
        concept,
        context,
        level
      })
      setExplanation(response.data.explanation)
    } catch (err) {
      console.error(err)
      setError("Failed to generate explanation.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-4">Concept Explanation Engine</h1>
        <p className="text-zinc-500 max-w-2xl mx-auto">
          Encountered a complex term in a paper? Paste it here and let our AI break it down for you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <div className="space-y-6">
          <div className="p-6 rounded-[2rem] bg-zinc-900/40 border border-white/5 shadow-xl">
             <div className="mb-6">
                <label className="block text-sm font-bold text-zinc-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                   <Brain size={16} className="text-emerald-400" />
                   Target Concept
                </label>
                <input 
                  type="text" 
                  value={concept}
                  onChange={(e) => setConcept(e.target.value)}
                  placeholder="e.g. Differentiable Neural Computers" 
                  className="w-full bg-zinc-950 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
                />
             </div>

             <div className="mb-8">
                <label className="block text-sm font-bold text-zinc-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                   <Quote size={16} className="text-blue-400" />
                   Context (Optional)
                </label>
                <textarea 
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  placeholder="Paste the paragraph where you found this term..." 
                  className="w-full h-32 bg-zinc-950 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-emerald-500/50 transition-colors resize-none"
                />
             </div>

             <div className="flex items-center gap-4 mb-8 p-1 bg-zinc-950 rounded-xl w-fit">
                <button
                  onClick={() => setLevel("beginner")}
                  className={`
                    flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium transition-all
                    ${level === "beginner" ? 'bg-emerald-500/20 text-emerald-400' : 'text-zinc-500 hover:text-white'}
                  `}
                >
                  <Sparkles size={16} />
                  Beginner
                </button>
                <button
                  onClick={() => setLevel("advanced")}
                  className={`
                    flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium transition-all
                    ${level === "advanced" ? 'bg-blue-500/20 text-blue-400' : 'text-zinc-500 hover:text-white'}
                  `}
                >
                  <GraduationCap size={16} />
                  Advanced
                </button>
             </div>

             <Button 
              onClick={handleExplain}
              disabled={isLoading || !concept.trim()}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl py-6 text-lg"
             >
               {isLoading ? <Loader2 className="animate-spin mr-2" /> : "Break It Down"}
             </Button>
          </div>
        </div>

        {/* Output Area */}
        <div className="relative">
           <div className={`absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-blue-500/5 rounded-[2rem] -z-10 transition-opacity duration-500 ${explanation ? 'opacity-100' : 'opacity-0'}`} />
           <div className="h-full min-h-[500px] p-8 rounded-[2rem] bg-zinc-900/20 border border-white/5 backdrop-blur-sm relative overflow-hidden">
              <AnimatePresence mode="wait">
                 {isLoading && (
                    <motion.div 
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex flex-col items-center justify-center text-emerald-400"
                    >
                      <div className="relative w-16 h-16 mb-4">
                         <div className="absolute inset-0 border-t-2 border-emerald-400 rounded-full animate-spin" />
                         <div className="absolute inset-2 border-r-2 border-blue-400 rounded-full animate-spin animation-delay-150" />
                         <div className="absolute inset-4 border-b-2 border-purple-400 rounded-full animate-spin animation-delay-300" />
                      </div>
                      <p className="font-medium animate-pulse">Simplifying complexity...</p>
                    </motion.div>
                 )}

                 {error && !isLoading && (
                    <motion.div 
                      key="error"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex items-center justify-center text-red-400 p-8 text-center"
                    >
                      <p>{error}</p>
                    </motion.div>
                 )}

                 {explanation && !isLoading && !error && (
                    <motion.div
                      key="explanation"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="h-full overflow-y-auto custom-scrollbar pr-4 prose prose-invert"
                    >
                       <div className="flex items-center gap-3 mb-6">
                          <div className={`p-2 rounded-lg ${level === 'beginner' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-blue-500/20 text-blue-400'}`}>
                             {level === 'beginner' ? <Sparkles size={20} /> : <GraduationCap size={20} />}
                          </div>
                          <h2 className="text-xl font-bold m-0 text-white">Explanation</h2>
                       </div>
                       <div className="text-zinc-300 leading-relaxed whitespace-pre-wrap">
                          {explanation}
                       </div>
                    </motion.div>
                 )}

                 {!explanation && !isLoading && !error && (
                    <motion.div 
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 flex flex-col items-center justify-center text-zinc-600 text-center px-8"
                    >
                      <BookOpen size={64} className="mb-6 opacity-20" />
                      <h3 className="text-xl font-bold text-zinc-500 mb-2">Awaiting Input</h3>
                      <p className="text-sm">Enter a concept and hit 'Break It Down' to see the magic happen.</p>
                    </motion.div>
                 )}
              </AnimatePresence>
           </div>
        </div>
      </div>
    </div>
  )
}
