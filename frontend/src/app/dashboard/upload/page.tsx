"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Upload, 
  File, 
  X, 
  CheckCircle2, 
  Loader2, 
  AlertCircle,
  FileText
} from "lucide-react"
import { Button } from "@/components/ui/button"
import axios from "axios"

export default function UploadPage() {
  const [files, setFiles] = useState<File[]>([])
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState<"idle" | "uploading" | "success" | "error">("idle")

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles(prev => [...prev, ...acceptedFiles])
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf']
    }
  })

  const removeFile = (name: string) => {
    setFiles(files.filter(f => f.name !== name))
  }

  const handleUpload = async () => {
    if (files.length === 0) return

    setUploading(true)
    setStatus("uploading")
    setProgress(0)

    const formData = new FormData()
    files.forEach(file => formData.append("files", file))

    try {
      // Simulate progress for UI feel
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 95) {
            clearInterval(interval)
            return 95
          }
          return prev + 5
        })
      }, 500)

      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })

      clearInterval(interval)
      setProgress(100)
      setStatus("success")
      setFiles([])
    } catch (error) {
      console.error("Upload failed:", error)
      setStatus("error")
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Upload Research Papers</h1>
        <p className="text-zinc-500">Drag and drop your PDF files to start the AI analysis.</p>
      </div>

      <div 
        {...getRootProps()} 
        className={`
          border-2 border-dashed rounded-[2rem] p-16 transition-all duration-300 flex flex-col items-center justify-center gap-4 cursor-pointer
          ${isDragActive ? 'border-emerald-500 bg-emerald-500/5' : 'border-white/10 hover:border-white/20 bg-zinc-900/20'}
        `}
      >
        <input {...getInputProps()} />
        <div className="w-16 h-16 rounded-2xl bg-zinc-800 flex items-center justify-center mb-2">
          <Upload size={32} className={isDragActive ? 'text-emerald-400' : 'text-zinc-500'} />
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-zinc-200">
            {isDragActive ? 'Drop the papers here' : 'Drag & drop PDF files'}
          </p>
          <p className="text-sm text-zinc-500 mt-1">Or click to browse from your computer</p>
        </div>
        <div className="flex gap-4 mt-4">
          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 border border-white/5 px-2 py-1 rounded">Max 50MB</span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 border border-white/5 px-2 py-1 rounded">PDF Only</span>
        </div>
      </div>

      <AnimatePresence>
        {files.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="space-y-4"
          >
            <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-500">Selected Files ({files.length})</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {files.map((file, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-zinc-900/40 border border-white/5">
                  <div className="flex items-center gap-3">
                    <FileText size={20} className="text-emerald-400" />
                    <div className="max-w-[200px] truncate">
                      <p className="text-sm font-medium text-zinc-200 truncate">{file.name}</p>
                      <p className="text-[10px] text-zinc-500">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => removeFile(file.name)}
                    className="text-zinc-500 hover:text-red-400 transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-6">
               <Button 
                onClick={handleUpload}
                disabled={uploading}
                className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl px-10 py-6 text-lg"
               >
                 {uploading ? (
                   <>
                     <Loader2 size={20} className="mr-2 animate-spin" />
                     Uploading... {progress}%
                   </>
                 ) : "Upload & Process"}
               </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Status Toasts (Simplified) */}
      <AnimatePresence>
        {status === "success" && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-4"
          >
            <CheckCircle2 size={32} className="text-emerald-400" />
            <div>
              <p className="font-bold text-emerald-400">Upload Successful!</p>
              <p className="text-sm text-emerald-400/80">Your papers are being indexed. This may take a minute.</p>
            </div>
          </motion.div>
        )}
        {status === "error" && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center gap-4"
          >
            <AlertCircle size={32} className="text-red-400" />
            <div>
              <p className="font-bold text-red-400">Upload Failed</p>
              <p className="text-sm text-red-400/80">Please try again or check your connection.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
