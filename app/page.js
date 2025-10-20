'use client'
import { useState } from 'react'

export default function Home() {
  const [text, setText] = useState('')
  const [shareableLink, setShareableLink] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateLink = async () => {
    if (!text.trim()) {
      alert('Please enter some text first!')
      return
    }

    if (text.length > 3000) {
      alert('Text must be 3000 characters or less!')
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/create-text', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      })

      const data = await response.json()
      
      if (response.ok) {
        const link = `${window.location.origin}/${data.id}`
        setShareableLink(link)
      } else {
        alert('Error creating link: ' + data.error)
      }
    } catch (error) {
      alert('Error creating link. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareableLink)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      alert('Failed to copy link')
    }
  }

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">Text Share</h1>
        <p className="text-gray-400 text-center mb-8">Share text instantly with a temporary link (auto-deletes in 12 hours)</p>
        
        <div className="space-y-6">
          {/* Text Input Box */}
          <div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste your text here (max 3000 characters)..."
              className="w-full h-64 p-4 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 resize-none focus:outline-none focus:border-blue-500"
              maxLength={3000}
            />
            <div className="text-right text-sm text-gray-500 mt-2">
              {text.length}/3000 characters
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={generateLink}
            disabled={isLoading}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white rounded-lg font-semibold transition-colors"
          >
            {isLoading ? 'Generating...' : 'Generate Shareable Link'}
          </button>

          {/* Shareable Link Box */}
          {shareableLink && (
            <div className="space-y-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={shareableLink}
                  readOnly
                  className="flex-1 p-3 bg-gray-900 border border-gray-700 rounded-lg text-white"
                />
                <button
                  onClick={copyLink}
                  className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors"
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <p className="text-sm text-gray-400">
                ⚠️ This link will automatically expire in 12 hours
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}