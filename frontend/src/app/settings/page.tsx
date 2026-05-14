"use client"
import * as React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Download, Moon, Bell, Bot, IndianRupee, PieChart, Shield } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA]">
      <Navbar />
      <main className="mx-auto w-full max-w-[1280px] p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="font-display text-[32px] font-bold tracking-tight">Settings & Profile</h1>
            <p className="text-[15px] text-[#6B6B6B]">Manage your account settings and preferences.</p>
          </div>
          <Button size="md" variant="secondary" className="gap-2">
            <Download size={16} />
            Export Data (CSV)
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          <div className="md:col-span-1 space-y-2">
            <Card className="border-0 shadow-sm">
              <CardContent className="p-2 space-y-1">
                {[
                  { icon: Shield, label: "Profile", active: true },
                  { icon: Moon, label: "Appearance", active: false },
                  { icon: Bell, label: "Notifications", active: false },
                  { icon: Bot, label: "AI Assistant", active: false },
                  { icon: IndianRupee, label: "Currency", active: false },
                  { icon: PieChart, label: "Budget Limits", active: false },
                ].map((item, i) => (
                  <button 
                    key={i}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-[14px] font-medium transition-colors ${
                      item.active ? "bg-[#FAFAFA] text-[#0A0A0A]" : "text-[#6B6B6B] hover:bg-[#FAFAFA] hover:text-[#0A0A0A]"
                    }`}
                  >
                    <item.icon size={16} />
                    {item.label}
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="md:col-span-3 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Profile Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#6366F1] text-3xl font-bold text-white">
                    A
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Alex Doe</h3>
                    <p className="text-sm text-[#6B6B6B]">alex@example.com</p>
                    <div className="mt-3 flex gap-3">
                      <Button size="sm" variant="secondary">Change Avatar</Button>
                      <Button size="sm" variant="ghost" className="text-[#EF4444]">Remove</Button>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2 pt-4 border-t border-[#E8E8EC]">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-[#6B6B6B]">First Name</label>
                    <Input defaultValue="Alex" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-[#6B6B6B]">Last Name</label>
                    <Input defaultValue="Doe" />
                  </div>
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-[13px] font-medium text-[#6B6B6B]">Email Address</label>
                    <Input defaultValue="alex@example.com" type="email" />
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <Button>Save Changes</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Budget Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { label: "Food & Dining", limit: "15,000" },
                  { label: "Entertainment", limit: "5,000" },
                  { label: "Travel", limit: "8,000" }
                ].map((budget, i) => (
                  <div key={i} className="flex items-center justify-between border-b border-[#E8E8EC] pb-4 last:border-0 last:pb-0">
                    <div>
                      <h4 className="font-medium text-[#0A0A0A]">{budget.label}</h4>
                      <p className="text-[13px] text-[#6B6B6B]">Monthly Limit</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#9C9C9C]">₹</span>
                      <Input className="w-24 text-right" defaultValue={budget.limit} />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
