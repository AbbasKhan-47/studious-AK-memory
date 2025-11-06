"use client"

import { useState, useRef } from 'react'

interface JobStatus {
  job_id: string
  status: string
  progress: number
  message: string
  output_file?: string
  error?: string
}

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [language, setLanguage] = useState<'hindi' | 'urdu'>('hindi')
  const [jobId, setJobId] = useState<string>('')
  const [status, setStatus] = useState<JobStatus | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const statusIntervalRef = useRef<NodeJS.Timeout | null>(null)

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const files = e.dataTransfer.files
    if (files.length > 0) {
      setSelectedFile(files[0])
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      setSelectedFile(files[0])
    }
  }

  const uploadVideo = async () => {
    if (!selectedFile) return

    setIsUploading(true)
    const formData = new FormData()
    formData.append('file', selectedFile)

    try {
      const response = await fetch(`${API_URL}/upload`, {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Upload failed')
      }

      const data = await response.json()
      setJobId(data.job_id)
      
      await processVideo(data.job_id)
    } catch (error) {
      console.error('Upload error:', error)
      alert('Upload failed. Please try again.')
    } finally {
      setIsUploading(false)
    }
  }

  const processVideo = async (id: string) => {
    try {
      const response = await fetch(`${API_URL}/process`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          job_id: id,
          target_language: language,
        }),
      })

      if (!response.ok) {
        throw new Error('Processing failed')
      }

      startStatusPolling(id)
    } catch (error) {
      console.error('Processing error:', error)
      alert('Processing failed. Please try again.')
    }
  }

  const startStatusPolling = (id: string) => {
    if (statusIntervalRef.current) {
      clearInterval(statusIntervalRef.current)
    }

    const checkStatus = async () => {
      try {
        const response = await fetch(`${API_URL}/status/${id}`)
        if (response.ok) {
          const data = await response.json()
          setStatus(data)

          if (data.status === 'completed' || data.status === 'failed') {
            if (statusIntervalRef.current) {
              clearInterval(statusIntervalRef.current)
            }
          }
        }
      } catch (error) {
        console.error('Status check error:', error)
      }
    }

    checkStatus()
    statusIntervalRef.current = setInterval(checkStatus, 2000)
  }

  const downloadVideo = () => {
    if (jobId) {
      window.open(`${API_URL}/download/${jobId}`, '_blank')
    }
  }

  const reset = () => {
    setSelectedFile(null)
    setJobId('')
    setStatus(null)
    if (statusIntervalRef.current) {
      clearInterval(statusIntervalRef.current)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              AI Video Dubbing
            </h1>
            <p className="text-xl text-gray-600">
              Automatically dub your videos into Hindi or Urdu using AI
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            {!jobId ? (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Select Target Language
                  </label>
                  <div className="flex gap-4">
                    <button
                      onClick={() => setLanguage('hindi')}
                      className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all ${
                        language === 'hindi'
                          ? 'bg-purple-600 text-white shadow-lg'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Hindi
                    </button>
                    <button
                      onClick={() => setLanguage('urdu')}
                      className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all ${
                        language === 'urdu'
                          ? 'bg-purple-600 text-white shadow-lg'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Urdu
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Upload Video
                  </label>
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all ${
                      isDragging
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-300 hover:border-purple-400 hover:bg-gray-50'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="video/*"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                    <div className="space-y-3">
                      <div className="text-6xl">🎬</div>
                      {selectedFile ? (
                        <div>
                          <p className="text-lg font-medium text-gray-900">
                            {selectedFile.name}
                          </p>
                          <p className="text-sm text-gray-500">
                            {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      ) : (
                        <div>
                          <p className="text-lg font-medium text-gray-900">
                            Drop your video here or click to browse
                          </p>
                          <p className="text-sm text-gray-500">
                            Supports MP4, AVI, MOV, MKV, WEBM
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  onClick={uploadVideo}
                  disabled={!selectedFile || isUploading}
                  className="w-full py-4 px-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isUploading ? 'Uploading...' : 'Start Dubbing'}
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Processing Your Video
                  </h2>
                  <p className="text-gray-600">Job ID: {jobId}</p>
                </div>

                {status && (
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm font-medium text-gray-700 mb-2">
                        <span>{status.message}</span>
                        <span>{status.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-purple-600 to-blue-600 h-full transition-all duration-500 rounded-full"
                          style={{ width: `${status.progress}%` }}
                        />
                      </div>
                    </div>

                    <div className={`p-4 rounded-lg ${
                      status.status === 'completed'
                        ? 'bg-green-50 border border-green-200'
                        : status.status === 'failed'
                        ? 'bg-red-50 border border-red-200'
                        : 'bg-blue-50 border border-blue-200'
                    }`}>
                      <p className={`font-medium ${
                        status.status === 'completed'
                          ? 'text-green-800'
                          : status.status === 'failed'
                          ? 'text-red-800'
                          : 'text-blue-800'
                      }`}>
                        Status: {status.status.toUpperCase()}
                      </p>
                      {status.error && (
                        <p className="text-red-700 text-sm mt-1">{status.error}</p>
                      )}
                    </div>

                    {status.status === 'completed' && (
                      <div className="flex gap-4">
                        <button
                          onClick={downloadVideo}
                          className="flex-1 py-3 px-6 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                        >
                          Download Dubbed Video
                        </button>
                        <button
                          onClick={reset}
                          className="flex-1 py-3 px-6 bg-gray-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                        >
                          Dub Another Video
                        </button>
                      </div>
                    )}

                    {status.status === 'failed' && (
                      <button
                        onClick={reset}
                        className="w-full py-3 px-6 bg-gray-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                      >
                        Try Again
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">How It Works</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-4xl mb-3">📤</div>
                <h3 className="font-semibold text-gray-900 mb-2">1. Upload</h3>
                <p className="text-sm text-gray-600">Upload your video file</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">🎤</div>
                <h3 className="font-semibold text-gray-900 mb-2">2. Transcribe</h3>
                <p className="text-sm text-gray-600">AI extracts and transcribes audio</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">🌐</div>
                <h3 className="font-semibold text-gray-900 mb-2">3. Translate</h3>
                <p className="text-sm text-gray-600">Text translated to target language</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">🔊</div>
                <h3 className="font-semibold text-gray-900 mb-2">4. Dub</h3>
                <p className="text-sm text-gray-600">AI generates and syncs new audio</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
