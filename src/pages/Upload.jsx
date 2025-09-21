import { useState } from 'react'
import { Link } from 'react-router-dom'

const Upload = () => {
  const [selectedFile, setSelectedFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [dragActive, setDragActive] = useState(false)
  const [error, setError] = useState('')

  const handleFileSelect = (file) => {
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file)
      setError('')
      
      // Create preview
      const reader = new FileReader()
      reader.onload = (e) => setPreview(e.target.result)
      reader.readAsDataURL(file)
    } else {
      setError('Please select a valid image file')
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragActive(false)
    
    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFileSelect(files[0])
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    setDragActive(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setDragActive(false)
  }

  const handleFileInput = (e) => {
    const file = e.target.files[0]
    handleFileSelect(file)
  }

  const clearFile = () => {
    setSelectedFile(null)
    setPreview(null)
    setError('')
  }

  return (
    <div className="max-w-4xl mx-auto section">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif font-bold text-kolam-gold mb-4">
          Upload Your Kolam Design
        </h1>
        <p className="text-lg text-kolam-cream/85 max-w-2xl mx-auto">
          Upload an image of your Kolam design to analyze its patterns, symmetry, and cultural significance.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Upload Area */}
        <div className="card p-8 animate-scale-in">
          <h2 className="text-2xl font-serif font-semibold text-kolam-gold mb-6">
            Choose Your Image
          </h2>
          
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragActive 
                ? 'border-kolam-gold bg-kolam-gold/10' 
                : 'border-kolam-purple/40 hover:border-kolam-gold'
            }`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
          >
            <div className="mb-4">
              <svg className="w-16 h-16 mx-auto text-kolam-gold" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
              </svg>
            </div>
            
            <p className="text-kolam-cream mb-4">
              Drag and drop your image here, or
            </p>
            
            <label className="btn-primary cursor-pointer inline-block">
              Browse Files
              <input
                type="file"
                accept="image/*"
                onChange={handleFileInput}
                className="hidden"
              />
            </label>
            
            <p className="text-sm text-kolam-cream/75 mt-4">
              Supports JPG, PNG, GIF up to 10MB
            </p>
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-100 border border-red-300 rounded-lg text-red-700" role="alert">
              {error}
            </div>
          )}

          {selectedFile && (
            <div className="mt-6 p-4 bg-green-100 border border-green-300 rounded-lg" aria-live="polite">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-green-800">{selectedFile.name}</p>
                  <p className="text-sm text-green-600">
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
                <button
                  onClick={clearFile}
                  className="text-red-600 hover:text-red-800"
                  aria-label="Remove selected file"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/>
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Preview Area */}
        <div className="card p-8 animate-scale-in" style={{animationDelay: '60ms'}}>
          <h2 className="text-2xl font-serif font-semibold text-kolam-gold mb-6">
            Preview
          </h2>
          
          {preview ? (
            <div className="space-y-4">
              <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-full object-contain"
                />
              </div>
              
              <div className="space-y-3">
                <Link
                  to="/canvas"
                  className="btn-primary w-full text-center block"
                >
                  Continue to Canvas
                </Link>
                
                <button className="btn-secondary w-full">
                  Analyze Pattern
                </button>
              </div>
            </div>
          ) : (
            <div className="aspect-square bg-kolam-deepViolet/60 rounded-lg flex items-center justify-center border border-kolam-purple/40">
              <div className="text-center text-kolam-cream/50">
                <svg className="w-16 h-16 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M4,6V18H20V6H4M6,8H18V10H6V8M6,12H16V14H6V12Z"/>
                </svg>
                <p>Your image preview will appear here</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tips Section */}
      <div className="mt-12 card p-8">
        <h3 className="text-xl font-serif font-semibold text-kolam-gold mb-4">
          Tips for Best Results
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-kolam-cream mb-2">Image Quality</h4>
            <ul className="text-sm text-kolam-cream/80 space-y-1">
              <li>• Use high-resolution images for better analysis</li>
              <li>• Ensure good lighting and contrast</li>
              <li>• Avoid blurry or distorted images</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-kolam-cream mb-2">Design Elements</h4>
            <ul className="text-sm text-kolam-cream/80 space-y-1">
              <li>• Clear geometric patterns work best</li>
              <li>• Include the complete design</li>
              <li>• Avoid overlapping objects</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Upload

