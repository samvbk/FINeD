"use client"
import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, X, TrendingUp, DollarSign, Target, Settings, ArrowRight } from "lucide-react"

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

const suggestions = [
  { icon: DollarSign, label: "Grocery Shopping", meta: "Today · ₹4,500", type: "transaction" },
  { icon: DollarSign, label: "Internet Bill", meta: "Yesterday · ₹1,200", type: "transaction" },
  { icon: Target, label: "Emergency Fund", meta: "Savings Goal · 45% done", type: "goal" },
  { icon: TrendingUp, label: "Salary Sync", meta: "Oct 1 · +₹85,000", type: "income" },
  { icon: Settings, label: "Go to Settings", meta: "Page", type: "page" },
]

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = React.useState("")
  const inputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 50)
    else setQuery("")
  }, [isOpen])

  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); isOpen ? onClose() : null }
      if (e.key === "Escape" && isOpen) onClose()
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [isOpen, onClose])

  const filtered = query
    ? suggestions.filter(s => s.label.toLowerCase().includes(query.toLowerCase()))
    : suggestions

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0A0A0A]/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.97 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="fixed left-1/2 top-[15%] z-50 w-full max-w-[560px] -translate-x-1/2 rounded-2xl border border-[#E8E8EC] bg-white shadow-2xl overflow-hidden"
          >
            {/* Input */}
            <div className="flex items-center gap-3 px-4 py-4 border-b border-[#F0F0F5]">
              <Search size={18} className="text-[#9C9C9C] shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search transactions, goals, pages..."
                className="flex-1 bg-transparent text-[15px] text-[#0A0A0A] placeholder:text-[#9C9C9C] outline-none"
              />
              {query && (
                <button onClick={() => setQuery("")} className="text-[#9C9C9C] hover:text-[#0A0A0A] transition-colors">
                  <X size={16} />
                </button>
              )}
              <kbd className="rounded border border-[#E8E8EC] px-1.5 py-0.5 text-[10px] font-medium text-[#9C9C9C]">ESC</kbd>
            </div>

            {/* Results */}
            <div className="max-h-[360px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-10 text-center text-[14px] text-[#9C9C9C]">No results for "{query}"</p>
              ) : (
                <>
                  {!query && <p className="px-3 py-2 text-[11px] font-semibold uppercase tracking-widest text-[#9C9C9C]">Recent</p>}
                  {filtered.map((item, i) => (
                    <button
                      key={i}
                      onClick={onClose}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left hover:bg-[#FAFAFA] transition-colors group"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5F5F9] text-[#6B6B6B] group-hover:bg-[#6366F1]/10 group-hover:text-[#6366F1] transition-colors shrink-0">
                        <item.icon size={16} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[14px] font-medium text-[#0A0A0A] truncate">{item.label}</p>
                        <p className="text-[12px] text-[#9C9C9C]">{item.meta}</p>
                      </div>
                      <ArrowRight size={14} className="text-[#E8E8EC] group-hover:text-[#6366F1] transition-colors shrink-0" />
                    </button>
                  ))}
                </>
              )}
            </div>
            <div className="border-t border-[#F0F0F5] px-4 py-2.5 flex items-center gap-4 text-[11px] text-[#9C9C9C]">
              <span><kbd className="rounded border border-[#E8E8EC] px-1 py-0.5 font-medium">↑↓</kbd> Navigate</span>
              <span><kbd className="rounded border border-[#E8E8EC] px-1 py-0.5 font-medium">↵</kbd> Select</span>
              <span><kbd className="rounded border border-[#E8E8EC] px-1 py-0.5 font-medium">ESC</kbd> Close</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
