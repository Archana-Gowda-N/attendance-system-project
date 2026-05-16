"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const mockAttendance = [
  { subject: "DS101 - Data Structures", attended: 12, total: 14, percentage: 86 },
  { subject: "WEB101 - Web Technologies", attended: 11, total: 14, percentage: 79 },
  { subject: "DB101 - Database Management", attended: 11, total: 12, percentage: 92 },
]

export function StudentAttendance() {
  return (
    <div className="space-y-6">
      {mockAttendance.map((item, index) => (
        <Card key={index} className="border-0 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">{item.subject}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">
                  {item.attended} of {item.total} classes attended
                </span>
                <span className={`font-semibold ${item.percentage >= 75 ? "text-green-600" : "text-orange-600"}`}>
                  {item.percentage}%
                </span>
              </div>
              <Progress value={item.percentage} className="h-2" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
