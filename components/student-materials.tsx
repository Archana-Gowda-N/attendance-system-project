"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, FileText, Video, LinkIcon, CheckCircle } from "lucide-react"
import { useState } from "react"

const mockMaterials = [
  {
    id: 1,
    title: "Data Structures Introduction",
    subject: "DS101",
    type: "pdf",
    uploadedBy: "Dr. Rajesh Sharma",
    size: "2.4 MB",
    downloadUrl: "data-structures-intro.pdf",
  },
  {
    id: 2,
    title: "Sorting Algorithms",
    subject: "DS101",
    type: "document",
    uploadedBy: "Dr. Rajesh Sharma",
    size: "1.8 MB",
    downloadUrl: "sorting-algorithms.docx",
  },
  {
    id: 3,
    title: "HTML & CSS Basics",
    subject: "WEB101",
    type: "video",
    uploadedBy: "Prof. Priya Gupta",
    size: "45.2 MB",
    downloadUrl: "html-css-basics.mp4",
  },
  {
    id: 4,
    title: "JavaScript Advanced Concepts",
    subject: "WEB101",
    type: "pdf",
    uploadedBy: "Prof. Priya Gupta",
    size: "3.1 MB",
    downloadUrl: "js-advanced.pdf",
  },
]

export function StudentMaterials() {
  const [downloading, setDownloading] = useState<number | null>(null)
  const [downloaded, setDownloaded] = useState<Set<number>>(new Set())

  const getIcon = (type: string) => {
    switch (type) {
      case "pdf":
      case "document":
        return <FileText className="w-5 h-5" />
      case "video":
        return <Video className="w-5 h-5" />
      case "link":
        return <LinkIcon className="w-5 h-5" />
      default:
        return <FileText className="w-5 h-5" />
    }
  }

  const handleDownload = async (material: (typeof mockMaterials)[0]) => {
    setDownloading(material.id)

    try {
      // In production, fetch from actual API/storage
      const blob = new Blob([`Sample content for ${material.title}`], { type: "application/octet-stream" })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = material.downloadUrl
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)

      // Mark as downloaded
      setTimeout(() => {
        setDownloaded((prev) => new Set([...prev, material.id]))
        setDownloading(null)
      }, 800)
    } catch (error) {
      console.error("Download failed:", error)
      setDownloading(null)
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-lg bg-gradient-dark hover:shadow-xl transition-shadow duration-300">
        <CardHeader className="pb-4">
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
            📚 Study Materials
          </CardTitle>
          <CardDescription className="text-gray-400">Download resources from your courses</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockMaterials.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>No materials available yet</p>
              </div>
            ) : (
              mockMaterials.map((material, index) => (
                <div
                  key={material.id}
                  className="animate-fade-in-up flex items-center justify-between p-4 border border-pink-500/20 rounded-lg hover:bg-pink-500/5 hover:border-pink-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/10"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="p-3 rounded-lg bg-gradient-to-br from-pink-500/20 to-orange-500/20 text-orange-400">
                      {getIcon(material.type)}
                    </div>
                    <div>
                      <p className="font-semibold text-white">{material.title}</p>
                      <p className="text-xs text-gray-400">
                        {material.subject} • {material.size} • by {material.uploadedBy}
                      </p>
                    </div>
                  </div>
                  <Button
                    onClick={() => handleDownload(material)}
                    disabled={downloading === material.id}
                    className={`gap-2 transition-all duration-300 ${
                      downloaded.has(material.id)
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-gradient-to-r from-pink-600 to-orange-600 hover:from-pink-700 hover:to-orange-700"
                    }`}
                    size="sm"
                  >
                    {downloading === material.id ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Downloading...
                      </>
                    ) : downloaded.has(material.id) ? (
                      <>
                        <CheckCircle className="w-4 h-4" />
                        Downloaded
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        Download
                      </>
                    )}
                  </Button>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-lg bg-gradient-dark">
        <CardHeader>
          <CardTitle className="text-lg">Download Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-pink-500/10 border border-pink-500/20">
              <p className="text-2xl font-bold text-pink-500">{mockMaterials.length}</p>
              <p className="text-xs text-gray-400">Total Materials</p>
            </div>
            <div className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/20">
              <p className="text-2xl font-bold text-orange-500">{downloaded.size}</p>
              <p className="text-xs text-gray-400">Downloaded</p>
            </div>
            <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
              <p className="text-2xl font-bold text-purple-500">{mockMaterials.length - downloaded.size}</p>
              <p className="text-xs text-gray-400">Pending</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
