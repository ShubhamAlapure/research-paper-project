"use client"

import { useAuth, UserButton } from "@clerk/nextjs"
import { motion, AnimatePresence } from "framer-motion"
import { 
  LayoutDashboard, 
  FileText, 
  MessageSquare, 
  Search, 
  Zap, 
  BarChart3, 
  Settings,
  ChevronLeft,
  ChevronRight,
  Plus,
  BookOpen,
  Brain,
  Network
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"

const sidebarItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
  { icon: FileText, label: "My Papers", href: "/dashboard/papers" },
  { icon: MessageSquare, label: "Research Chat", href: "/dashboard/chat" },
  { icon: Search, label: "Semantic Search", href: "/dashboard/search" },
  { icon: BookOpen, label: "Smart Summaries", href: "/dashboard/summary" },
  { icon: Brain, label: "Concept Engine", href: "/dashboard/concepts" },
  { icon: Network, label: "Knowledge Graph", href: "/dashboard/graph" },
  { icon: Zap, label: "Flashcards", href: "/dashboard/flashcards" },
  { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics" },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const pathname = usePathname()

  return (
    <div className="flex h-screen bg-[#030712] text-zinc-100 overflow-hidden">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isCollapsed ? 80 : 260 }}
        className="relative flex flex-col border-r border-white/5 bg-zinc-950/50 backdrop-blur-xl z-20"
      >
        <div className="p-6 flex items-center justify-between">
          {!isCollapsed && (
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xl font-bold text-gradient"
            >
              ResearchAI
            </motion.span>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-zinc-500 hover:text-white"
          >
            {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </Button>
        </div>

        <div className="px-4 py-6 flex flex-col gap-2 flex-1">
          <Link href="/dashboard/upload">
             <Button className="w-full bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl mb-6 shadow-lg shadow-emerald-900/20">
                <Plus size={20} className={isCollapsed ? "" : "mr-2"} />
                {!isCollapsed && "New Research"}
             </Button>
          </Link>

          {sidebarItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link key={item.label} href={item.href}>
                <div className={`
                  flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200 group
                  ${isActive ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'text-zinc-500 hover:text-zinc-200 hover:bg-white/5'}
                `}>
                  <item.icon size={22} className={isActive ? 'text-emerald-400' : 'group-hover:text-zinc-200'} />
                  {!isCollapsed && (
                    <motion.span 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-sm font-medium"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </div>
              </Link>
            )
          })}
        </div>

        <div className="p-4 border-t border-white/5 flex items-center gap-3">
          <UserButton afterSignOutUrl="/" />
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="text-xs font-medium text-zinc-300">My Account</span>
              <span className="text-[10px] text-zinc-500">Premium Plan</span>
            </div>
          )}
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
         {/* Top Bar */}
         <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-zinc-950/20 backdrop-blur-sm">
            <div className="text-sm text-zinc-400">
               Dashboard / <span className="text-zinc-100 font-medium">Overview</span>
            </div>
            <div className="flex items-center gap-4">
               <div className="relative">
                  <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input 
                    type="text" 
                    placeholder="Global search..." 
                    className="bg-zinc-900/50 border border-white/5 rounded-lg pl-10 pr-4 py-1.5 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors w-64"
                  />
               </div>
               <Button variant="ghost" size="icon" className="text-zinc-500 hover:text-white">
                  <Settings size={20} />
               </Button>
            </div>
         </header>

         {/* Scrollable Content Area */}
         <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
            {children}
         </div>
      </main>
    </div>
  )
}
