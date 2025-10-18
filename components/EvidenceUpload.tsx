'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Upload, X, FileText, Image as ImageIcon, File } from 'lucide-react';
import { useDropzone } from 'react-dropzone';

interface EvidenceUploadProps {
  selectedTreatments: any;
  onConfirm: (files: any[]) => void;
  onBack: () => void;
}

export default function EvidenceUpload({ selectedTreatments, onConfirm, onBack }: EvidenceUploadProps) {
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([]);
  const [notes, setNotes] = useState<{ [key: string]: string }>({});

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles = acceptedFiles.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      file,
      name: file.name,
      size: file.size,
      type: file.type,
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null,
      uploadedAt: new Date(),
    }));
    setUploadedFiles([...uploadedFiles, ...newFiles]);
  }, [uploadedFiles]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif'],
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc', '.docx'],
    },
  });

  const removeFile = (id: string) => {
    setUploadedFiles(uploadedFiles.filter(f => f.id !== id));
    const newNotes = { ...notes };
    delete newNotes[id];
    setNotes(newNotes);
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return <ImageIcon size={24} className="text-blue-500" />;
    if (type === 'application/pdf') return <FileText size={24} className="text-red-500" />;
    return <File size={24} className="text-gray-500" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const handleConfirm = () => {
    const evidence = uploadedFiles.map(file => ({
      ...file,
      notes: notes[file.id] || '',
    }));
    onConfirm(evidence);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-5xl mx-auto"
    >
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
          <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full font-medium">
            Step 3
          </span>
          <span>→</span>
          <span>Evidence Upload</span>
        </div>
        
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Upload Supporting Evidence
        </h2>
        <p className="text-gray-600">
          Attach test results, images, reports, or any documentation supporting the selected treatments
        </p>
      </div>

      {/* Treatment Summary */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6 mb-6 border border-purple-200">
        <h3 className="font-semibold text-gray-900 mb-4">Selected Treatments</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600 mb-2">Diagnostic Procedures:</p>
            <div className="space-y-1">
              {selectedTreatments.diagnostic?.map((t: any) => (
                <div key={t.code} className="text-sm font-medium text-gray-900 flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  <span>{t.description}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">Ongoing Management:</p>
            <div className="space-y-1">
              {selectedTreatments.ongoing?.map((t: any) => (
                <div key={t.code} className="text-sm font-medium text-gray-900 flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <span>{t.description}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Upload Area */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${
            isDragActive
              ? 'border-purple-500 bg-purple-50'
              : 'border-gray-300 hover:border-purple-400 hover:bg-gray-50'
          }`}
        >
          <input {...getInputProps()} />
          <Upload size={48} className={`mx-auto mb-4 ${isDragActive ? 'text-purple-500' : 'text-gray-400'}`} />
          <h4 className="text-lg font-semibold text-gray-900 mb-2">
            {isDragActive ? 'Drop files here' : 'Upload Evidence Files'}
          </h4>
          <p className="text-gray-600 mb-4">
            Drag and drop files here, or click to browse
          </p>
          <p className="text-sm text-gray-500">
            Supported formats: Images (PNG, JPG, GIF), PDF, Word documents
          </p>
          <button
            type="button"
            className="mt-4 px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-all duration-200"
          >
            Browse Files
          </button>
        </div>
      </div>

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-6"
        >
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center justify-between">
            <span>Uploaded Files ({uploadedFiles.length})</span>
            <span className="text-sm font-normal text-gray-600">
              Total Size: {formatFileSize(uploadedFiles.reduce((acc, f) => acc + f.size, 0))}
            </span>
          </h3>

          <div className="space-y-4">
            {uploadedFiles.map((file, index) => (
              <motion.div
                key={file.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border border-gray-200 rounded-xl p-4 hover:border-purple-300 transition-all duration-200"
              >
                <div className="flex items-start gap-4">
                  {/* File Preview/Icon */}
                  <div className="flex-shrink-0">
                    {file.preview ? (
                      <img
                        src={file.preview}
                        alt={file.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    ) : (
                      <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                        {getFileIcon(file.type)}
                      </div>
                    )}
                  </div>

                  {/* File Details */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-medium text-gray-900">{file.name}</h4>
                        <p className="text-sm text-gray-600">
                          {formatFileSize(file.size)} • Uploaded {file.uploadedAt.toLocaleTimeString()}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFile(file.id)}
                        className="p-1 hover:bg-red-50 rounded-lg transition-all duration-200 text-red-500"
                      >
                        <X size={20} />
                      </button>
                    </div>

                    {/* Notes for this file */}
                    <textarea
                      value={notes[file.id] || ''}
                      onChange={(e) => setNotes({ ...notes, [file.id]: e.target.value })}
                      placeholder="Add notes about this evidence (optional)..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                      rows={2}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-all duration-200"
        >
          <ChevronLeft size={20} />
          <span>Back</span>
        </button>
        
        <button
          onClick={handleConfirm}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-medium transition-all duration-200"
        >
          <span>{uploadedFiles.length > 0 ? `Continue with ${uploadedFiles.length} file(s)` : 'Skip this step'}</span>
          <ChevronRight size={20} />
        </button>
      </div>
    </motion.div>
  );
}

