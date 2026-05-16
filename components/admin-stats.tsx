"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, BookOpen, FileText, TrendingUp } from "lucide-react"

export function AdminStats() {
  const stats = [
    {
      title: "Total Students",
      value: "5",
      description: "Active students in the system",
      icon: Users,
      color: "blue",
    },
    {
      title: "Total Faculty",
      value: "3",
      description: "Faculty members teaching",
      icon: FileText,
      color: "green",
    },
    {
      title: "Total Courses",
      value: "2",
      description: "MCA courses available",
      icon: BookOpen,
      color: "purple",
    },
    {
      title: "Study Materials",
      value: "6",
      description: "Learning resources uploaded",
      icon: TrendingUp,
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
