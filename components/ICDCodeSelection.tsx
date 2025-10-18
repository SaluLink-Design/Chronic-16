'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Search } from 'lucide-react';

interface ICDCodeSelectionProps {
  analysisResult: any;
  onConfirm: (codes: any[]) => void;
  onBack: () => void;
}

export default function ICDCodeSelection({ analysisResult, onConfirm, onBack }: ICDCodeSelectionProps) {
  const [selectedCodes, setSelectedCodes] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleCode = (code: string) => {
    if (selectedCodes.includes(code)) {
      setSelectedCodes(selectedCodes.filter(c => c !== code));
    } else {
      setSelectedCodes([...selectedCodes, code]);
    }
  };

  const filteredCodes = analysisResult.icdCodes?.filter((code: any) =>
    code.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    code.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
            Step 1
          </span>
          <span>→</span>
          <span>ICD-10 Code Selection</span>
        </div>
        
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Select ICD-10 Codes
        </h2>
        <p className="text-gray-600">
          Authi has identified <span className="font-semibold text-purple-600">{analysisResult.condition}</span> with{' '}
          <span className="font-semibold">{(analysisResult.confidence * 100).toFixed(1)}% confidence</span>
        </p>
      </div>

      {/* Analysis Result Card */}
      <motion.div
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6 mb-6 border border-purple-200"
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Identified Condition
            </h3>
            <p className="text-2xl font-bold gradient-text mb-1">
              {analysisResult.condition}
            </p>
            <p className="text-sm text-gray-600">
              Category: <span className="font-medium">{analysisResult.category}</span>
            </p>
          </div>
          <div className="px-4 py-2 bg-white rounded-lg shadow-sm">
            <div className="text-sm text-gray-600 mb-1">Confidence</div>
            <div className="text-2xl font-bold text-green-600">
              {(analysisResult.confidence * 100).toFixed(1)}%
            </div>
          </div>
        </div>
      </motion.div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search ICD-10 codes..."
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* ICD Codes List */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-6">
        <div className="p-4 bg-gray-50 border-b border-gray-200">
          <h3 className="font-semibold text-gray-900">
            Available ICD-10 Codes ({filteredCodes?.length || 0})
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            Select one or more codes that match the patient's condition
          </p>
        </div>

        <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
          {filteredCodes?.map((code: any, index: number) => (
            <motion.div
              key={code.code}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => toggleCode(code.code)}
              className={`p-4 hover:bg-gray-50 cursor-pointer transition-all duration-200 ${
                selectedCodes.includes(code.code) ? 'bg-purple-50 border-l-4 border-purple-500' : ''
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-gray-900 text-white text-sm font-mono rounded-lg">
                      {code.code}
                    </span>
                    {selectedCodes.includes(code.code) && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="text-purple-600"
                      >
                        <Check size={20} />
                      </motion.span>
                    )}
                  </div>
                  <p className="text-gray-900 font-medium">{code.description}</p>
                </div>
                <div className="ml-4">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedCodes.includes(code.code)}
                      onChange={() => toggleCode(code.code)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                  </label>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Selected Codes Summary */}
      {selectedCodes.length > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6"
        >
          <h4 className="font-semibold text-green-900 mb-2">
            Selected Codes ({selectedCodes.length})
          </h4>
          <div className="flex flex-wrap gap-2">
            {selectedCodes.map((code) => (
              <span key={code} className="px-3 py-1 bg-green-100 text-green-800 text-sm font-mono rounded-lg">
                {code}
              </span>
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
          onClick={() => onConfirm(
            analysisResult.icdCodes.filter((code: any) => selectedCodes.includes(code.code))
          )}
          disabled={selectedCodes.length === 0}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white rounded-xl font-medium transition-all duration-200 disabled:cursor-not-allowed"
        >
          <span>Confirm Selection</span>
          <ChevronRight size={20} />
        </button>
      </div>
    </motion.div>
  );
}

