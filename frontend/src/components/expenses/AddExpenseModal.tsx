"use client"
import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Calendar, Tag, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Badge } from "@/components/ui/Badge"

export interface ExpenseData {
  id?: string;
  name: string;
  amount: number;
  date: string;
  category: string;
  priority: "LOW" | "MEDIUM" | "HIGH";
  notes: string;
}

interface AddExpenseModalProps {
  isOpen: boolean
  onClose: () => void
  onSave?: (expense: ExpenseData) => void
  initialData?: ExpenseData | null
}

const DEFAULT_DATE = new Date().toISOString().split("T")[0]

export function AddExpenseModal({ isOpen, onClose, onSave, initialData }: AddExpenseModalProps) {
  const [name, setName] = React.useState("")
  const [amount, setAmount] = React.useState("")
  const [date, setDate] = React.useState(DEFAULT_DATE)
  const [priority, setPriority] = React.useState<"LOW" | "MEDIUM" | "HIGH">("MEDIUM")
  const [category, setCategory] = React.useState<string>("Food")
  const [notes, setNotes] = React.useState("")

  React.useEffect(() => {
    if (isOpen && initialData) {
      setName(initialData.name)
      setAmount(initialData.amount.toString())
      setDate(initialData.date || DEFAULT_DATE)
      setPriority(initialData.priority)
      setCategory(initialData.category)
      setNotes(initialData.notes || "")
    } else if (isOpen) {
      resetForm()
    }
  }, [isOpen, initialData])

  const categories = ["Food", "Rent", "Travel", "Shop", "Bills", "Entertainment", "Education", "Health"]

  function resetForm() {
    setName("")
    setAmount("")
    setDate(DEFAULT_DATE)
    setPriority("MEDIUM")
    setCategory("Food")
    setNotes("")
  }

  function handleClose() {
    resetForm()
    onClose()
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const expense: ExpenseData = {
      ...(initialData?.id ? { id: initialData.id } : {}),
      name,
      amount: parseFloat(amount),
      date,
      category,
      priority,
      notes,
    }
    console.log("Saving expense:", expense)
    if (onSave) {
      onSave(expense)
    }
    // TODO: send to backend / add to store
    resetForm()
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0A0A0A]/40 backdrop-blur-sm"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed left-[50%] top-[50%] z-50 w-full max-w-[500px] translate-x-[-50%] translate-y-[-50%] rounded-2xl border border-[#E8E8EC] bg-white p-6 shadow-2xl outline-none"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold font-display tracking-tight text-[#0A0A0A]">
                {initialData ? "Edit Expense" : "Add Expense"}
              </h2>
              <button
                onClick={handleClose}
                className="rounded-full p-2 text-[#9C9C9C] hover:bg-[#FAFAFA] hover:text-[#0A0A0A] transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-[#6B6B6B]">Expense Name</label>
                <Input
                  placeholder="e.g. Grocery Shopping"
                  autoFocus
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium text-[#6B6B6B]">Amount</label>
                  <div className="relative">
                    <span className="absolute left-3 top-[11px] text-[#9C9C9C] font-medium">₹</span>
                    <Input
                      type="number"
                      placeholder="0.00"
                      className="pl-7"
                      required
                      min="0"
                      step="0.01"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium text-[#6B6B6B]">Date</label>
                  <div className="relative">
                    <Input
                      type="date"
                      className="pl-[38px] text-[#6B6B6B]"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                    <Calendar size={16} className="absolute left-3 top-[12px] text-[#9C9C9C]" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[13px] font-medium text-[#6B6B6B]">Category</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCategory(c)}
                      className={`inline-flex items-center rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors ${
                        category === c
                          ? "bg-[#6366F1] text-white"
                          : "bg-[#FAFAFA] text-[#6B6B6B] hover:bg-[#E8E8EC] border border-[#E8E8EC]"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[13px] font-medium text-[#6B6B6B]">Priority</label>
                <div className="flex gap-3">
                  {(["LOW", "MEDIUM", "HIGH"] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPriority(p)}
                      className={`flex-1 rounded-md border py-2 text-[13px] font-medium transition-all ${
                        priority === p
                          ? p === "HIGH"
                            ? "border-[#EF4444] bg-[#EF4444]/10 text-[#EF4444]"
                            : p === "MEDIUM"
                            ? "border-[#F59E0B] bg-[#F59E0B]/10 text-[#F59E0B]"
                            : "border-[#10B981] bg-[#10B981]/10 text-[#10B981]"
                          : "border-[#E8E8EC] bg-transparent text-[#6B6B6B] hover:bg-[#FAFAFA]"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-[#6B6B6B]">Notes (Optional)</label>
                <textarea
                  className="flex w-full rounded-md border border-[#E8E8EC] bg-white px-3 py-2 text-[14px] text-[#0A0A0A] placeholder:text-[#9C9C9C] focus-visible:outline-none focus-visible:border-[#6366F1] focus-visible:ring-[3px] focus-visible:ring-[#6366F1]/12 min-h-[80px] resize-none"
                  placeholder="Add any extra details here..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-[#E8E8EC]">
                <Button type="button" variant="ghost" onClick={handleClose}>Cancel</Button>
                <Button type="submit">{initialData ? "Save Changes" : "Save Expense"}</Button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
