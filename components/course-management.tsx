"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const mockCourses = [
  {
    id: 1,
    code: "MCA",
    name: "Master of Computer Applications",
    semester: 1,
    subjects: 3,
    students: 3,
  },
  {
    id: 2,
    code: "MCA",
    name: "Master of Computer Applications",
    semester: 2,
    subjects: 3,
    students: 2,
  },
]

const mockSubjects = [
  { id: 1, code: "DS101", name: "Data Structures & Algorithms", credits: 4, students: 3 },
  { id: 2, code: "WEB101", name: "Web Technologies", credits: 3, students: 3 },
  { id: 3, code: "DB101", name: "Database Management Systems", credits: 4, students: 3 },
  { id: 4, code: "AI201", name: "Artificial Intelligence", credits: 4, students: 2 },
  { id: 5, code: "CC201", name: "Cloud Computing", credits: 3, students: 2 },
  { id: 6, code: "SEC201", name: "Cybersecurity", credits: 4, students: 2 },
]

export function CourseManagement() {
  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle>Courses</CardTitle>
          <CardDescription>Manage all courses offered in the program</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b bg-slate-50">
                <tr>
                  <th className="text-left p-3 font-semibold">Code</th>
                  <th className="text-left p-3 font-semibold">Name</th>
                  <th className="text-left p-3 font-semibold">Semester</th>
                  <th className="text-left p-3 font-semibold">Subjects</th>
                  <th className="text-left p-3 font-semibold">Students</th>
                  <th className="text-left p-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockCourses.map((course) => (
                  <tr key={course.id} className="border-b hover:bg-slate-50">
                    <td className="p-3 font-semibold">{course.code}</td>
                    <td className="p-3">{course.name}</td>
                    <td className="p-3">{course.semester}</td>
                    <td className="p-3">{course.subjects}</td>
                    <td className="p-3">{course.students}</td>
                    <td className="p-3 space-x-2">
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600 bg-transparent">
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle>Subjects</CardTitle>
          <CardDescription>All subjects across all courses and semesters</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b bg-slate-50">
                <tr>
                  <th className="text-left p-3 font-semibold">Code</th>
                  <th className="text-left p-3 font-semibold">Subject Name</th>
                  <th className="text-left p-3 font-semibold">Credits</th>
                  <th className="text-left p-3 font-semibold">Enrolled</th>
                  <th className="text-left p-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockSubjects.map((subject) => (
                  <tr key={subject.id} className="border-b hover:bg-slate-50">
                    <td className="p-3 font-mono text-xs bg-slate-50 rounded px-2 py-1 inline-block">{subject.code}</td>
                    <td className="p-3">{subject.name}</td>
                    <td className="p-3">{subject.credits}</td>
                    <td className="p-3">{subject.students}</td>
                    <td className="p-3 space-x-2">
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600 bg-transparent">
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
