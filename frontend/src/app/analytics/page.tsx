"use client"
import * as React from "react"
import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Filter } from "lucide-react"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts'

const spendingData = [
  { name: 'Jan', amount: 4000 },
  { name: 'Feb', amount: 3000 },
  { name: 'Mar', amount: 5000 },
  { name: 'Apr', amount: 4500 },
  { name: 'May', amount: 6000 },
  { name: 'Jun', amount: 5500 },
  { name: 'Jul', amount: 7000 },
]

const categoryData = [
  { name: 'Housing', value: 45 },
  { name: 'Food', value: 25 },
  { name: 'Transport', value: 15 },
  { name: 'Entertainment', value: 10 },
  { name: 'Others', value: 5 },
]

export default function AnalyticsPage() {
  const [timeFilter, setTimeFilter] = React.useState<"Week" | "Month" | "Year">("Month")

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA]">
      <Navbar />
      <main className="mx-auto w-full max-w-[1280px] p-6">
        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-[32px] font-bold tracking-tight">Analytics</h1>
            <p className="text-[15px] text-[#6B6B6B]">Deep dive into your spending patterns.</p>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-white p-1 shadow-sm border border-[#E8E8EC]">
            {(["Week", "Month", "Year"] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setTimeFilter(filter)}
                className={`rounded-md px-4 py-1.5 text-[13px] font-medium transition-colors ${
                  timeFilter === filter 
                    ? "bg-[#6366F1] text-white" 
                    : "text-[#6B6B6B] hover:bg-[#FAFAFA]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3 mb-6">
          <Card className="md:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Spending Trend</CardTitle>
              <Button variant="ghost" size="sm" className="gap-2"><Filter size={14}/> Filter</Button>
            </CardHeader>
            <CardContent className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={spendingData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9C9C9C' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9C9C9C' }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: '1px solid #E8E8EC', boxShadow: '0 8px 30px rgba(0,0,0,0.08)' }}
                    itemStyle={{ color: '#0A0A0A', fontWeight: 600 }}
                  />
                  <Area type="monotone" dataKey="amount" stroke="#6366F1" strokeWidth={3} fillOpacity={1} fill="url(#colorAmount)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Category Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {categoryData.map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[14px] font-medium text-[#0A0A0A]">{item.name}</span>
                    <span className="text-[14px] text-[#6B6B6B]">{item.value}%</span>
                  </div>
                  <div className="h-2 w-full bg-[#FAFAFA] rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${item.value}%` }}
                      transition={{ duration: 1, ease: "easeOut", delay: idx * 0.1 }}
                      className="h-full bg-[#6366F1] rounded-full"
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
        
        {/* FINN AI Insights Teaser on Analytics */}
        <Card className="bg-gradient-to-r from-[#6366F1]/5 to-transparent border-[#6366F1]/20">
          <CardContent className="p-6 flex flex-col md:flex-row items-center gap-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#6366F1] text-white shadow-[0_4px_12px_rgba(99,102,241,0.35)]">
              <span className="font-display font-bold text-xl">F</span>
            </div>
            <div>
              <h3 className="font-semibold text-[#0A0A0A] mb-1">FINN AI Insight</h3>
              <p className="text-[#6B6B6B] text-[14px]">Your spending in <span className="font-medium text-[#0A0A0A]">Food</span> has increased by 15% this month compared to last month. Consider moving ₹2,000 from your Entertainment budget to stay within your limits.</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
