"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FileText, Loader2, Sparkles, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import axios from "axios"

const summaryTypes = [
  { id: "executive", label: "Executive Summary" },
  { id: "methodology", label: "Methodology" },
  { id: "findings", label: "Key Findings" },
  { id: "limitations", label: "Limitations & Future Work" },
]

export default function SummaryPage() {
  const [activeTab, setActiveTab] = useState("executive")
  const [paperTitle, setPaperTitle] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [summaries, setSummaries] = useState<Record<string, string>>({})
  const [error, setError] = useState<string | null>(null)

  const [availablePapers, setAvailablePapers] = useState<any[]>([])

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

  const handleGenerate = async (targetTab = activeTab, titleToUse = paperTitle) => {
    if (!titleToUse.trim()) return

    setIsLoading(true)
    setError(null)

    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/summary`, {
        title: titleToUse,
        type: targetTab
      })
      setSummaries(prev => ({...prev, [targetTab]: response.data.summary}))
    } catch (err) {
      console.error(err)
      setError("Failed to generate summary. Please ensure the backend is running.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleTabClick = (typeId: string) => {
    setActiveTab(typeId)
    if (paperTitle.trim() && !summaries[typeId] && !isLoading) {
      handleGenerate(typeId, paperTitle)
    }
  }

  const handleTitleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPaperTitle(e.target.value)
    setSummaries({})
  }

  const currentSummary = summaries[activeTab]

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Smart Summaries</h1>
        <p className="text-zinc-500">Generate tailored insights from any uploaded paper.</p>
      </div>

      <div className="flex items-center gap-4 p-4 rounded-[2rem] bg-zinc-900/40 border border-white/5 shadow-2xl">
        <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
          <FileText className="text-emerald-400" />
        </div>
        <select
          value={paperTitle}
          onChange={handleTitleChange}
          className="flex-1 bg-transparent border-none focus:ring-0 text-white cursor-pointer appearance-none outline-none"
        >
          <option value="" disabled className="text-zinc-500 bg-zinc-900">Select an uploaded paper...</option>
          {availablePapers.map((p, i) => (
            <option key={i} value={p.title} className="bg-zinc-900 text-white">{p.title}</option>
          ))}
        </select>
        <Button 
          onClick={() => handleGenerate(activeTab, paperTitle)}
          disabled={isLoading || !paperTitle.trim()}
          className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl px-8"
        >
          {isLoading && !currentSummary ? <Loader2 className="animate-spin" size={20} /> : "Generate"}
        </Button>
      </div>

      <div className="flex gap-2 p-1 bg-zinc-900/50 rounded-2xl w-fit">
        {summaryTypes.map(type => (
          <button
            key={type.id}
            onClick={() => handleTabClick(type.id)}
            className={`
              px-6 py-2 rounded-xl text-sm font-medium transition-all
              ${activeTab === type.id ? 'bg-emerald-500/20 text-emerald-400 shadow-sm' : 'text-zinc-500 hover:text-white hover:bg-white/5'}
            `}
          >
            {type.label}
          </button>
        ))}
      </div>

      <div className="min-h-[400px] p-8 rounded-[2rem] bg-zinc-900/20 border border-white/5 relative">
        <AnimatePresence mode="wait">
          {isLoading && !currentSummary && (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center text-emerald-400"
            >
              <Loader2 className="w-10 h-10 animate-spin mb-4" />
              <p className="text-sm font-medium animate-pulse">Generating {activeTab} summary...</p>
            </motion.div>
          )}

          {error && !isLoading && (
            <motion.div 
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center text-red-400 gap-4"
            >
              <AlertCircle size={40} />
              <p>{error}</p>
            </motion.div>
          )}

          {currentSummary && (
            <motion.div
              key={`summary-${activeTab}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="prose prose-invert max-w-none"
            >
              <div className="flex items-center gap-2 mb-6 border-b border-white/5 pb-4">
                 <Sparkles className="text-emerald-400 w-5 h-5" />
                 <h2 className="text-xl font-bold m-0 text-white capitalize">{activeTab} Summary</h2>
                 {isLoading && <Loader2 className="w-4 h-4 animate-spin text-emerald-400 ml-4" />}
              </div>
              <div className="text-zinc-300 leading-relaxed whitespace-pre-wrap">
                 {currentSummary}
              </div>
            </motion.div>
          )}

          {!currentSummary && !isLoading && !error && (
            <motion.div 
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 flex flex-col items-center justify-center text-zinc-600"
            >
              <FileText size={48} className="mb-4 opacity-20" />
              <p>Select a paper and summary type to begin.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
