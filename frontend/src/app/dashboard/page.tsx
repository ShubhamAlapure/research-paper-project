"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { 
  FileText, 
  MessageSquare, 
  Zap, 
  TrendingUp,
  Clock,
  ArrowUpRight,
  Loader2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import axios from "axios"

export default function DashboardPage() {
  const [statsData, setStatsData] = useState<any>(null)
  const [papers, setPapers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsRes, papersRes] = await Promise.all([
          axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/stats`),
          axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/papers`)
        ])
        setStatsData(statsRes.data)
        setPapers(papersRes.data.papers.slice(0, 5)) // Get latest 5 papers
      } catch (error) {
        console.error("Error fetching dashboard data:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchDashboardData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
      </div>
    )
  }

  const stats = [
    { label: "Total Papers", value: statsData?.total_papers || "0", icon: FileText, change: "Indexed", color: "text-blue-400" },
    { label: "Total Pages", value: statsData?.total_pages || "0", icon: MessageSquare, change: "Analyzed", color: "text-emerald-400" },
    { label: "Unique Authors", value: statsData?.total_authors || "0", icon: Zap, change: "Discovered", color: "text-yellow-400" },
    { label: "Research Score", value: "98", icon: TrendingUp, change: "Top 1%", color: "text-purple-400" },
  ]

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Welcome back, Researcher</h1>
        <p className="text-zinc-500">Here's what's happening with your research knowledge base.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-2xl bg-zinc-900/40 border border-white/5 hover:border-white/10 transition-colors"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-lg bg-zinc-800 ${stat.color}`}>
                <stat.icon size={20} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">{stat.change}</span>
            </div>
            <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-sm text-zinc-500">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Papers */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Recent Research</h2>
            <Button variant="link" className="text-emerald-400 text-sm">View All</Button>
          </div>
          <div className="space-y-4">
            {papers.length === 0 ? (
               <div className="p-8 text-center border border-dashed border-white/10 rounded-xl bg-zinc-900/20">
                 <p className="text-zinc-500 mb-4">No papers uploaded yet.</p>
                 <a href="/dashboard/upload">
                   <Button className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl">Upload Your First Paper</Button>
                 </a>
               </div>
            ) : (
              papers.map((paper, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-center justify-between p-4 rounded-xl bg-zinc-900/20 border border-white/5 hover:bg-zinc-900/40 transition-colors group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center">
                      <FileText size={20} className="text-zinc-500" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-zinc-200 group-hover:text-emerald-400 transition-colors">{paper.title}</h3>
                      <p className="text-xs text-zinc-500">{paper.author || "Unknown Author"} • {paper.page_count || "?"} Pages</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase">
                      Indexed
                    </span>
                    <ArrowUpRight size={16} className="text-zinc-600 group-hover:text-white transition-colors" />
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>

        {/* AI Insights Card */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-white">AI Insights</h2>
          <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
               <Zap size={80} className="text-emerald-400" />
            </div>
            <h3 className="text-lg font-bold text-emerald-400 mb-4 flex items-center gap-2">
               <Sparkles className="w-5 h-5" />
               Daily Suggestion
            </h3>
            <p className="text-sm text-zinc-300 leading-relaxed mb-6">
               "Based on your recent uploads, you might want to explore the latest research on Vector Databases and RAG implementations for better efficiency."
            </p>
            <Button className="w-full bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/20 rounded-xl">
               Explore Topic
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Sparkles({ className }: { className?: string }) {
  return (
    <svg 
      className={className}
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
      <path d="M5 3v4"/>
      <path d="M19 17v4"/>
      <path d="M3 5h4"/>
      <path d="M17 19h4"/>
    </svg>
  )
}
