"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { BarChart3, TrendingUp, Users, FileText, Loader2, BookOpen } from "lucide-react"
import axios from "axios"

export default function AnalyticsPage() {
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/stats`)
        setStats(res.data)
      } catch (error) {
        console.error("Error fetching stats:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
      </div>
    )
  }

  const cards = [
    { label: "Total Papers Indexed", value: stats?.total_papers || "0", icon: FileText, color: "text-blue-400", bg: "bg-blue-500/10" },
    { label: "Total Pages Read", value: stats?.total_pages || "0", icon: BookOpen, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { label: "Unique Authors", value: stats?.total_authors || "0", icon: Users, color: "text-purple-400", bg: "bg-purple-500/10" },
    { label: "Research Productivity", value: "High", icon: TrendingUp, color: "text-amber-400", bg: "bg-amber-500/10" },
  ]

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Analytics</h1>
        <p className="text-zinc-500">Track your reading habits, database growth, and AI usage metrics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-2xl bg-zinc-900/40 border border-white/5 hover:bg-zinc-900/60 transition-colors"
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${card.bg}`}>
              <card.icon className={`w-6 h-6 ${card.color}`} />
            </div>
            <div className="text-3xl font-bold text-white mb-2">{card.value}</div>
            <div className="text-sm font-medium text-zinc-500">{card.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-8 rounded-[2rem] bg-zinc-900/20 border border-white/5 h-[300px] flex flex-col">
           <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <BarChart3 className="text-emerald-400" /> Reading Velocity (Last 7 Days)
           </h3>
           <div className="flex-1 flex items-end justify-between gap-2">
              {[40, 20, 60, 30, 80, 50, 90].map((h, i) => (
                 <motion.div 
                   key={i}
                   initial={{ height: 0 }}
                   animate={{ height: `${h}%` }}
                   transition={{ delay: 0.2 + (i * 0.1), duration: 0.5 }}
                   className="w-full bg-emerald-500/20 hover:bg-emerald-500/40 transition-colors rounded-t-md relative group cursor-pointer"
                 >
                    <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-zinc-800 text-white text-xs px-2 py-1 rounded">
                       {h} pgs
                    </div>
                 </motion.div>
              ))}
           </div>
        </div>

        <div className="p-8 rounded-[2rem] bg-zinc-900/20 border border-white/5 h-[300px] flex flex-col">
           <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <BarChart3 className="text-blue-400" /> Database Composition
           </h3>
           <div className="flex-1 flex flex-col justify-center gap-4">
              <div className="space-y-2">
                 <div className="flex justify-between text-sm text-zinc-400">
                    <span>Computer Science</span>
                    <span className="text-white">65%</span>
                 </div>
                 <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-[65%]" />
                 </div>
              </div>
              <div className="space-y-2">
                 <div className="flex justify-between text-sm text-zinc-400">
                    <span>Mathematics</span>
                    <span className="text-white">20%</span>
                 </div>
                 <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[20%]" />
                 </div>
              </div>
              <div className="space-y-2">
                 <div className="flex justify-between text-sm text-zinc-400">
                    <span>Physics</span>
                    <span className="text-white">15%</span>
                 </div>
                 <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 w-[15%]" />
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  )
}
