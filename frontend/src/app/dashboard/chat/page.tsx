"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Send, 
  Bot, 
  User, 
  Paperclip, 
  Sparkles,
  RefreshCw,
  Copy,
  ThumbsUp,
  Share2
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  citations?: string[]
}

export default function ChatPage() {
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm your AI Research Assistant. I've analyzed your uploaded papers. How can I help you today?",
      timestamp: new Date()
    }
  ])
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMsg])
    setInput("")
    setIsTyping(true)

    // Prepare assistant message
    const assistantMsgId = (Date.now() + 1).toString()
    setMessages(prev => [
      ...prev,
      {
        id: assistantMsgId,
        role: "assistant",
        content: "",
        timestamp: new Date()
      }
    ])

    try {
      // Prepare history
      const history = messages.map(m => ({
        role: m.role,
        content: m.content
      }))

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          query: input,
          history: history
        })
      })

      if (!response.body) throw new Error("No response body")

      const reader = response.body.getReader()
      const decoder = new TextDecoder("utf-8")
      let done = false

      setIsTyping(false) // Stop the typing indicator since we are receiving data

      while (!done) {
        const { value, done: readerDone } = await reader.read()
        done = readerDone
        if (value) {
          const chunk = decoder.decode(value, { stream: true })
          const lines = chunk.split('\n').filter(line => line.trim() !== '')
          
          for (const line of lines) {
            try {
              const data = JSON.parse(line)
              if (data.type === 'citations') {
                setMessages(prev => prev.map(msg => 
                  msg.id === assistantMsgId 
                    ? { ...msg, citations: data.data.map((c: any) => `${c.title} (Pg. ${c.page})`) }
                    : msg
                ))
              } else if (data.type === 'text') {
                setMessages(prev => prev.map(msg => 
                  msg.id === assistantMsgId 
                    ? { ...msg, content: msg.content + data.data }
                    : msg
                ))
              }
            } catch (e) {
              console.error("Error parsing chunk", e, line)
            }
          }
        }
      }
    } catch (error) {
      console.error("Chat error:", error)
      setMessages(prev => prev.map(msg => 
        msg.id === assistantMsgId 
          ? { ...msg, content: "Sorry, I encountered an error. Please ensure the backend is running and API keys are set." }
          : msg
      ))
      setIsTyping(false)
    }
  }

  return (
    <div className="h-[calc(100vh-12rem)] flex flex-col max-w-5xl mx-auto bg-zinc-900/20 rounded-[2rem] border border-white/5 overflow-hidden">
      {/* Chat Header */}
      <div className="px-8 py-4 border-b border-white/5 flex items-center justify-between bg-zinc-950/40">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
            <Bot className="text-emerald-400" size={24} />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white">AI Research Assistant</h2>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] text-emerald-400 uppercase tracking-widest font-bold">Online</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-zinc-500 hover:text-white">
            <RefreshCw size={18} />
          </Button>
          <Button variant="ghost" size="icon" className="text-zinc-500 hover:text-white">
            <Share2 size={18} />
          </Button>
        </div>
      </div>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar"
      >
        {messages.map((msg, i) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div className={`flex gap-4 max-w-[80%] ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
              <div className={`
                w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0
                ${msg.role === "user" ? "bg-zinc-800" : "bg-emerald-500/20"}
              `}>
                {msg.role === "user" ? <User size={16} className="text-zinc-400" /> : <Bot size={16} className="text-emerald-400" />}
              </div>
              
              <div className="space-y-2">
                <div className={`
                  p-4 rounded-2xl text-sm leading-relaxed
                  ${msg.role === "user" 
                    ? "bg-emerald-600 text-white rounded-tr-none shadow-lg shadow-emerald-900/10" 
                    : "bg-zinc-800/50 text-zinc-200 border border-white/5 rounded-tl-none"}
                `}>
                  {msg.content}
                </div>
                
                {msg.citations && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {msg.citations.map((cite, ci) => (
                      <span key={ci} className="text-[10px] bg-zinc-800 text-zinc-500 px-2 py-0.5 rounded border border-white/5">
                        [{ci + 1}] {cite}
                      </span>
                    ))}
                  </div>
                )}

                {msg.role === "assistant" && (
                   <div className="flex items-center gap-4 pt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="text-zinc-600 hover:text-zinc-400 transition-colors"><Copy size={14} /></button>
                      <button className="text-zinc-600 hover:text-zinc-400 transition-colors"><ThumbsUp size={14} /></button>
                   </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}

        {isTyping && (
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <Bot size={16} className="text-emerald-400" />
            </div>
            <div className="bg-zinc-800/50 p-4 rounded-2xl rounded-tl-none border border-white/5">
              <div className="flex gap-1">
                <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-6 bg-zinc-950/60 border-t border-white/5">
        <div className="relative group">
          <div className="absolute inset-0 bg-emerald-500/5 blur-xl group-focus-within:bg-emerald-500/10 transition-all rounded-3xl" />
          <div className="relative flex items-center bg-zinc-900 border border-white/10 rounded-[1.5rem] p-2 pr-4 shadow-2xl focus-within:border-emerald-500/50 transition-all">
            <Button variant="ghost" size="icon" className="text-zinc-500 hover:text-white rounded-xl">
              <Paperclip size={20} />
            </Button>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask anything about your research..." 
              className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-3 px-2 text-zinc-100 placeholder:text-zinc-600"
            />
            <div className="flex items-center gap-2">
               <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-lg bg-zinc-800 border border-white/5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                  <Sparkles size={12} className="text-emerald-400" />
                  AI Mode
               </div>
               <Button 
                onClick={handleSend}
                disabled={!input.trim()}
                className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl w-10 h-10 p-0 shadow-lg shadow-emerald-900/20"
               >
                 <Send size={18} />
               </Button>
            </div>
          </div>
        </div>
        <p className="text-[10px] text-center text-zinc-600 mt-4 uppercase tracking-[0.2em] font-medium">
          ResearchAI can make mistakes. Verify important information.
        </p>
      </div>
    </div>
  )
}
