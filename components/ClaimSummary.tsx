'use client';

import { motion } from 'framer-motion';
import { ChevronLeft, Download, Save, Check, FileText, Pill, Stethoscope, ClipboardList } from 'lucide-react';
import jsPDF from 'jspdf';

interface ClaimSummaryProps {
  patientNotes: string;
  analysisResult: any;
  selectedICDCodes: any[];
  selectedTreatments: any;
  evidenceFiles: any[];
  selectedMedicines: any[];
  onBack: () => void;
  onNewCase: () => void;
}

export default function ClaimSummary({
  patientNotes,
  analysisResult,
  selectedICDCodes,
  selectedTreatments,
  evidenceFiles,
  selectedMedicines,
  onBack,
  onNewCase,
}: ClaimSummaryProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleExportPDF = () => {
    const doc = new jsPDF();
    let yPosition = 20;

    // Header
    doc.setFontSize(20);
    doc.setTextColor(159, 98, 237);
    doc.text('SaluLink Chronic Treatment Claim', 20, yPosition);
    yPosition += 10;

    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 20, yPosition);
    yPosition += 15;

    // Patient Notes
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text('Patient Assessment', 20, yPosition);
    yPosition += 7;
    
    doc.setFontSize(10);
    doc.setTextColor(60);
    const splitNotes = doc.splitTextToSize(patientNotes, 170);
    doc.text(splitNotes, 20, yPosition);
    yPosition += splitNotes.length * 5 + 10;

    // Identified Condition
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text('Identified Condition', 20, yPosition);
    yPosition += 7;
    
    doc.setFontSize(12);
    doc.setTextColor(159, 98, 237);
    doc.text(analysisResult.condition, 20, yPosition);
    yPosition += 5;
    
    doc.setFontSize(10);
    doc.setTextColor(60);
    doc.text(`Category: ${analysisResult.category}`, 20, yPosition);
    yPosition += 5;
    doc.text(`Confidence: ${(analysisResult.confidence * 100).toFixed(1)}%`, 20, yPosition);
    yPosition += 10;

    // ICD-10 Codes
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text('ICD-10 Codes', 20, yPosition);
    yPosition += 7;
    
    doc.setFontSize(10);
    doc.setTextColor(60);
    selectedICDCodes.forEach((code) => {
      doc.text(`${code.code}: ${code.description}`, 25, yPosition);
      yPosition += 5;
    });
    yPosition += 5;

    // Treatments
    if (yPosition > 250) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text('Selected Treatments', 20, yPosition);
    yPosition += 7;
    
    doc.setFontSize(11);
    doc.setTextColor(0, 140, 255);
    doc.text('Diagnostic Procedures:', 20, yPosition);
    yPosition += 5;
    
    doc.setFontSize(10);
    doc.setTextColor(60);
    selectedTreatments.diagnostic?.forEach((t: any) => {
      doc.text(`• ${t.description} (${t.code})`, 25, yPosition);
      yPosition += 5;
    });
    yPosition += 5;

    doc.setFontSize(11);
    doc.setTextColor(34, 197, 94);
    doc.text('Ongoing Management:', 20, yPosition);
    yPosition += 5;
    
    doc.setFontSize(10);
    doc.setTextColor(60);
    selectedTreatments.ongoing?.forEach((t: any) => {
      doc.text(`• ${t.description} (${t.code})`, 25, yPosition);
      yPosition += 5;
    });
    yPosition += 10;

    // Medicines
    if (yPosition > 250) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text('Selected Medicines', 20, yPosition);
    yPosition += 7;
    
    doc.setFontSize(10);
    doc.setTextColor(60);
    selectedMedicines.forEach((med: any) => {
      doc.text(`• ${med.name}`, 25, yPosition);
      yPosition += 5;
      doc.setFontSize(9);
      doc.text(`  ${med.activeIngredient} - ${med.class}`, 25, yPosition);
      yPosition += 5;
      if (med.motivation) {
        doc.setTextColor(255, 140, 0);
        doc.text(`  Motivation: ${med.motivation.substring(0, 80)}...`, 25, yPosition);
        doc.setTextColor(60);
        yPosition += 5;
      }
      doc.setFontSize(10);
      yPosition += 2;
    });

    // Save PDF
    doc.save(`salulink-claim-${Date.now()}.pdf`);
  };

  const handleSaveCase = async () => {
    setIsSaving(true);
    
    // Simulate API call to save case
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // In production, save to database
    const caseData = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      patientNotes,
      analysisResult,
      selectedICDCodes,
      selectedTreatments,
      evidenceFiles: evidenceFiles.length,
      selectedMedicines,
    };

    // Save to localStorage for demo
    const savedCases = JSON.parse(localStorage.getItem('salulink-cases') || '[]');
    savedCases.push(caseData);
    localStorage.setItem('salulink-cases', JSON.stringify(savedCases));

    setIsSaving(false);
    setSaveSuccess(true);
    
    setTimeout(() => setSaveSuccess(false), 3000);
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
          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium flex items-center gap-1">
            <Check size={16} />
            Complete
          </span>
          <span>→</span>
          <span>Claim Summary</span>
        </div>
        
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Case Summary
        </h2>
        <p className="text-gray-600">
          Review and export your complete chronic disease claim
        </p>
      </div>

      {/* Success Message */}
      {saveSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 flex items-center gap-3"
        >
          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">
            <Check size={20} />
          </div>
          <div>
            <p className="font-medium text-green-900">Case Saved Successfully!</p>
            <p className="text-sm text-green-700">You can access this case from the Cases menu.</p>
          </div>
        </motion.div>
      )}

      {/* Summary Sections */}
      <div className="space-y-6">
        {/* Condition Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6 border border-purple-200"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-sm font-medium text-gray-600 mb-2">Identified Condition</h3>
              <p className="text-3xl font-bold gradient-text mb-2">{analysisResult.condition}</p>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span>Category: <span className="font-medium">{analysisResult.category}</span></span>
                <span>•</span>
                <span>Confidence: <span className="font-medium text-green-600">{(analysisResult.confidence * 100).toFixed(1)}%</span></span>
              </div>
            </div>
            <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-lg">
              <Stethoscope size={40} className="text-purple-600" />
            </div>
          </div>
        </motion.div>

        {/* ICD-10 Codes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center">
              <ClipboardList size={24} className="text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">ICD-10 Codes</h3>
              <p className="text-sm text-gray-600">{selectedICDCodes.length} code(s) selected</p>
            </div>
          </div>
          <div className="space-y-2">
            {selectedICDCodes.map((code) => (
              <div key={code.code} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <span className="px-3 py-1 bg-gray-900 text-white text-sm font-mono rounded-lg">
                  {code.code}
                </span>
                <p className="flex-1 text-gray-900">{code.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Treatments */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
              <FileText size={24} className="text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">Treatment Protocols</h3>
              <p className="text-sm text-gray-600">
                {(selectedTreatments.diagnostic?.length || 0) + (selectedTreatments.ongoing?.length || 0)} procedure(s) selected
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Diagnostic */}
            <div>
              <p className="text-sm font-medium text-blue-700 mb-2">Diagnostic Procedures</p>
              <div className="space-y-2">
                {selectedTreatments.diagnostic?.map((t: any) => (
                  <div key={t.code} className="p-2 bg-blue-50 rounded-lg text-sm">
                    <p className="font-medium text-gray-900">{t.description}</p>
                    <p className="text-gray-600 font-mono text-xs">{t.code}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Ongoing */}
            <div>
              <p className="text-sm font-medium text-green-700 mb-2">Ongoing Management</p>
              <div className="space-y-2">
                {selectedTreatments.ongoing?.map((t: any) => (
                  <div key={t.code} className="p-2 bg-green-50 rounded-lg text-sm">
                    <p className="font-medium text-gray-900">{t.description}</p>
                    <p className="text-gray-600 font-mono text-xs">{t.code}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Evidence */}
        {evidenceFiles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
                📎
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-lg">Supporting Evidence</h3>
                <p className="text-sm text-gray-600">{evidenceFiles.length} file(s) attached</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {evidenceFiles.map((file) => (
                <div key={file.id} className="p-2 bg-gray-50 rounded-lg text-sm">
                  <p className="font-medium text-gray-900 truncate">{file.name}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Medicines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
              <Pill size={24} className="text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">Selected Medicines</h3>
              <p className="text-sm text-gray-600">{selectedMedicines.length} medicine(s) prescribed</p>
            </div>
          </div>

          <div className="space-y-3">
            {selectedMedicines.map((med) => (
              <div key={med.id} className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-medium text-gray-900">{med.name}</p>
                    <p className="text-sm text-gray-600">{med.activeIngredient}</p>
                    <p className="text-xs text-gray-500">{med.class}</p>
                  </div>
                  {med.motivation && (
                    <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded">
                      Motivated
                    </span>
                  )}
                </div>
                {med.motivation && (
                  <div className="mt-2 p-2 bg-white rounded text-sm text-gray-700">
                    <p className="text-xs text-gray-500 mb-1">Motivation:</p>
                    <p>{med.motivation}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Action Buttons */}
      <div className="mt-8 flex gap-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-all duration-200"
        >
          <ChevronLeft size={20} />
          <span>Back</span>
        </button>
        
        <button
          onClick={handleSaveCase}
          disabled={isSaving || saveSuccess}
          className="flex items-center gap-2 px-8 py-3 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white rounded-xl font-medium transition-all duration-200"
        >
          {isSaving ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <Save size={20} />
              </motion.div>
              <span>Saving...</span>
            </>
          ) : saveSuccess ? (
            <>
              <Check size={20} />
              <span>Saved!</span>
            </>
          ) : (
            <>
              <Save size={20} />
              <span>Save Case</span>
            </>
          )}
        </button>
        
        <button
          onClick={handleExportPDF}
          className="flex items-center gap-2 px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-medium transition-all duration-200"
        >
          <Download size={20} />
          <span>Export PDF</span>
        </button>

        <button
          onClick={onNewCase}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-medium transition-all duration-200"
        >
          <span>New Case</span>
        </button>
      </div>
    </motion.div>
  );
}

import { useState } from 'react';

