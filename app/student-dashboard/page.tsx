"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { LogOut, BarChart3, BookOpen, Calendar } from "lucide-react"
import { StudentStats } from "@/components/student-stats"
import { StudentAttendance } from "@/components/student-attendance"
import { StudentMaterials } from "@/components/student-materials"

export default function StudentDashboard() {
  const [user, setUser] = useState<any>(null)
  const [activeTab, setActiveTab] = useState("overview")

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData || JSON.parse(userData).role !== "student") {
      window.location.href = "/"
      return
    }
    setUser(JSON.parse(userData))
  }, [])

  const handleLogout = () => {
    localStorage.clear()
    window.location.href = "/"
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-pulse text-gray-400">Loading...</div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-pink-500/20 shadow-lg bg-gradient-to-r from-background via-pink-950/10 to-background">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center animate-slide-down">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
              Student Dashboard
            </h1>
            <p className="text-gray-400 mt-1">
              Welcome back,{" "}
              <span className="text-pink-400 font-semibold">
                {user.first_name} {user.last_name}
              </span>
            </p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            size="sm"
            className="gap-2 bg-red-600/10 border-red-500/30 text-red-400 hover:bg-red-600/20 hover:border-red-500/50 transition-all duration-300"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </header>

      <nav className="border-b border-pink-500/20 sticky top-0 z-10 bg-background/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 flex gap-8">
          {[
            { id: "overview", label: "Overview", icon: BarChart3 },
            { id: "attendance", label: "Attendance", icon: Calendar },
            { id: "materials", label: "Materials", icon: BookOpen },
          ].map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-all duration-300 flex items-center gap-2 ${
                  isActive ? "border-pink-500 text-pink-500" : "border-transparent text-gray-400 hover:text-gray-300"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === "overview" && <StudentStats />}
        {activeTab === "attendance" && <StudentAttendance />}
        {activeTab === "materials" && <StudentMaterials />}
      </div>
    </main>
  )
}
