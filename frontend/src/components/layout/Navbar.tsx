"use client"
import * as React from "react"
import Link from "next/link"
import { Search, Bell, Settings, User, Sparkles } from "lucide-react"
import { FinnAIPanel } from "@/components/ai/FinnAIPanel"
import { SearchModal } from "@/components/layout/SearchModal"
import { NotificationPanel } from "@/components/layout/NotificationPanel"
import { ProfileMenu } from "@/components/layout/ProfileMenu"

export function Navbar() {
  const [isAIOpen, setIsAIOpen] = React.useState(false)
  const [isSearchOpen, setIsSearchOpen] = React.useState(false)
  const [isNotifOpen, setIsNotifOpen] = React.useState(false)
  const [isProfileOpen, setIsProfileOpen] = React.useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = React.useState(false)

  const notifRef = React.useRef<HTMLButtonElement>(null)
  const profileRef = React.useRef<HTMLButtonElement>(null)

  // Global ⌘K listener
  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        setIsSearchOpen(prev => !prev)
      }
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [])

  return (
    <>
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <FinnAIPanel isOpen={isAIOpen} onClose={() => setIsAIOpen(false)} />

      <nav className="sticky top-0 z-50 flex h-[56px] w-full items-center justify-between border-b border-[#E8E8EC] bg-white/80 px-6 backdrop-blur-md">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-xl font-bold tracking-tight text-[#0A0A0A]" style={{ fontFamily: "'General Sans', sans-serif" }}>
            FINeD<span className="text-[#6366F1]">.</span>
          </Link>
          <div className="hidden md:flex items-center gap-1">
            {[
              { href: "/", label: "Dashboard" },
              { href: "/kanban", label: "Expenses" },
              { href: "/analytics", label: "Analytics" },
              { href: "/goals", label: "Goals" },
            ].map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-1.5 text-[14px] font-medium text-[#6B6B6B] hover:bg-[#F5F5F9] hover:text-[#0A0A0A] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1">
          {/* Search */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="hidden md:flex items-center gap-2 rounded-xl border border-[#E8E8EC] bg-[#FAFAFA] px-3 py-1.5 text-[#9C9C9C] hover:border-[#6366F1]/30 hover:text-[#6B6B6B] transition-colors mr-2"
          >
            <Search size={15} />
            <span className="text-[13px]">Search...</span>
            <kbd className="ml-2 rounded border border-[#E8E8EC] bg-white px-1.5 py-0.5 text-[10px] font-medium text-[#6B6B6B]">⌘K</kbd>
          </button>

          {/* FINN AI */}
          <button
            onClick={() => setIsAIOpen(true)}
            title="Open FINN AI"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#6366F1] to-[#4F46E5] text-white hover:shadow-[0_4px_12px_rgba(99,102,241,0.4)] transition-all hover:-translate-y-[1px]"
          >
            <Sparkles size={15} />
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              ref={notifRef}
              onClick={() => { setIsNotifOpen(p => !p); setIsProfileOpen(false); setIsSettingsOpen(false) }}
              className="relative flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F5F5F9] text-[#6B6B6B] transition-colors ml-1"
              title="Notifications"
            >
              <Bell size={17} />
              {/* Unread badge */}
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-[#EF4444] border border-white" />
            </button>
            <NotificationPanel
              isOpen={isNotifOpen}
              onClose={() => setIsNotifOpen(false)}
              anchorRef={notifRef}
            />
          </div>

          {/* Settings */}
          <div className="relative">
            <Link
              href="/settings"
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F5F5F9] text-[#6B6B6B] transition-colors"
              title="Settings"
            >
              <Settings size={17} />
            </Link>
          </div>

          {/* Profile */}
          <div className="relative ml-1">
            <button
              ref={profileRef}
              onClick={() => { setIsProfileOpen(p => !p); setIsNotifOpen(false) }}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#6366F1] text-white hover:shadow-[0_4px_12px_rgba(99,102,241,0.3)] transition-all hover:-translate-y-[1px] font-semibold text-[14px]"
              title="Profile"
            >
              A
            </button>
            <ProfileMenu isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
          </div>
        </div>
      </nav>
    </>
  )
}
