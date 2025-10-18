'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Search, Calendar, FileText, Trash2 } from 'lucide-react';

interface CasesModalProps {
  onClose: () => void;
  onSelectCase: (caseData: any) => void;
}

export default function CasesModal({ onClose, onSelectCase }: CasesModalProps) {
  const [cases, setCases] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Load cases from localStorage
    const savedCases = JSON.parse(localStorage.getItem('salulink-cases') || '[]');
    setCases(savedCases);
  }, []);

  const filteredCases = cases.filter(c =>
    c.analysisResult.condition.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.selectedICDCodes.some((code: any) => 
      code.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      code.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const deleteCase = (id: string) => {
    const updatedCases = cases.filter(c => c.id !== id);
    setCases(updatedCases);
    localStorage.setItem('salulink-cases', JSON.stringify(updatedCases));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[80vh] overflow-hidden"
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Saved Cases</h2>
            <p className="text-sm text-gray-600 mt-1">{cases.length} case(s) saved</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-all duration-200"
          >
            <X size={24} />
          </button>
        </div>

        {/* Search */}
        <div className="p-6 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search cases by condition or ICD-10 code..."
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Cases List */}
        <div className="p-6 overflow-y-auto max-h-[50vh]">
          {filteredCases.length === 0 ? (
            <div className="text-center py-12">
              <FileText size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-600">No cases found</p>
              {searchTerm && (
                <p className="text-sm text-gray-500 mt-2">Try adjusting your search</p>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredCases.map((caseItem, index) => (
                <motion.div
                  key={caseItem.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border border-gray-200 rounded-xl p-4 hover:border-purple-300 hover:bg-purple-50 transition-all duration-200 cursor-pointer group"
                  onClick={() => onSelectCase(caseItem)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 text-lg mb-1">
                        {caseItem.analysisResult.condition}
                      </h3>
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          {new Date(caseItem.timestamp).toLocaleDateString()}
                        </span>
                        <span>•</span>
                        <span>{caseItem.analysisResult.category}</span>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteCase(caseItem.id);
                      }}
                      className="p-2 opacity-0 group-hover:opacity-100 hover:bg-red-50 rounded-lg transition-all duration-200 text-red-500"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div className="bg-white px-3 py-2 rounded-lg">
                      <p className="text-gray-600">ICD-10 Codes</p>
                      <p className="font-semibold text-gray-900">{caseItem.selectedICDCodes.length}</p>
                    </div>
                    <div className="bg-white px-3 py-2 rounded-lg">
                      <p className="text-gray-600">Medicines</p>
                      <p className="font-semibold text-gray-900">{caseItem.selectedMedicines.length}</p>
                    </div>
                    <div className="bg-white px-3 py-2 rounded-lg">
                      <p className="text-gray-600">Evidence</p>
                      <p className="font-semibold text-gray-900">{caseItem.evidenceFiles} files</p>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {caseItem.selectedICDCodes.slice(0, 3).map((code: any) => (
                      <span key={code.code} className="px-2 py-1 bg-gray-900 text-white text-xs font-mono rounded">
                        {code.code}
                      </span>
                    ))}
                    {caseItem.selectedICDCodes.length > 3 && (
                      <span className="px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded">
                        +{caseItem.selectedICDCodes.length - 3} more
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

