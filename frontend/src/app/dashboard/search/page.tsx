"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Search, 
  Filter, 
  ArrowRight, 
  FileText, 
  Calendar, 
  User,
  MoreVertical,
  ExternalLink
} from "lucide-react"
import { Button } from "@/components/ui/button"
import axios from "axios"

interface SearchResult {
  content: string
  metadata: {
    title: string
    author: string
    source: string
    page: number
  }
  score: number
}

export default function SearchPage() {
  const [query, setQuery] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [results, setResults] = useState<SearchResult[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return

    setIsSearching(true)
    setError(null)
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/search`, {
        params: { q: query, limit: 5 }
      })
      setResults(response.data.results)
    } catch (err) {
      console.error("Search failed:", err)
      setError("Failed to fetch results. Please check the backend connection.")
    } finally {
      setIsSearching(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-4">Semantic Search</h1>
        <p className="text-zinc-500">Search across your entire research library using natural language.</p>
      </div>

      {/* Search Input */}
      <form onSubmit={handleSearch} className="relative max-w-3xl mx-auto group">
        <div className="absolute inset-0 bg-emerald-500/10 blur-3xl opacity-0 group-focus-within:opacity-100 transition-opacity rounded-full" />
        <div className="relative flex items-center bg-zinc-900 border border-white/10 rounded-[2rem] p-2 pr-4 shadow-2xl focus-within:border-emerald-500/50 transition-all">
          <div className="pl-6 pr-4">
             <Search className="text-zinc-500" size={24} />
          </div>
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. How does self-attention work in Transformers?" 
            className="flex-1 bg-transparent border-none focus:ring-0 text-lg py-4 text-zinc-100 placeholder:text-zinc-600"
          />
          <Button 
            type="submit"
            disabled={isSearching || !query.trim()}
            className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl px-8 h-12 shadow-lg shadow-emerald-900/20"
          >
            {isSearching ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : "Search"}
          </Button>
        </div>
      </form>

      <div className="flex items-center justify-between border-b border-white/5 pb-4">
         <div className="flex gap-4">
            <Button variant="ghost" size="sm" className="text-emerald-400 bg-emerald-500/10 rounded-lg">All Results</Button>
            <Button variant="ghost" size="sm" className="text-zinc-500 hover:text-white">Papers</Button>
            <Button variant="ghost" size="sm" className="text-zinc-500 hover:text-white">Authors</Button>
         </div>
         <Button variant="outline" size="sm" className="border-white/10 text-zinc-400 gap-2 rounded-lg">
            <Filter size={14} />
            Filters
         </Button>
      </div>

      {/* Results */}
      <div className="space-y-6">
        {error && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-center">
            {error}
          </div>
        )}
        <AnimatePresence mode="wait">
          {results ? (
            results.map((result, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-[2rem] bg-zinc-900/40 border border-white/5 hover:border-emerald-500/30 transition-all group cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm mb-1">
                       <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                       {Math.round(result.score * 100)}% Relevance
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                       {result.metadata.title}
                    </h3>
                  </div>
                  <Button variant="ghost" size="icon" className="text-zinc-600 hover:text-white">
                     <MoreVertical size={20} />
                  </Button>
                </div>

                <p className="text-zinc-400 leading-relaxed mb-6 text-sm italic line-clamp-3">
                   "{result.content}"
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                   <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2 text-xs text-zinc-500">
                         <FileText size={14} />
                         {result.metadata.source}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-zinc-500">
                         <User size={14} />
                         {result.metadata.author}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-zinc-500">
                         <span className="px-2 py-0.5 bg-zinc-800 rounded border border-white/5 text-[10px]">
                           Pg. {result.metadata.page}
                         </span>
                      </div>
                   </div>
                   <Button variant="ghost" size="sm" className="text-emerald-400 group/btn">
                      Read Paper
                      <ArrowRight size={14} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                   </Button>
                </div>
              </motion.div>
            ))
          ) : isSearching ? (
             <div className="space-y-6">
                {[1, 2, 3].map(i => (
                   <div key={i} className="p-8 rounded-[2rem] bg-zinc-900/20 border border-white/5 animate-pulse">
                      <div className="h-4 w-32 bg-zinc-800 rounded mb-4" />
                      <div className="h-8 w-64 bg-zinc-800 rounded mb-6" />
                      <div className="space-y-2">
                         <div className="h-4 w-full bg-zinc-800/50 rounded" />
                         <div className="h-4 w-5/6 bg-zinc-800/50 rounded" />
                      </div>
                   </div>
                ))}
             </div>
          ) : (
            <div className="py-20 text-center">
               <div className="w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center mx-auto mb-6">
                  <Search size={32} className="text-zinc-700" />
               </div>
               <h3 className="text-xl font-bold text-zinc-400">Ready to search?</h3>
               <p className="text-zinc-600 mt-2">Enter a query above to explore your research database.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

