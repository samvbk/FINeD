"use client"
import * as React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Plus, Target } from "lucide-react"

export default function GoalsPage() {
  const goals = [
    { name: "Emergency Fund", current: 45000, target: 100000, deadline: "Dec 2026" },
    { name: "New Car Downpayment", current: 120000, target: 500000, deadline: "Jun 2027" },
    { name: "Vacation to Bali", current: 30000, target: 80000, deadline: "Oct 2026" },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA]">
      <Navbar />
      <main className="mx-auto w-full max-w-[1280px] p-6">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-display text-[32px] font-bold tracking-tight">Savings Goals</h1>
            <p className="text-[15px] text-[#6B6B6B]">Track and manage your financial milestones.</p>
          </div>
          <Button size="md" className="gap-2">
            <Plus size={16} />
            New Goal
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {goals.map((goal, i) => {
            const percentage = Math.round((goal.current / goal.target) * 100)
            
            return (
              <Card key={i} className="relative overflow-hidden group">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#FAFAFA] text-[#6366F1] group-hover:bg-[#6366F1] group-hover:text-white transition-colors">
                      <Target size={24} />
                    </div>
                    <span className="text-[12px] font-medium text-[#6B6B6B] bg-[#FAFAFA] px-2 py-1 rounded-md">
                      Target: {goal.deadline}
                    </span>
                  </div>
                  
                  <h3 className="font-semibold text-lg text-[#0A0A0A] mb-1">{goal.name}</h3>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-2xl font-bold text-[#6366F1]">₹{goal.current.toLocaleString()}</span>
                    <span className="text-[13px] text-[#9C9C9C]">/ ₹{goal.target.toLocaleString()}</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-[13px] font-medium">
                      <span className="text-[#6B6B6B]">Progress</span>
                      <span className="text-[#0A0A0A]">{percentage}%</span>
                    </div>
                    <div className="h-2 w-full bg-[#FAFAFA] rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#6366F1] rounded-full transition-all duration-1000 ease-out" 
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </main>
    </div>
  )
}
