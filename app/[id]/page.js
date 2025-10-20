'use client'
import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'

export default function TextDisplay() {
  const params = useParams()
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const fetchText = async () => {
      try {
        const response = await fetch(`/api/get-text/${params.id}`)
        const data = await response.json()
        
        if (response.ok) {
          setText(data.text)
        } else {
          setError(data.error || 'Text not found or expired')
        }
      } catch (error) {
        setError('Failed to load text')
      } finally {
        setLoading(false)
      }
    }

    fetchText()
  }, [params.id])

  const fetchText = async () => {
    try {
      const response = await fetch(`/api/get-text/${params.id}`)
      const data = await response.json()
      
      if (response.ok) {
        setText(data.text)
      } else {
        setError(data.error || 'Text not found or expired')
      }
    } catch (error) {
      setError('Failed to load text')
    } finally {
      setLoading(false)
    }
  }

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      alert('Failed to copy text')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black text-white p-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Text Not Found</h1>
          <p className="text-gray-400 mb-8">{error}</p>
          <a 
            href="/" 
            className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
          >
            Create New Link
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Shared Text</h1>
          <a 
            href="/" 
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
          >
            Create New
          </a>
        </div>
        
        <div className="space-y-4">
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
            <pre className="whitespace-pre-wrap text-gray-100 leading-relaxed">
              {text}
            </pre>
          </div>
          
          <button
            onClick={copyText}
            className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors"
          >
            {copied ? 'Copied to Clipboard!' : 'Copy Text'}
          </button>
          
          <p className="text-sm text-gray-400 text-center">
            ⚠️ This text will be automatically deleted within 12 hours of creation
          </p>
        </div>
      </div>
    </div>
  )
}