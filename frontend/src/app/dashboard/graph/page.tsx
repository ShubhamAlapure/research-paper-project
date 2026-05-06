"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { Share2, Maximize, Filter, Network } from "lucide-react"
import { Button } from "@/components/ui/button"

// Dynamically import ForceGraph2D to avoid SSR issues
import dynamic from 'next/dynamic'
const ForceGraph2D = dynamic(() => import('react-force-graph-2d'), { ssr: false })

// Mock data as fallback
const mockGraphData = {
  nodes: [
    { id: "paper1", name: "Upload Papers to Generate Graph", group: 1, val: 20 }
  ],
  links: []
}

export default function GraphPage() {
  const [graphData, setGraphData] = useState({ nodes: [], links: [] })
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 })
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fetchGraphData = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/graph`)
        const data = await response.json()
        if (data.nodes && data.nodes.length > 0) {
           setGraphData(data)
        } else {
           setGraphData(mockGraphData as any)
        }
      } catch (error) {
        console.error("Error fetching graph data:", error)
        setGraphData(mockGraphData as any)
      }
    }
    
    fetchGraphData()

    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight
        })
      }
    }
    
    updateDimensions()
    window.addEventListener('resize', updateDimensions)
    return () => window.removeEventListener('resize', updateDimensions)
  }, [])

  const getNodeColor = (group: number) => {
    switch(group) {
      case 1: return '#10b981' // emerald (Papers)
      case 2: return '#3b82f6' // blue (Authors)
      case 3: return '#8b5cf6' // purple (Concepts)
      default: return '#94a3b8'
    }
  }

  return (
    <div className="h-[calc(100vh-10rem)] flex flex-col space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Knowledge Graph</h1>
          <p className="text-zinc-500">Visualize connections between papers, authors, and concepts.</p>
        </div>
        <div className="flex items-center gap-4">
           <div className="flex items-center gap-4 px-4 py-2 bg-zinc-900/50 rounded-xl border border-white/5 mr-4">
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-emerald-500"></span><span className="text-xs text-zinc-400">Papers</span></div>
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-500"></span><span className="text-xs text-zinc-400">Authors</span></div>
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-purple-500"></span><span className="text-xs text-zinc-400">Concepts</span></div>
           </div>
           <Button variant="outline" className="border-white/10 text-zinc-400 gap-2">
              <Filter size={16} /> Filter
           </Button>
           <Button className="bg-emerald-600 hover:bg-emerald-500 text-white gap-2">
              <Network size={16} /> Re-Layout
           </Button>
        </div>
      </div>

      <div 
        ref={containerRef} 
        className="flex-1 bg-zinc-950/50 border border-white/5 rounded-[2rem] overflow-hidden relative shadow-2xl"
      >
         <div className="absolute top-4 right-4 z-10 flex gap-2">
            <Button variant="ghost" size="icon" className="bg-zinc-900/80 backdrop-blur text-zinc-400 hover:text-white rounded-xl">
               <Maximize size={18} />
            </Button>
            <Button variant="ghost" size="icon" className="bg-zinc-900/80 backdrop-blur text-zinc-400 hover:text-white rounded-xl">
               <Share2 size={18} />
            </Button>
         </div>

         {typeof window !== 'undefined' && graphData.nodes.length > 0 && (
           <ForceGraph2D
             width={dimensions.width}
             height={dimensions.height}
             graphData={graphData}
             nodeLabel="name"
             nodeColor={(node: any) => getNodeColor(node.group)}
             nodeRelSize={6}
             linkColor={() => 'rgba(255,255,255,0.1)'}
             linkWidth={1.5}
             linkDirectionalParticles={2}
             linkDirectionalParticleSpeed={0.005}
             backgroundColor="#00000000"
             enableNodeDrag={true}
             enableZoomInteraction={true}
             cooldownTicks={100}
           />
         )}
      </div>
    </div>
  )
}
