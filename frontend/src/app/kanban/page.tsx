"use client"
import * as React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd"
import { Card, CardContent } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { Plus, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { AddExpenseModal } from "@/components/expenses/AddExpenseModal"

interface Expense {
  id: string
  name: string
  amount: number
  priority: "LOW" | "MEDIUM" | "HIGH"
  category: string
}

type Column = {
  id: string
  title: string
  expenses: Expense[]
}

const initialData: Record<string, Column> = {
  planned: {
    id: "planned",
    title: "Planned",
    expenses: [
      { id: "e1", name: "New Laptop", amount: 120000, priority: "HIGH", category: "Shop" },
      { id: "e2", name: "Car Service", amount: 5000, priority: "MEDIUM", category: "Travel" },
    ],
  },
  pending: {
    id: "pending",
    title: "Pending",
    expenses: [
      { id: "e3", name: "Internet Bill", amount: 1200, priority: "HIGH", category: "Bills" },
    ],
  },
  paid: {
    id: "paid",
    title: "Paid",
    expenses: [
      { id: "e4", name: "Grocery", amount: 4500, priority: "MEDIUM", category: "Food" },
      { id: "e5", name: "Netflix", amount: 649, priority: "LOW", category: "Entertainment" },
    ],
  },
  savings: {
    id: "savings",
    title: "Savings",
    expenses: [
      { id: "e6", name: "Emergency Fund", amount: 20000, priority: "HIGH", category: "Health" },
    ],
  },
}

export default function KanbanPage() {
  const [columns, setColumns] = React.useState(initialData)
  const [isMounted, setIsMounted] = React.useState(false)
  const [isAddExpenseOpen, setIsAddExpenseOpen] = React.useState(false)
  const [targetColumnForNewExpense, setTargetColumnForNewExpense] = React.useState<string>("planned")
  const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null)

  React.useEffect(() => {
    setIsMounted(true)
    const savedData = localStorage.getItem("kanban-data")
    if (savedData) {
      try {
        setColumns(JSON.parse(savedData))
      } catch (e) {
        console.error("Failed to parse kanban data", e)
      }
    }

    const handleClickOutside = () => setActiveDropdown(null)
    document.addEventListener("click", handleClickOutside)
    return () => document.removeEventListener("click", handleClickOutside)
  }, [])

  React.useEffect(() => {
    if (isMounted) {
      localStorage.setItem("kanban-data", JSON.stringify(columns))
    }
  }, [columns, isMounted])

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return

    const { source, destination } = result
    if (source.droppableId !== destination.droppableId) {
      const sourceColumn = columns[source.droppableId]
      const destColumn = columns[destination.droppableId]
      const sourceExpenses = [...sourceColumn.expenses]
      const destExpenses = [...destColumn.expenses]
      const [removed] = sourceExpenses.splice(source.index, 1)
      destExpenses.splice(destination.index, 0, removed)
      setColumns({
        ...columns,
        [source.droppableId]: { ...sourceColumn, expenses: sourceExpenses },
        [destination.droppableId]: { ...destColumn, expenses: destExpenses },
      })
    } else {
      const column = columns[source.droppableId]
      const copiedExpenses = [...column.expenses]
      const [removed] = copiedExpenses.splice(source.index, 1)
      copiedExpenses.splice(destination.index, 0, removed)
      setColumns({
        ...columns,
        [source.droppableId]: { ...column, expenses: copiedExpenses },
      })
    }
  }

  if (!isMounted) return null

  return (
    <>
      <AddExpenseModal
        isOpen={isAddExpenseOpen}
        onClose={() => setIsAddExpenseOpen(false)}
        onSave={(expense) => {
          const newExpense: Expense = {
            id: `e${Date.now()}`,
            name: expense.name,
            amount: expense.amount,
            priority: expense.priority,
            category: expense.category,
          }
          setColumns(prev => {
            const targetCol = prev[targetColumnForNewExpense]
            if (!targetCol) return prev
            return {
              ...prev,
              [targetColumnForNewExpense]: {
                ...targetCol,
                expenses: [newExpense, ...targetCol.expenses]
              }
            }
          })

          // Sync with Recent Transactions
          const savedTx = localStorage.getItem("recent-transactions")
          try {
            const txData = savedTx ? JSON.parse(savedTx) : [
              { title: "Grocery Shopping", amount: -4500, date: "Today", category: "Food" },
              { title: "Internet Bill", amount: -1200, date: "Yesterday", category: "Bills" },
              { title: "Salary Sync", amount: 85000, date: "Oct 1", category: "Income", isIncome: true },
              { title: "Netflix Subscription", amount: -649, date: "Oct 1", category: "Entertainment" },
              { title: "Gym Membership", amount: -1500, date: "Oct 1", category: "Health" },
            ]
            const newTx = {
              title: expense.name,
              amount: -Math.abs(expense.amount),
              date: new Date(expense.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
              category: expense.category,
            }
            localStorage.setItem("recent-transactions", JSON.stringify([newTx, ...txData]))
          } catch (e) {}
        }}
      />
      <div className="flex min-h-screen flex-col bg-[#FAFAFA]" onClick={() => setActiveDropdown(null)}>
        <Navbar />
        <main className="flex-1 overflow-x-auto p-6">
          <div className="mb-6 flex items-center justify-between min-w-[1000px]">
            <div>
              <h1 className="font-display text-[32px] font-bold tracking-tight">Expense Board</h1>
              <p className="text-[15px] text-[#6B6B6B]">Drag and drop expenses across stages.</p>
            </div>
            <Button size="md" className="gap-2" onClick={(e) => {
              e.stopPropagation()
              setTargetColumnForNewExpense("planned")
              setIsAddExpenseOpen(true)
            }}>
              <Plus size={16} />
              New Card
            </Button>
          </div>

        <DragDropContext onDragEnd={onDragEnd}>
          <div className="flex gap-6 min-w-[1000px] h-[calc(100vh-180px)]">
            {Object.entries(columns).map(([columnId, column]) => {
              const totalAmount = column.expenses.reduce((acc, curr) => acc + curr.amount, 0)
              
              return (
                <div key={columnId} className="flex w-[320px] shrink-0 flex-col rounded-xl bg-gray-100 p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-[#0A0A0A]">{column.title}</h3>
                      <span className="flex h-5 items-center justify-center rounded-full bg-gray-200 px-2 text-[12px] font-medium text-gray-600">
                        {column.expenses.length}
                      </span>
                    </div>
                    <div className="relative">
                      <button 
                        className="text-gray-400 hover:text-gray-700 transition-colors p-1 rounded hover:bg-gray-200"
                        onClick={(e) => {
                          e.stopPropagation()
                          setActiveDropdown(activeDropdown === `col-${columnId}` ? null : `col-${columnId}`)
                        }}
                      >
                        <MoreHorizontal size={16} />
                      </button>
                      {activeDropdown === `col-${columnId}` && (
                        <div className="absolute right-0 top-full mt-1 w-36 rounded-md bg-white shadow-lg border border-gray-200 z-50 overflow-hidden">
                          <button 
                            className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 text-gray-700"
                            onClick={(e) => {
                              e.stopPropagation()
                              setTargetColumnForNewExpense(columnId)
                              setIsAddExpenseOpen(true)
                              setActiveDropdown(null)
                            }}
                          >
                            Add Card
                          </button>
                          <button 
                            className="w-full text-left px-4 py-2 text-sm hover:bg-red-50 text-red-600 border-t border-gray-100"
                            onClick={(e) => {
                              e.stopPropagation()
                              setColumns(prev => ({
                                ...prev,
                                [columnId]: { ...prev[columnId], expenses: [] }
                              }))
                              setActiveDropdown(null)
                            }}
                          >
                            Clear Column
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <Droppable droppableId={columnId}>
                    {(provided, snapshot) => (
                      <div
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                        className={`flex-1 overflow-y-auto ${snapshot.isDraggingOver ? "bg-gray-200/50 rounded-lg" : ""}`}
                      >
                        <div className="space-y-3">
                          {column.expenses.map((expense, index) => (
                            <Draggable key={expense.id} draggableId={expense.id} index={index}>
                              {(provided, snapshot) => (
                                <div
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  {...provided.dragHandleProps}
                                  className={snapshot.isDragging ? "z-50" : ""}
                                >
                                  <Card className={`border-0 shadow-sm hover:-translate-y-0 hover:shadow-md cursor-grab active:cursor-grabbing ${snapshot.isDragging ? "rotate-2 scale-105 shadow-xl" : ""}`}>
                                    <CardContent className="p-4">
                                      <div className="flex justify-between items-start mb-2">
                                        <Badge 
                                          variant={expense.priority === "HIGH" ? "error" : expense.priority === "MEDIUM" ? "warning" : "success"}
                                          className="text-[10px] px-2 py-0"
                                        >
                                          {expense.priority}
                                        </Badge>
                                        <div className="relative">
                                          <button 
                                            className="text-gray-400 hover:text-gray-700 p-1 rounded hover:bg-gray-100"
                                            onClick={(e) => {
                                              e.stopPropagation()
                                              setActiveDropdown(activeDropdown === `card-${expense.id}` ? null : `card-${expense.id}`)
                                            }}
                                          >
                                            <MoreHorizontal size={14} />
                                          </button>
                                          {activeDropdown === `card-${expense.id}` && (
                                            <div className="absolute right-0 top-full mt-1 w-28 rounded-md bg-white shadow-lg border border-gray-200 z-[60] overflow-hidden">
                                              <button 
                                                className="w-full text-left px-4 py-2 text-sm hover:bg-red-50 text-red-600"
                                                onClick={(e) => {
                                                  e.stopPropagation()
                                                  setColumns(prev => {
                                                    const col = prev[columnId]
                                                    return {
                                                      ...prev,
                                                      [columnId]: {
                                                        ...col,
                                                        expenses: col.expenses.filter(e => e.id !== expense.id)
                                                      }
                                                    }
                                                  })
                                                  setActiveDropdown(null)
                                                }}
                                              >
                                                Delete
                                              </button>
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                      <h4 className="font-medium text-[14px] text-[#0A0A0A] mb-1">{expense.name}</h4>
                                      <div className="text-[18px] font-bold text-[#6366F1] mb-3">₹{expense.amount.toLocaleString()}</div>
                                      <div className="flex items-center justify-between border-t border-[#E8E8EC] pt-3">
                                        <Badge variant="default" className="text-[10px] px-2 py-0 bg-gray-100">{expense.category}</Badge>
                                      </div>
                                    </CardContent>
                                  </Card>
                                </div>
                              )}
                            </Draggable>
                          ))}
                          {provided.placeholder}
                        </div>
                      </div>
                    )}
                  </Droppable>
                  <div className="mt-4 border-t border-gray-200 pt-3 flex justify-between items-center text-sm">
                    <span className="text-gray-500 font-medium">Total</span>
                    <span className="font-bold text-[#0A0A0A]">₹{totalAmount.toLocaleString()}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </DragDropContext>
      </main>
      </div>
    </>
  )
}
