"use client"

import { motion } from "framer-motion"
import { 
  Search, 
  MessageSquare, 
  Zap, 
  FileText, 
  Layout, 
  Share2,
  BookOpen,
  Cpu
} from "lucide-react"

const features = [
  {
    title: "AI Semantic Search",
    description: "Find exactly what you need across thousands of pages using natural language queries.",
    icon: Search,
    color: "emerald"
  },
  {
    title: "Document Chat",
    description: "Ask questions directly to your research papers and get cited answers instantly.",
    icon: MessageSquare,
    color: "blue"
  },
  {
    title: "Smart Summaries",
    description: "Get concise or detailed summaries of complex papers, broken down by methodology and findings.",
    icon: FileText,
    color: "purple"
  },
  {
    title: "Citation Manager",
    description: "Automatically extract and format citations in APA, MLA, IEEE, and BibTeX styles.",
    icon: Share2,
    color: "orange"
  },
  {
    title: "Knowledge Graph",
    description: "Visualize connections between different research papers, authors, and concepts.",
    icon: Layout,
    color: "pink"
  },
  {
    title: "Flashcard Generator",
    description: "Turn key concepts into interactive flashcards for better retention using spaced repetition.",
    icon: Zap,
    color: "yellow"
  }
]

export default function Features() {
  return (
    <section id="features" className="py-24 bg-[#030712] relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Powerful Features for <span className="text-gradient">Modern Research</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Everything you need to accelerate your academic and professional research 
            workflow in one unified platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group p-8 rounded-3xl bg-zinc-900/40 border border-white/5 hover:border-emerald-500/50 transition-all hover:bg-zinc-900/60"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 bg-zinc-800 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-zinc-400 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
