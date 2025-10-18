'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, Check } from 'lucide-react';
import { parseTreatmentData } from '@/utils/dataParser';

interface TreatmentSelectionProps {
  condition: string;
  category: string;
  selectedICDCodes: any[];
  onConfirm: (treatments: any) => void;
  onBack: () => void;
}

export default function TreatmentSelection({
  condition,
  category,
  selectedICDCodes,
  onConfirm,
  onBack,
}: TreatmentSelectionProps) {
  const [availableTreatments, setAvailableTreatments] = useState<any>(null);
  const [selectedDiagnostic, setSelectedDiagnostic] = useState<string[]>([]);
  const [selectedOngoing, setSelectedOngoing] = useState<string[]>([]);

  useEffect(() => {
    // Load treatment data based on condition and category
    const treatmentData = parseTreatmentData(condition, category);
    setAvailableTreatments(treatmentData);
  }, [condition, category]);

  const toggleDiagnostic = (code: string) => {
    if (selectedDiagnostic.includes(code)) {
      setSelectedDiagnostic(selectedDiagnostic.filter(c => c !== code));
    } else {
      setSelectedDiagnostic([...selectedDiagnostic, code]);
    }
  };

  const toggleOngoing = (code: string) => {
    if (selectedOngoing.includes(code)) {
      setSelectedOngoing(selectedOngoing.filter(c => c !== code));
    } else {
      setSelectedOngoing([...selectedOngoing, code]);
    }
  };

  const handleConfirm = () => {
    onConfirm({
      diagnostic: availableTreatments?.diagnostic?.filter((t: any) => 
        selectedDiagnostic.includes(t.code)
      ) || [],
      ongoing: availableTreatments?.ongoing?.filter((t: any) => 
        selectedOngoing.includes(t.code)
      ) || [],
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-6xl mx-auto"
    >
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
          <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full font-medium">
            Step 2
          </span>
          <span>→</span>
          <span>Treatment Protocol Selection</span>
        </div>
        
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Select Treatment Protocols
        </h2>
        <p className="text-gray-600">
          Choose diagnostic tests and ongoing management procedures for{' '}
          <span className="font-semibold text-purple-600">{condition}</span>
        </p>
      </div>

      {/* Treatment Baskets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Diagnostic Basket */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                🔬
              </div>
              Diagnostic Basket
            </h3>
            <p className="text-sm text-blue-100 mt-1">
              Initial assessment procedures
            </p>
          </div>

          <div className="p-4 max-h-96 overflow-y-auto">
            {availableTreatments?.diagnostic?.map((treatment: any, index: number) => (
              <motion.div
                key={treatment.code}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => toggleDiagnostic(treatment.code)}
                className={`p-4 mb-3 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                  selectedDiagnostic.includes(treatment.code)
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 mb-1">
                      {treatment.description}
                    </h4>
                    <p className="text-sm text-gray-600 font-mono">
                      Code: {treatment.code}
                    </p>
                  </div>
                  {selectedDiagnostic.includes(treatment.code) && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white"
                    >
                      <Check size={16} />
                    </motion.div>
                  )}
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded">
                    {treatment.covered} covered
                  </span>
                  {treatment.price && (
                    <span className="text-gray-600">R{treatment.price}</span>
                  )}
                </div>
              </motion.div>
            ))}

            {(!availableTreatments?.diagnostic || availableTreatments.diagnostic.length === 0) && (
              <div className="text-center py-8 text-gray-500">
                <p>No diagnostic procedures available</p>
              </div>
            )}
          </div>
        </div>

        {/* Ongoing Management Basket */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-4 bg-gradient-to-r from-green-500 to-green-600 text-white">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                📋
              </div>
              Ongoing Management Basket
            </h3>
            <p className="text-sm text-green-100 mt-1">
              Continuous care procedures
            </p>
          </div>

          <div className="p-4 max-h-96 overflow-y-auto">
            {availableTreatments?.ongoing?.map((treatment: any, index: number) => (
              <motion.div
                key={treatment.code}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => toggleOngoing(treatment.code)}
                className={`p-4 mb-3 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                  selectedOngoing.includes(treatment.code)
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 hover:border-green-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 mb-1">
                      {treatment.description}
                    </h4>
                    <p className="text-sm text-gray-600 font-mono">
                      Code: {treatment.code}
                    </p>
                  </div>
                  {selectedOngoing.includes(treatment.code) && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white"
                    >
                      <Check size={16} />
                    </motion.div>
                  )}
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded">
                    {treatment.covered} covered
                  </span>
                  {treatment.specialists && (
                    <span className="text-gray-600">
                      {treatment.specialists} specialists/year
                    </span>
                  )}
                </div>
              </motion.div>
            ))}

            {(!availableTreatments?.ongoing || availableTreatments.ongoing.length === 0) && (
              <div className="text-center py-8 text-gray-500">
                <p>No ongoing management procedures available</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Selection Summary */}
      {(selectedDiagnostic.length > 0 || selectedOngoing.length > 0) && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-purple-50 border border-purple-200 rounded-xl p-4 mb-6"
        >
          <h4 className="font-semibold text-purple-900 mb-3">
            Selection Summary
          </h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-600 mb-1">Diagnostic Procedures:</p>
              <p className="font-semibold text-gray-900">{selectedDiagnostic.length} selected</p>
            </div>
            <div>
              <p className="text-gray-600 mb-1">Ongoing Management:</p>
              <p className="font-semibold text-gray-900">{selectedOngoing.length} selected</p>
            </div>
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
          disabled={selectedDiagnostic.length === 0 && selectedOngoing.length === 0}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white rounded-xl font-medium transition-all duration-200 disabled:cursor-not-allowed"
        >
          <span>Confirm Selection</span>
          <ChevronRight size={20} />
        </button>
      </div>
    </motion.div>
  );
}

