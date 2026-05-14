"use client"
import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { User, Settings, Download, Moon, HelpCircle, LogOut, ChevronRight } from "lucide-react"

interface ProfileMenuProps {
  isOpen: boolean
  onClose: () => void
}

const menuItems = [
  { icon: User, label: "Edit Profile", href: "/settings", description: "Manage your account" },
  { icon: Settings, label: "Settings", href: "/settings", description: "Preferences & budgets" },
  { icon: Download, label: "Export Data", href: "#", description: "CSV or PDF report" },
  { icon: Moon, label: "Dark Mode", href: "#", description: "Toggle theme" },
  { icon: HelpCircle, label: "Help & Support", href: "#", description: "Docs & contact" },
]

export function ProfileMenu({ isOpen, onClose }: ProfileMenuProps) {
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
            className="absolute right-0 top-full mt-2 z-50 w-[280px] rounded-2xl border border-[#E8E8EC] bg-white shadow-2xl overflow-hidden"
          >
            {/* User info */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#F0F0F5] bg-[#FAFAFA]">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6366F1] text-white font-semibold text-[16px]">
                A
              </div>
              <div>
                <p className="text-[14px] font-semibold text-[#0A0A0A]">Alex Doe</p>
                <p className="text-[12px] text-[#9C9C9C]">alex@example.com</p>
              </div>
            </div>

            {/* Menu Items */}
            <div className="py-2">
              {menuItems.map((item, i) => (
                <Link
                  key={i}
                  href={item.href}
                  onClick={onClose}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-[#FAFAFA] transition-colors group"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5F5F9] text-[#6B6B6B] group-hover:bg-[#6366F1]/10 group-hover:text-[#6366F1] transition-colors">
                    <item.icon size={15} />
                  </div>
                  <div className="flex-1">
                    <p className="text-[13px] font-medium text-[#0A0A0A]">{item.label}</p>
                    <p className="text-[11px] text-[#9C9C9C]">{item.description}</p>
                  </div>
                  <ChevronRight size={14} className="text-[#E8E8EC] group-hover:text-[#9C9C9C] transition-colors" />
                </Link>
              ))}
            </div>

            {/* Logout */}
            <div className="border-t border-[#F0F0F5] p-2">
              <button
                onClick={onClose}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium text-[#EF4444] hover:bg-[#EF4444]/5 transition-colors"
              >
                <LogOut size={15} />
                Sign Out
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
