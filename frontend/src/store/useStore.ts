import { create } from 'zustand'

interface User {
  id: string
  name: string
  email: string
}

interface AppState {
  user: User | null
  setUser: (user: User | null) => void
  isDarkMode: boolean
  toggleDarkMode: () => void
  isSidebarOpen: boolean
  toggleSidebar: () => void
}

export const useStore = create<AppState>((set) => ({
  user: {
    id: "1",
    name: "Alex",
    email: "alex@example.com"
  },
  setUser: (user) => set({ user }),
  isDarkMode: false,
  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
  isSidebarOpen: false,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
}))
