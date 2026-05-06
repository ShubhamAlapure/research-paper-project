"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { FileText, Loader2, ArrowUpRight, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import axios from "axios"
import Link from "next/link"

export default function MyPapersPage() {
  const [papers, setPapers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const fetchPapers = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/papers`)
        setPapers(res.data.papers || [])
      } catch (error) {
        console.error("Error fetching papers:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchPapers()
  }, [])

  const filteredPapers = papers.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    (p.author && p.author.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">My Papers</h1>
          <p className="text-zinc-500">Manage and explore all your uploaded research documents.</p>
        </div>
        <Link href="/dashboard/upload">
          <Button className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl">
            Upload New Paper
          </Button>
        </Link>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-5 h-5" />
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by title or author..." 
          className="w-full bg-zinc-900/40 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
        />
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
        </div>
      ) : filteredPapers.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-zinc-500 border border-dashed border-white/10 rounded-2xl bg-zinc-900/20">
          <FileText className="w-12 h-12 mb-4 opacity-20" />
          <p>No papers found. Try uploading one or change your search query.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredPapers.map((paper, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-start gap-4 p-5 rounded-2xl bg-zinc-900/40 border border-white/5 hover:border-emerald-500/30 transition-all group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                <FileText className="text-emerald-400 w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-semibold text-zinc-200 group-hover:text-emerald-400 transition-colors truncate">{paper.title}</h3>
                <p className="text-sm text-zinc-500 mt-1">{paper.author || "Unknown Author"} • {paper.page_count || "?"} Pages</p>
                <div className="flex gap-2 mt-3">
                   <span className="px-2 py-1 rounded-md bg-zinc-800 text-zinc-400 text-[10px] font-bold uppercase">Indexed</span>
                   <span className="px-2 py-1 rounded-md bg-zinc-800 text-zinc-400 text-[10px] font-bold uppercase">Vectorized</span>
                </div>
              </div>
              <ArrowUpRight className="text-zinc-600 group-hover:text-emerald-400 transition-colors flex-shrink-0" />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
