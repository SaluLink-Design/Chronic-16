'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2, ChevronDown } from 'lucide-react';
import axios from 'axios';
import ICDCodeSelection from './ICDCodeSelection';
import TreatmentSelection from './TreatmentSelection';
import EvidenceUpload from './EvidenceUpload';
import MedicineSelection from './MedicineSelection';
import ClaimSummary from './ClaimSummary';

interface AssessmentInterfaceProps {
  currentCase: any;
}

export default function AssessmentInterface({ currentCase }: AssessmentInterfaceProps) {
  const [patientNotes, setPatientNotes] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentStep, setCurrentStep] = useState<'input' | 'icd' | 'treatment' | 'evidence' | 'medicine' | 'summary'>('input');
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [selectedICDCodes, setSelectedICDCodes] = useState<any[]>([]);
  const [selectedTreatments, setSelectedTreatments] = useState<any>({});
  const [evidenceFiles, setEvidenceFiles] = useState<any[]>([]);
  const [selectedMedicines, setSelectedMedicines] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const handleAnalyze = async () => {
    if (!patientNotes.trim()) return;

    setIsAnalyzing(true);
    try {
      // Call backend API to analyze notes with ClinicalBERT
      const response = await axios.post('http://localhost:8000/api/analyze', {
        notes: patientNotes,
      });

      setAnalysisResult(response.data);
      setCurrentStep('icd');
    } catch (error) {
      console.error('Analysis failed:', error);
      // For demo purposes, use mock data
      setAnalysisResult({
        condition: 'Cardiac Failure',
        category: 'Cardiovascular',
        confidence: 0.89,
        icdCodes: [
          { code: 'I50.0', description: 'Congestive heart failure' },
          { code: 'I50.1', description: 'Left ventricular failure' },
          { code: 'I50.9', description: 'Heart failure, unspecified' },
        ],
      });
      setCurrentStep('icd');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleICDConfirm = (codes: any[]) => {
    setSelectedICDCodes(codes);
    setCurrentStep('treatment');
  };

  const handleTreatmentConfirm = (treatments: any) => {
    setSelectedTreatments(treatments);
    setCurrentStep('evidence');
  };

  const handleEvidenceConfirm = (files: any[]) => {
    setEvidenceFiles(files);
    setCurrentStep('medicine');
  };

  const handleMedicineConfirm = (medicines: any[]) => {
    setSelectedMedicines(medicines);
    setCurrentStep('summary');
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header with Authi 1.0 branding */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white border-b border-gray-200 px-8 py-6 flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-900 font-instrument">
            Patient Assessment
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Powered by ClinicalBERT & Authi 1.0
          </p>
        </div>

        {/* Authi Logo */}
        <div className="flex items-center gap-3">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 bg-gradient-radial from-purple-400 to-blue-500 rounded-full animate-pulse opacity-50" />
            <div className="absolute inset-1 bg-white rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold gradient-text">A</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-gray-900">Authi 1.0</p>
            <p className="text-xs text-gray-500">AI Medical Assistant</p>
          </div>
        </div>
      </motion.div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-8">
        {currentStep === 'input' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            {/* Patient Notes Input */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Patient Notes:
              </label>
              <textarea
                value={patientNotes}
                onChange={(e) => setPatientNotes(e.target.value)}
                placeholder="Enter patient symptoms, medical history, and clinical observations..."
                className="w-full h-48 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none text-gray-900 placeholder-gray-400"
              />
            </div>

            {/* Analyze Button */}
            <div className="relative">
              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing || !patientNotes.trim()}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-500 text-white py-4 rounded-xl font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 disabled:cursor-not-allowed"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="animate-spin" size={24} />
                    <span>Analyzing with ClinicalBERT...</span>
                  </>
                ) : (
                  <>
                    <Send size={24} />
                    <span>Analyse Note</span>
                  </>
                )}
              </button>

              {/* Dropdown indicator */}
              {analysisResult && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 flex items-center gap-1 text-xs text-gray-500 cursor-pointer"
                  onClick={() => setShowDropdown(!showDropdown)}
                >
                  <ChevronDown size={16} className={`transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
                </motion.div>
              )}
            </div>

            {/* Example prompts */}
            <div className="mt-8">
              <p className="text-sm text-gray-600 mb-3">Example conditions:</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  'Patient with acute on chronic diastolic heart failure...',
                  'Type 2 diabetes with HbA1c of 8.5%...',
                  'Hypertension with BP 160/95, on current medication...',
                  'Atrial fibrillation with rapid ventricular response...',
                ].map((example, index) => (
                  <button
                    key={index}
                    onClick={() => setPatientNotes(example)}
                    className="text-left p-3 rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all duration-200 text-sm text-gray-700"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {currentStep === 'icd' && analysisResult && (
          <ICDCodeSelection
            analysisResult={analysisResult}
            onConfirm={handleICDConfirm}
            onBack={() => setCurrentStep('input')}
          />
        )}

        {currentStep === 'treatment' && (
          <TreatmentSelection
            condition={analysisResult?.condition}
            category={analysisResult?.category}
            selectedICDCodes={selectedICDCodes}
            onConfirm={handleTreatmentConfirm}
            onBack={() => setCurrentStep('icd')}
          />
        )}

        {currentStep === 'evidence' && (
          <EvidenceUpload
            selectedTreatments={selectedTreatments}
            onConfirm={handleEvidenceConfirm}
            onBack={() => setCurrentStep('treatment')}
          />
        )}

        {currentStep === 'medicine' && (
          <MedicineSelection
            condition={analysisResult?.condition}
            category={analysisResult?.category}
            onConfirm={handleMedicineConfirm}
            onBack={() => setCurrentStep('evidence')}
          />
        )}

        {currentStep === 'summary' && (
          <ClaimSummary
            patientNotes={patientNotes}
            analysisResult={analysisResult}
            selectedICDCodes={selectedICDCodes}
            selectedTreatments={selectedTreatments}
            evidenceFiles={evidenceFiles}
            selectedMedicines={selectedMedicines}
            onBack={() => setCurrentStep('medicine')}
            onNewCase={() => {
              setCurrentStep('input');
              setPatientNotes('');
              setAnalysisResult(null);
              setSelectedICDCodes([]);
              setSelectedTreatments({});
              setEvidenceFiles([]);
              setSelectedMedicines([]);
            }}
          />
        )}
      </div>

      {/* Progress indicator */}
      {currentStep !== 'input' && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white border-t border-gray-200 px-8 py-4"
        >
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
              {[
                { key: 'icd', label: 'ICD-10 Codes', step: 1 },
                { key: 'treatment', label: 'Treatment', step: 2 },
                { key: 'evidence', label: 'Evidence', step: 3 },
                { key: 'medicine', label: 'Medicine', step: 4 },
                { key: 'summary', label: 'Summary', step: 5 },
              ].map((item, index) => (
                <div key={item.key} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-all duration-300 ${
                        currentStep === item.key
                          ? 'bg-purple-600 text-white scale-110'
                          : ['icd', 'treatment', 'evidence', 'medicine', 'summary'].indexOf(currentStep) >
                            ['icd', 'treatment', 'evidence', 'medicine', 'summary'].indexOf(item.key)
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-200 text-gray-600'
                      }`}
                    >
                      {['icd', 'treatment', 'evidence', 'medicine', 'summary'].indexOf(currentStep) >
                      ['icd', 'treatment', 'evidence', 'medicine', 'summary'].indexOf(item.key) ? (
                        '✓'
                      ) : (
                        item.step
                      )}
                    </div>
                    <span className="text-xs mt-2 font-medium text-gray-600">
                      {item.label}
                    </span>
                  </div>
                  {index < 4 && (
                    <div
                      className={`flex-1 h-1 mx-2 rounded transition-all duration-300 ${
                        ['icd', 'treatment', 'evidence', 'medicine', 'summary'].indexOf(currentStep) >
                        ['icd', 'treatment', 'evidence', 'medicine', 'summary'].indexOf(item.key)
                          ? 'bg-green-500'
                          : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

