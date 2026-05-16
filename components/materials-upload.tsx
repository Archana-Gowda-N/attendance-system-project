"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Upload, FileText, Trash2, CheckCircle2 } from "lucide-react"
import { useState } from "react"

const mockMaterials = [
  { id: 1, title: "Data Structures Introduction", type: "pdf", subject: "DS101" },
  { id: 2, title: "Sorting Algorithms", type: "document", subject: "DS101" },
  { id: 3, title: "HTML & CSS Basics", type: "video", subject: "WEB101" },
  { id: 4, title: "JavaScript Advanced Concepts", type: "pdf", subject: "WEB101" },
]

export function MaterialsUpload() {
  const [materials, setMaterials] = useState(mockMaterials)
  const [uploading, setUploading] = useState(false)
  const [uploaded, setUploaded] = useState(false)

  const handleUpload = () => {
    setUploading(true)
    setTimeout(() => {
      setUploading(false)
      setUploaded(true)
      setTimeout(() => setUploaded(false), 2000)
    }, 1500)
  }

  const handleDelete = (id: number) => {
    setMaterials(materials.filter((m) => m.id !== id))
  }

  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-lg bg-gradient-dark hover:shadow-xl transition-shadow duration-300">
        <CardHeader className="pb-4">
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
            📤 Upload Study Materials
          </CardTitle>
          <CardDescription className="text-gray-400">Share learning resources with your students</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                <select className="w-full px-4 py-2 border border-orange-500/30 rounded-lg text-sm bg-background text-white focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all duration-300 hover:border-orange-500/50">
                  <option className="bg-background">DS101 - Data Structures</option>
                  <option className="bg-background">WEB101 - Web Technologies</option>
                  <option className="bg-background">DB101 - Database Management</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Material Type</label>
                <select className="w-full px-4 py-2 border border-orange-500/30 rounded-lg text-sm bg-background text-white focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all duration-300 hover:border-orange-500/50">
                  <option value="pdf" className="bg-background">
                    PDF
                  </option>
                  <option value="video" className="bg-background">
                    Video
                  </option>
                  <option value="document" className="bg-background">
                    Document
                  </option>
                  <option value="link" className="bg-background">
                    Link
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
              <Input
                placeholder="Enter material title"
                className="bg-input border-orange-500/30 text-white placeholder:text-gray-500 focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">File</label>
              <div className="border-2 border-dashed border-orange-500/30 rounded-lg p-8 text-center hover:bg-orange-500/5 cursor-pointer transition-all duration-300 hover:border-orange-500/60">
                <Upload className="w-8 h-8 mx-auto mb-2 text-orange-400" />
                <p className="text-sm text-gray-400">Drag and drop your file or click to browse</p>
              </div>
            </div>

            <Button
              onClick={handleUpload}
              disabled={uploading}
              className={`w-full transition-all duration-300 ${
                uploaded
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-gradient-to-r from-orange-600 to-pink-600 hover:from-orange-700 hover:to-pink-700"
              }`}
            >
              {uploading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Uploading...
                </>
              ) : uploaded ? (
                <>
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Uploaded Successfully
                </>
              ) : (
                "Upload Material"
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-lg bg-gradient-dark">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl font-bold text-white">Your Materials</CardTitle>
          <CardDescription className="text-gray-400">All uploaded study materials</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {materials.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>No materials uploaded yet</p>
              </div>
            ) : (
              materials.map((material, index) => (
                <div
                  key={material.id}
                  className="animate-fade-in-up flex items-center justify-between p-4 border border-orange-500/20 rounded-lg hover:bg-orange-500/5 hover:border-orange-500/40 transition-all duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-orange-500/20 to-pink-500/20">
                      <FileText className="w-5 h-5 text-orange-400" />
                    </div>
                    <div>
                      <p className="font-medium text-white">{material.title}</p>
                      <p className="text-xs text-gray-400">
                        {material.subject} • {material.type}
                      </p>
                    </div>
                  </div>
                  <Button
                    onClick={() => handleDelete(material.id)}
                    variant="outline"
                    size="sm"
                    className="text-red-400 border-red-500/30 hover:bg-red-500/10 hover:border-red-500/60 transition-all duration-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
