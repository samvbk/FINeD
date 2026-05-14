"use client"
import * as React from "react"
import Link from "next/link"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { Plus, TrendingUp, DollarSign } from "lucide-react"
import { AddExpenseModal } from "@/components/expenses/AddExpenseModal"
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend
} from "recharts"

const spendingData = [
  { month: "Jun", income: 85000, expenses: 28000 },
  { month: "Jul", income: 85000, expenses: 34500 },
  { month: "Aug", income: 90000, expenses: 31200 },
  { month: "Sep", income: 85000, expenses: 40000 },
  { month: "Oct", income: 95000, expenses: 34200 },
  { month: "Nov", income: 85000, expenses: 27000 },
  { month: "Dec", income: 85000, expenses: 22000 },
]

export default function Dashboard() {
  const [isAddExpenseOpen, setIsAddExpenseOpen] = React.useState(false)
  const [recentTransactions, setRecentTransactions] = React.useState([
    { title: "Grocery Shopping", amount: -4500, date: "Today", category: "Food" },
    { title: "Internet Bill", amount: -1200, date: "Yesterday", category: "Bills" },
    { title: "Salary Sync", amount: 85000, date: "Oct 1", category: "Income", isIncome: true },
    { title: "Netflix Subscription", amount: -649, date: "Oct 1", category: "Entertainment" },
    { title: "Gym Membership", amount: -1500, date: "Oct 1", category: "Health" },
  ])
  const [isMounted, setIsMounted] = React.useState(false)

  React.useEffect(() => {
    setIsMounted(true)
    const savedData = localStorage.getItem("recent-transactions")
    if (savedData) {
      try {
        setRecentTransactions(JSON.parse(savedData))
      } catch (e) {
        console.error("Failed to parse recent transactions data", e)
      }
    }
  }, [])

  React.useEffect(() => {
    if (isMounted) {
      localStorage.setItem("recent-transactions", JSON.stringify(recentTransactions))
    }
  }, [recentTransactions, isMounted])

  return (
    <>
      <Navbar />
      <AddExpenseModal 
        isOpen={isAddExpenseOpen} 
        onClose={() => setIsAddExpenseOpen(false)} 
        onSave={(expense) => {
          setRecentTransactions(prev => [
            {
              title: expense.name,
              amount: -Math.abs(expense.amount),
              date: new Date(expense.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
              category: expense.category,
            },
            ...prev
          ])

          // Sync with Kanban board
          const savedKanban = localStorage.getItem("kanban-data")
          if (savedKanban) {
            try {
              const kanbanData = JSON.parse(savedKanban)
              const newExpense = {
                id: `e${Date.now()}`,
                name: expense.name,
                amount: expense.amount,
                priority: expense.priority,
                category: expense.category,
              }
              if (kanbanData.planned) {
                kanbanData.planned.expenses = [newExpense, ...kanbanData.planned.expenses]
                localStorage.setItem("kanban-data", JSON.stringify(kanbanData))
              }
            } catch (e) {}
          }
        }}
      />
      <main className="mx-auto max-w-[1280px] px-6 py-8 bg-[#FAFAFA] min-h-screen">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-display text-[32px] font-bold tracking-tight">Overview</h1>
            <p className="text-[15px] text-[#6B6B6B]">Welcome back, Alex. Here's your financial summary.</p>
          </div>
          <Button size="md" className="gap-2" onClick={() => setIsAddExpenseOpen(true)}>
            <Plus size={16} />
            Add Expense
          </Button>
        </div>

        {/* Stat Cards */}
        <div className="grid gap-6 md:grid-cols-3 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-[13px] font-medium text-[#6B6B6B] uppercase tracking-wide">Total Balance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-[32px] font-bold tracking-tight">₹1,24,500</div>
              <p className="mt-1 flex items-center text-[13px] text-[#10B981]">
                <TrendingUp size={14} className="mr-1" />
                +2.5% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-[13px] font-medium text-[#6B6B6B] uppercase tracking-wide">Monthly Spending</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-[32px] font-bold tracking-tight">₹34,200</div>
              <p className="mt-1 flex items-center text-[13px] text-[#EF4444]">
                <TrendingUp size={14} className="mr-1" />
                +12% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-[13px] font-medium text-[#6B6B6B] uppercase tracking-wide">Savings Goals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-[32px] font-bold tracking-tight">₹45,000</div>
              <div className="mt-3 space-y-1">
                <div className="flex justify-between text-[12px] text-[#9C9C9C]">
                  <span>Progress</span><span>65%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#F0F0F5]">
                  <div className="h-full bg-[#6366F1] w-[65%] rounded-full" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chart + Transactions */}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2">
            <Card className="h-full">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Spending Overview</CardTitle>
                <div className="flex items-center gap-4 text-[12px] text-[#6B6B6B] outline-none">
                  <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#6366F1]"></span>Income</span>
                  <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]"></span>Expenses</span>
                </div>
              </CardHeader>
              <CardContent className="pt-2 pb-6">
                <div
                  style={{
                    width: "100%",
                    height: 300,
                    border: "none",
                    outline: "none",
                    boxShadow: "none",
                  }}
                  className="border-none outline-none focus:outline-none"
                >
                  <ResponsiveContainer width="100%" height="100%" className="outline-none" style={{ outline: "none" }}>
                    <BarChart data={spendingData} barGap={4} barCategoryGap="30%" tabIndex={-1} style={{ outline: "none" }} accessibilityLayer={false}>
                      <defs>
                        <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#6366F1" stopOpacity={1} />
                          <stop offset="100%" stopColor="#818CF8" stopOpacity={0.8} />
                        </linearGradient>
                        <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#F59E0B" stopOpacity={1} />
                          <stop offset="100%" stopColor="#FCD34D" stopOpacity={0.8} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F5" vertical={false} />
                      <XAxis
                        dataKey="month"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: "#9C9C9C" }}
                        dy={8}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: "#9C9C9C" }}
                        tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                        width={48}
                      />
                      <Tooltip
                        contentStyle={{
                          borderRadius: "10px",
                          // border: "1px solid #E8E8EC",
                          // boShadow: "0 8px 30px xrgba(0,0,0,0.08)",
                          border: 'none',
                          outline: "none",
                          boxShadow: "none",
                          fontSize: "13px",
                        }}
                        formatter={(value: number, name: string) => [
                          `₹${value.toLocaleString()}`,
                          name.charAt(0).toUpperCase() + name.slice(1),
                        ]}
                        cursor={{ fill: "#F5F5F9" }}
                      />
                      <Bar dataKey="income" fill="url(#incomeGrad)" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="expenses" fill="url(#expenseGrad)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Transactions */}
          <div>
            <Card className="h-full">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle>Recent Transactions</CardTitle>
                <Link href="/kanban">
                  <Button variant="ghost" size="sm">View All</Button>
                </Link>
              </CardHeader>
              <CardContent>
                <div className="space-y-1 mt-2">
                  {recentTransactions.map((tx, i) => (
                    <div key={i} className="flex items-center justify-between py-3 border-b border-[#F0F0F5] last:border-0 hover:bg-[#FAFAFA] -mx-2 px-2 rounded-lg transition-colors cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className={`flex h-9 w-9 items-center justify-center rounded-full shrink-0 ${tx.isIncome ? "bg-[#10B981]/10 text-[#10B981]" : "bg-[#F5F5F9] text-[#6B6B6B]"}`}>
                          {tx.isIncome ? <TrendingUp size={16} /> : <DollarSign size={16} />}
                        </div>
                        <div>
                          <p className="text-[13px] font-medium text-[#0A0A0A]">{tx.title}</p>
                          <p className="text-[11px] text-[#9C9C9C]">{tx.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-[13px] font-semibold ${tx.isIncome ? "text-[#10B981]" : "text-[#0A0A0A]"}`}>
                          {tx.isIncome ? "+" : "-"}₹{Math.abs(tx.amount).toLocaleString()}
                        </p>
                        <Badge variant="default" className="mt-1 px-2 py-0 text-[10px]">{tx.category}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </>
  )
}
