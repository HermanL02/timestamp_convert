'use client'

import { useState } from 'react'

export default function Home() {
  const [file, setFile] = useState<File | null>(null)
  const [processing, setProcessing] = useState(false)
  const [processedText, setProcessedText] = useState<string>('')
  const [stats, setStats] = useState<{ original: number; processed: number } | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      setProcessedText('')
      setStats(null)
    }
  }

  const processFile = async () => {
    if (!file) return

    setProcessing(true)

    try {
      const text = await file.text()

      // Add newline before every timestamp [HH:MM] or [HH:MM:SS]
      const processed = text.replace(/(\[[0-9]{2}:[0-9]{2}(?::[0-9]{2})?\])/g, '\n$1')

      // Count lines
      const originalLines = text.split('\n').length
      const processedLines = processed.split('\n').length

      setProcessedText(processed)
      setStats({ original: originalLines, processed: processedLines })
    } catch (error) {
      console.error('Error processing file:', error)
      alert('Error processing file. Please try again.')
    } finally {
      setProcessing(false)
    }
  }

  const downloadFile = () => {
    if (!processedText) return

    const blob = new Blob([processedText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = file?.name.replace('.txt', '_formatted.txt') || 'formatted.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const reset = () => {
    setFile(null)
    setProcessedText('')
    setStats(null)
    const input = document.getElementById('file-input') as HTMLInputElement
    if (input) input.value = ''
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Timestamp Formatter
            </h1>
            <p className="text-gray-600">
              Automatically add line breaks before timestamps in your text files
            </p>
          </div>

          <div className="space-y-6">
            {/* File Upload Section */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-indigo-500 transition-colors">
              <input
                id="file-input"
                type="file"
                accept=".txt"
                onChange={handleFileChange}
                className="hidden"
              />
              <label
                htmlFor="file-input"
                className="cursor-pointer flex flex-col items-center"
              >
                <svg
                  className="w-12 h-12 text-gray-400 mb-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
                <span className="text-sm font-medium text-gray-700">
                  {file ? file.name : 'Click to upload a .txt file'}
                </span>
                <span className="text-xs text-gray-500 mt-1">
                  {file ? `${(file.size / 1024).toFixed(2)} KB` : 'or drag and drop'}
                </span>
              </label>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={processFile}
                disabled={!file || processing}
                className="flex-1 bg-indigo-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                {processing ? 'Processing...' : 'Format Timestamps'}
              </button>

              {processedText && (
                <>
                  <button
                    onClick={downloadFile}
                    className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 transition-colors"
                  >
                    Download Formatted File
                  </button>
                  <button
                    onClick={reset}
                    className="bg-gray-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-600 transition-colors"
                  >
                    Reset
                  </button>
                </>
              )}
            </div>

            {/* Stats */}
            {stats && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-medium text-blue-900 mb-2">Processing Results</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-blue-700">Original lines:</span>
                    <span className="font-bold ml-2 text-blue-900">{stats.original}</span>
                  </div>
                  <div>
                    <span className="text-blue-700">Formatted lines:</span>
                    <span className="font-bold ml-2 text-blue-900">{stats.processed}</span>
                  </div>
                </div>
                <p className="text-xs text-blue-600 mt-2">
                  Added {stats.processed - stats.original} line breaks before timestamps
                </p>
              </div>
            )}

            {/* Preview */}
            {processedText && (
              <div className="border border-gray-300 rounded-lg p-4">
                <h3 className="font-medium text-gray-900 mb-2">Preview (first 20 lines)</h3>
                <pre className="text-xs bg-gray-50 p-4 rounded overflow-x-auto max-h-96 overflow-y-auto whitespace-pre-wrap break-words">
                  {processedText.split('\n').slice(0, 20).join('\n')}
                </pre>
              </div>
            )}

            {/* Instructions */}
            <div className="bg-gray-50 rounded-lg p-6 mt-8">
              <h3 className="font-semibold text-gray-900 mb-3">How it works:</h3>
              <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
                <li>Upload your text file containing timestamps (format: [HH:MM] or [HH:MM:SS])</li>
                <li>Click "Format Timestamps" to process the file</li>
                <li>The tool will automatically add line breaks before each timestamp</li>
                <li>Download the formatted file with the "_formatted" suffix</li>
              </ol>
              <p className="text-xs text-gray-500 mt-4">
                Example: [00:00] Speaker 1: Hello → <br/>
                <span className="ml-8">[00:00] Speaker 1: Hello</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
