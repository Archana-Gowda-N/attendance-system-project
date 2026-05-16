"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"

const mockStudents = [
  { id: 1, name: "Ankit Singh", rollNo: "MCA001", status: "present" },
  { id: 2, name: "Priya Sharma", rollNo: "MCA002", status: "present" },
  { id: 3, name: "Rohan Kumar", rollNo: "MCA003", status: "absent" },
]

export function AttendanceMarking() {
  const [attendanceData, setAttendanceData] = useState(mockStudents)
  const [selectedSubject, setSelectedSubject] = useState("DS101")
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split("T")[0])

  const handleStatusChange = (id: number, status: string) => {
    setAttendanceData(attendanceData.map((student) => (student.id === id ? { ...student, status } : student)))
  }

  const handleSave = () => {
    console.log("Saving attendance:", { date: attendanceDate, subject: selectedSubject, data: attendanceData })
    alert("Attendance saved successfully!")
  }

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle>Mark Attendance</CardTitle>
        <CardDescription>Record student attendance for your subjects</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">Subject</label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full px-3 py-2 border rounded-md text-sm"
              >
                <option value="DS101">DS101 - Data Structures</option>
                <option value="WEB101">WEB101 - Web Technologies</option>
                <option value="DB101">DB101 - Database Management</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">Date</label>
              <Input type="date" value={attendanceDate} onChange={(e) => setAttendanceDate(e.target.value)} />
            </div>
          </div>

          <div className="border rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead className="border-b bg-slate-50">
                <tr>
                  <th className="text-left p-3 font-semibold">Student Name</th>
                  <th className="text-left p-3 font-semibold">Roll No.</th>
                  <th className="text-left p-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {attendanceData.map((student) => (
                  <tr key={student.id} className="border-b hover:bg-slate-50">
                    <td className="p-3">{student.name}</td>
                    <td className="p-3 font-mono text-xs">{student.rollNo}</td>
                    <td className="p-3">
                      <select
                        value={student.status}
                        onChange={(e) => handleStatusChange(student.id, e.target.value)}
                        className="px-2 py-1 border rounded text-sm"
                      >
                        <option value="present">Present</option>
                        <option value="absent">Absent</option>
                        <option value="late">Late</option>
                        <option value="excused">Excused</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Button onClick={handleSave} className="w-full bg-blue-600 hover:bg-blue-700">
            Save Attendance
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
