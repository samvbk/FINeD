"use client"
import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Send, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"

interface FinnAIPanelProps {
  isOpen: boolean
  onClose: () => void
}

export function FinnAIPanel({ isOpen, onClose }: FinnAIPanelProps) {
  const [messages, setMessages] = React.useState([
    { role: "assistant", content: "Hi Alex! I'm FINN, your personal AI financial assistant. I noticed you spent 34% of your monthly budget on Food. Would you like some suggestions to optimize it?" }
  ])
  const [input, setInput] = React.useState("")

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    setMessages(prev => [...prev, { role: "user", content: input }])
    setInput("")
    
    // Simulate AI typing
    setTimeout(() => {
      setMessages(prev => [...prev, { role: "assistant", content: "Based on your spending patterns, I suggest moving ₹3,000 from entertainment to your Emergency Fund to stay on track for your December goal." }])
    }, 1500)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#0A0A0A]/20 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%", opacity: 0.5 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.5 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 z-50 flex h-full w-[400px] flex-col border-l border-[#E8E8EC] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E8E8EC] px-6 py-4 bg-[#FAFAFA]">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#6366F1] to-[#4F46E5] text-white shadow-sm">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h2 className="font-semibold text-[#0A0A0A]">FINN AI</h2>
                  <p className="text-[12px] text-[#10B981] flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]"></span> Online
                  </p>
                </div>
              </div>
              <button onClick={onClose} className="rounded-full p-2 text-[#9C9C9C] hover:bg-[#E8E8EC] hover:text-[#0A0A0A] transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div 
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-[14px] leading-relaxed shadow-sm ${
                      msg.role === "user" 
                        ? "bg-[#6366F1] text-white rounded-tr-sm" 
                        : "bg-[#FAFAFA] border border-[#E8E8EC] text-[#0A0A0A] rounded-tl-sm"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-[#E8E8EC] p-4 bg-[#FAFAFA]">
              <form onSubmit={handleSend} className="relative">
                <Input 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask FINN about your finances..." 
                  className="pr-12 bg-white rounded-full border-[#E8E8EC] focus-visible:ring-[#6366F1]/20 py-3"
                />
                <button 
                  type="submit" 
                  disabled={!input.trim()}
                  className="absolute right-2 top-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#6366F1] text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#4F46E5] transition-colors"
                >
                  <Send size={14} />
                </button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
