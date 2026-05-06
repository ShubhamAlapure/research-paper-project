"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight, Sparkles, FileText, Search } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@clerk/nextjs"

export default function Hero() {
  const { isSignedIn } = useAuth()
  
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium mb-6">
            <Sparkles className="w-3 h-3" />
            <span>AI-Powered Research Intelligence</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
            Research Faster. <br />
            <span className="text-gradient">Understand Deeper.</span>
          </h1>
          
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            The all-in-one AI research workspace. Upload papers, extract citations, 
            generate summaries, and chat with your documents in seconds.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {isSignedIn ? (
              <Link href="/dashboard">
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl px-8 py-6 text-lg shadow-lg shadow-emerald-900/20 group">
                  Go to Dashboard 
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            ) : (
              <Link href="/sign-up">
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl px-8 py-6 text-lg shadow-lg shadow-emerald-900/20 group">
                  Start Researching 
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            )}
            <Button size="lg" variant="outline" className="border-zinc-800 text-zinc-300 hover:bg-zinc-900 rounded-2xl px-8 py-6 text-lg">
              Watch Demo
            </Button>
          </div>
        </motion.div>

        {/* Dashboard Mockup Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-20 relative max-w-5xl mx-auto"
        >
          <div className="rounded-2xl border border-white/10 bg-zinc-900/50 backdrop-blur-sm p-4 shadow-2xl overflow-hidden">
            <div className="rounded-xl overflow-hidden border border-white/5 bg-zinc-950 aspect-[16/9] flex">
              {/* Mock Sidebar */}
              <div className="w-48 border-r border-white/5 p-4 flex flex-col gap-4">
                <div className="h-4 w-full bg-zinc-900 rounded" />
                <div className="h-4 w-3/4 bg-zinc-900 rounded" />
                <div className="h-4 w-5/6 bg-zinc-900 rounded" />
                <div className="mt-auto h-10 w-full bg-zinc-900 rounded-lg" />
              </div>
              {/* Mock Content */}
              <div className="flex-1 p-8 text-left">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <div className="h-8 w-64 bg-zinc-900 rounded-lg mb-2" />
                    <div className="h-4 w-96 bg-zinc-900/50 rounded" />
                  </div>
                  <div className="h-10 w-32 bg-emerald-500/20 rounded-lg" />
                </div>
                <div className="grid grid-cols-3 gap-6">
                  <div className="h-32 bg-zinc-900/30 rounded-xl border border-white/5" />
                  <div className="h-32 bg-zinc-900/30 rounded-xl border border-white/5" />
                  <div className="h-32 bg-zinc-900/30 rounded-xl border border-white/5" />
                </div>
                <div className="mt-8 h-48 bg-zinc-900/20 rounded-xl border border-white/5 border-dashed flex items-center justify-center">
                   <div className="text-zinc-700 flex flex-col items-center gap-2">
                      <FileText className="w-8 h-8 opacity-20" />
                      <span className="text-xs uppercase tracking-widest font-bold opacity-20">AI Analysis Active</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
          {/* Floating elements */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 glass-dark p-4 rounded-2xl border border-emerald-500/20 shadow-xl hidden lg:block"
          >
            <div className="flex items-center gap-3">
              <div className="bg-emerald-500/20 p-2 rounded-lg">
                <Sparkles className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-xs text-zinc-500">Summary Generated</p>
                <p className="text-sm font-bold text-white">98% Accuracy</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 -left-12 glass-dark p-4 rounded-2xl border border-blue-500/20 shadow-xl hidden lg:block"
          >
            <div className="flex items-center gap-3">
              <div className="bg-blue-500/20 p-2 rounded-lg">
                <Search className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-xs text-zinc-500">Semantic Search</p>
                <p className="text-sm font-bold text-white">12 Papers Found</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
