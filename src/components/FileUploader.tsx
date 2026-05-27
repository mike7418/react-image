import React, { useState} from 'react'

type UploadStatus = 'idle' | 'uploading' | 'success' | 'error'

const FileUploader = () => {
  const [file, setFile] = useState(null)
  const [status, setStatus] = useState<UploadStatus>('idle')

  const handleFileChange = (e) => {
    setFile(e.target.files[0])
  }

  async function uploadFile() {
    if (!file) return;
    setStatus('uploading')
    setTimeout(() => {
      setStatus('success')
      alert('File uploaded successfully!')
    }, 2000)
    const formData = new FormData()
    formData.append('file', file)
    // Here you would typically send formData to your server using fetch or <axios></axios>
    try {
      // Example using fetch:
      // const response = await fetch('/upload', {
      //   method: 'POST',
      //   body: formData,
      // })
      // if (!response.ok) throw new Error('Upload failed')
      const response = await new Promise((resolve) => setTimeout(() => resolve({ ok: true }), 2000)) // Simulate upload
      if (!response.ok) throw new Error('Upload failed')

    } catch (error) {
      setStatus('error')
      alert('File upload failed!')
    }
  }

  return (
    <div className='flex flex-col items-center justify-center h-screen gap-4'>
      <input type="file" onChange={handleFileChange} className='border border-[1px] border-gray-700'/>
        {file && 
        <div className="mb-4 text-sm text-gray-600">
          <p>Selected file: {file.name}</p>
          <p>Size: {(file.size / 1024).toFixed(2)} KB</p>
            <p>Type: {file.type}</p>
        </div>}
        {file && status !== 'uploading' && (
          <button className='bg-gradient-to-r from-yellow-500 to-zinc-500 text-white py-2 px-4 rounded hover:from-yellow-800 hover:to-yellow-500' onClick={uploadFile}>
            Upload
          </button>
        )}
    </div>
  )
}

export default FileUploader

    