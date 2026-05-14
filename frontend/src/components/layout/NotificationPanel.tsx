"use client"
import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Bell, AlertTriangle, TrendingUp, Target, X } from "lucide-react"

interface NotificationPanelProps {
  isOpen: boolean
  onClose: () => void
  anchorRef: React.RefObject<HTMLButtonElement | null>
}

const notifications = [
  {
    id: 1,
    icon: AlertTriangle,
    color: "text-[#F59E0B]",
    bg: "bg-[#F59E0B]/10",
    title: "Budget Alert",
    body: "Food spending is 34% of monthly budget — above the 30% threshold.",
    time: "2 hrs ago",
    unread: true,
  },
  {
    id: 2,
    icon: TrendingUp,
    color: "text-[#10B981]",
    bg: "bg-[#10B981]/10",
    title: "Savings Milestone",
    body: "You're saving 24.7% this month — great progress! Target is 30%.",
    time: "5 hrs ago",
    unread: true,
  },
  {
    id: 3,
    icon: Target,
    color: "text-[#6366F1]",
    bg: "bg-[#6366F1]/10",
    title: "Goal Update",
    body: "Emergency Fund is now at 45%. ₹55,000 to go!",
    time: "Yesterday",
    unread: false,
  },
]

export function NotificationPanel({ isOpen, onClose, anchorRef }: NotificationPanelProps) {
  const [items, setItems] = React.useState(notifications)
  const unreadCount = items.filter(n => n.unread).length

  const markAllRead = () => setItems(prev => prev.map(n => ({ ...n, unread: false })))

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute right-0 top-full mt-2 z-50 w-[380px] rounded-2xl border border-[#E8E8EC] bg-white shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#F0F0F5]">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-[#0A0A0A]">Notifications</h3>
                {unreadCount > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#6366F1] text-[11px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </div>
              <button onClick={markAllRead} className="text-[12px] font-medium text-[#6366F1] hover:text-[#4F46E5] transition-colors">
                Mark all read
              </button>
            </div>

            <div className="max-h-[400px] overflow-y-auto divide-y divide-[#F0F0F5]">
              {items.map(n => (
                <div
                  key={n.id}
                  className={`flex gap-3 px-5 py-4 hover:bg-[#FAFAFA] transition-colors cursor-pointer ${n.unread ? "bg-[#6366F1]/[0.02]" : ""}`}
                >
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${n.bg} ${n.color}`}>
                    <n.icon size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className={`text-[13px] font-semibold ${n.unread ? "text-[#0A0A0A]" : "text-[#6B6B6B]"}`}>{n.title}</p>
                      {n.unread && <span className="h-2 w-2 rounded-full bg-[#6366F1] shrink-0 mt-1" />}
                    </div>
                    <p className="text-[12px] text-[#6B6B6B] mt-0.5 leading-relaxed">{n.body}</p>
                    <p className="text-[11px] text-[#9C9C9C] mt-1.5">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-[#F0F0F5] px-5 py-3 text-center">
              <button className="text-[13px] font-medium text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors">
                View all notifications
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
