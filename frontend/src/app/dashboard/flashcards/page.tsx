"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Zap, 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  ChevronLeft, 
  ChevronRight,
  Plus,
  Brain,
  Loader2,
  BookOpen,
  AlertCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import axios from "axios"

export default function FlashcardsPage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [direction, setDirection] = useState(0)
  const [flashcards, setFlashcards] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [paperTitle, setPaperTitle] = useState("")
  const [availablePapers, setAvailablePapers] = useState<any[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPapers = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/papers`)
        setAvailablePapers(res.data.papers || [])
      } catch (err) {
        console.error("Failed to fetch papers list", err)
      }
    }
    fetchPapers()
  }, [])

  const handleGenerate = async () => {
    if (!paperTitle) return

    setLoading(true)
    setError(null)
    setFlashcards([])

    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/flashcards`, {
        title: paperTitle,
        count: 5
      })
      
      if (response.data.flashcards && response.data.flashcards.length > 0) {
        const newCards = response.data.flashcards.map((c: any, i: number) => ({
          id: i,
          question: c.front,
          answer: c.back,
          paper: paperTitle
        }))
        setFlashcards(newCards)
        setCurrentIndex(0)
        setIsFlipped(false)
      } else {
        setError("No flashcards were generated. The paper might be too short or empty.")
      }
    } catch (err) {
      console.error(err)
      setError("Failed to generate flashcards. Ensure the backend is running.")
    } finally {
      setLoading(false)
    }
  }

  const currentCard = flashcards[currentIndex]

  const handleNext = () => {
    if (flashcards.length === 0) return
    setDirection(1)
    setIsFlipped(false)
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % flashcards.length)
    }, 200)
  }

  const handlePrev = () => {
    if (flashcards.length === 0) return
    setDirection(-1)
    setIsFlipped(false)
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length)
    }, 200)
  }

  return (
    <div className="max-w-6xl mx-auto space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Smart Flashcards</h1>
          <p className="text-zinc-500">Auto-generate study cards from your research papers.</p>
        </div>
        <Button 
           onClick={handleGenerate} 
           disabled={loading || !paperTitle}
           className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl gap-2"
        >
           {loading ? <Loader2 size={18} className="animate-spin" /> : <Plus size={18} />}
           {loading ? "Generating..." : "Generate New"}
        </Button>
      </div>

      <div className="p-6 rounded-[2rem] bg-zinc-900/40 border border-white/5 shadow-2xl flex flex-col sm:flex-row items-center gap-4">
        <div className="flex-1 flex items-center gap-4 w-full">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
            <BookOpen className="text-emerald-400" />
          </div>
          <select 
            value={paperTitle}
            onChange={(e) => setPaperTitle(e.target.value)}
            className="flex-1 bg-transparent border-none focus:ring-0 text-white cursor-pointer appearance-none outline-none"
          >
            <option value="" disabled className="text-zinc-500 bg-zinc-900">Select an uploaded paper to study...</option>
            {availablePapers.map((p, i) => (
              <option key={i} value={p.title} className="bg-zinc-900 text-white">{p.title}</option>
            ))}
          </select>
        </div> 
      </div>

      {flashcards.length > 0 ? (
        <>
          <div className="flex items-center gap-6">
             <div className="flex-1 h-2 bg-zinc-900 rounded-full overflow-hidden border border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentIndex + 1) / flashcards.length) * 100}%` }}
                  className="h-full bg-emerald-500"
                />
             </div>
             <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">
                Card {currentIndex + 1} of {flashcards.length}
             </span>
          </div>

          <div className="relative h-[400px] perspective-1000">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                initial={{ opacity: 0, x: direction * 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -100 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full"
              >
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                  className="relative w-full h-full preserve-3d cursor-pointer"
                  onClick={() => setIsFlipped(!isFlipped)}
                >
                  <div className="absolute inset-0 backface-hidden flex flex-col items-center justify-center p-12 text-center rounded-[3rem] bg-zinc-900/40 border border-white/10 shadow-2xl">
                     <div className="absolute top-8 left-8 flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
                        <Brain size={12} />
                        Concept Check
                     </div>
                     <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight">
                        {currentCard?.question}
                     </h2>
                     <p className="mt-8 text-zinc-500 text-sm flex items-center gap-2">
                        <RotateCcw size={14} />
                        Click to flip
                     </p>
                  </div>

                  <div 
                    className="absolute inset-0 backface-hidden flex flex-col items-center justify-center p-12 text-center rounded-[3rem] bg-emerald-600 border border-emerald-400 shadow-2xl rotate-y-180"
                  >
                     <h2 className="text-xl md:text-2xl font-bold text-white leading-relaxed">
                        {currentCard?.answer}
                     </h2>
                     <div className="mt-12 flex gap-4">
                        <Button variant="ghost" className="text-white hover:bg-white/10 rounded-xl gap-2">
                           <XCircle size={20} />
                           Hard
                        </Button>
                        <Button variant="ghost" className="text-white hover:bg-white/10 rounded-xl gap-2">
                           <CheckCircle2 size={20} />
                           Easy
                        </Button>
                     </div>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-8">
             <Button 
              onClick={handlePrev}
              variant="outline" 
              className="w-14 h-14 rounded-2xl border-white/10 text-zinc-400 hover:text-white"
             >
                <ChevronLeft size={24} />
             </Button>
             <Button 
              onClick={handleNext}
              variant="outline" 
              className="w-14 h-14 rounded-2xl border-white/10 text-zinc-400 hover:text-white"
             >
                <ChevronRight size={24} />
             </Button>
          </div>
        </>
      ) : (
        <div className="min-h-[400px] flex flex-col items-center justify-center text-zinc-500 border border-dashed border-white/10 rounded-[3rem] bg-zinc-900/10">
          {loading ? (
            <>
              <Loader2 className="w-12 h-12 mb-4 animate-spin text-emerald-500" />
              <p className="animate-pulse">AI is studying your paper and creating cards...</p>
            </>
          ) : error ? (
            <>
              <AlertCircle className="w-12 h-12 mb-4 text-red-400" />
              <p className="text-red-400">{error}</p>
            </>
          ) : (
            <>
              <Zap className="w-12 h-12 mb-4 opacity-20" />
              <p>Select a paper and click 'Generate' to create your study deck.</p>
            </>
          )}
        </div>
      )}

      <style jsx global>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  )
}
