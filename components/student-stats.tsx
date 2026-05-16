"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Percent, Calendar, AlertCircle } from "lucide-react"

export function StudentStats() {
  const stats = [
    {
      title: "Enrolled Subjects",
      value: "3",
      description: "This semester",
      icon: BookOpen,
      color: "blue",
    },
    {
      title: "Overall Attendance",
      value: "85%",
      description: "Across all subjects",
      icon: Percent,
      color: "green",
    },
    {
      title: "Classes Attended",
      value: "34",
      description: "Out of 40 classes",
      icon: Calendar,
      color: "purple",
    },
    {
      title: "At Risk",
      value: "2",
      description: "Below 75% attendance",
      icon: AlertCircle,
      color: "orange",
    },
  ]

  const colorMap: Record<string, string> = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    purple: "bg-purple-100 text-purple-600",
    orange: "bg-orange-100 text-orange-600",
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.title} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-base">{stat.title}</CardTitle>
                  <CardDescription className="text-xs">{stat.description}</CardDescription>
                </div>
                <div className={`p-2 rounded-lg ${colorMap[stat.color]}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
