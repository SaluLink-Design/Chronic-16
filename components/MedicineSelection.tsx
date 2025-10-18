'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Search, AlertCircle, Check, FileText } from 'lucide-react';
import { parseMedicineData } from '@/utils/dataParser';

interface MedicineSelectionProps {
  condition: string;
  category: string;
  onConfirm: (medicines: any[]) => void;
  onBack: () => void;
}

export default function MedicineSelection({ condition, category, onConfirm, onBack }: MedicineSelectionProps) {
  const [availableMedicines, setAvailableMedicines] = useState<any[]>([]);
  const [selectedMedicines, setSelectedMedicines] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPlan, setSelectedPlan] = useState<'core' | 'executive'>('executive');
  const [motivations, setMotivations] = useState<{ [key: string]: string }>({});
  const [showMotivation, setShowMotivation] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    const medicineData = parseMedicineData(condition, category);
    setAvailableMedicines(medicineData);
  }, [condition, category]);

  const toggleMedicine = (medicineId: string, isExcluded: boolean) => {
    if (selectedMedicines.includes(medicineId)) {
      setSelectedMedicines(selectedMedicines.filter(m => m !== medicineId));
      // Clear motivation if deselecting
      const newMotivations = { ...motivations };
      delete newMotivations[medicineId];
      setMotivations(newMotivations);
      const newShowMotivation = { ...showMotivation };
      delete newShowMotivation[medicineId];
      setShowMotivation(newShowMotivation);
    } else {
      setSelectedMedicines([...selectedMedicines, medicineId]);
      // Show motivation modal if excluded
      if (isExcluded) {
        setShowMotivation({ ...showMotivation, [medicineId]: true });
      }
    }
  };

  const filteredMedicines = availableMedicines.filter(medicine =>
    medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    medicine.activeIngredient.toLowerCase().includes(searchTerm.toLowerCase()) ||
    medicine.class.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const groupedMedicines = filteredMedicines.reduce((acc: any, medicine: any) => {
    if (!acc[medicine.class]) {
      acc[medicine.class] = [];
    }
    acc[medicine.class].push(medicine);
    return acc;
  }, {});

  const handleConfirm = () => {
    const medicines = availableMedicines
      .filter(m => selectedMedicines.includes(m.id))
      .map(m => ({
        ...m,
        motivation: motivations[m.id] || null,
      }));
    onConfirm(medicines);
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
            Step 4
          </span>
          <span>→</span>
          <span>Medicine Selection</span>
        </div>
        
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Select Medications
        </h2>
        <p className="text-gray-600">
          Choose appropriate medications for{' '}
          <span className="font-semibold text-purple-600">{condition}</span>
        </p>
      </div>

      {/* Plan Selection & Search */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Select Plan Type</h3>
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedPlan('core')}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  selectedPlan === 'core'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Core, Priority & Saver Plans
              </button>
              <button
                onClick={() => setSelectedPlan('executive')}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  selectedPlan === 'executive'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Executive & Comprehensive Plans
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search medicines..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Medicines List */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-6">
        <div className="max-h-[600px] overflow-y-auto">
          {Object.keys(groupedMedicines).map((medicineClass, classIndex) => (
            <div key={medicineClass} className="border-b border-gray-200 last:border-b-0">
              <div className="sticky top-0 bg-gradient-to-r from-purple-50 to-blue-50 px-6 py-3 border-b border-purple-200 z-10">
                <h4 className="font-semibold text-gray-900">{medicineClass}</h4>
                <p className="text-sm text-gray-600">
                  {groupedMedicines[medicineClass].length} medicine(s) available
                </p>
              </div>

              <div className="divide-y divide-gray-100">
                {groupedMedicines[medicineClass].map((medicine: any, index: number) => {
                  const isExcluded = medicine.excludedPlans?.includes(selectedPlan);
                  const isSelected = selectedMedicines.includes(medicine.id);

                  return (
                    <motion.div
                      key={medicine.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.02 }}
                      className={`p-4 hover:bg-gray-50 transition-all duration-200 ${
                        isSelected ? 'bg-purple-50' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h5 className="font-medium text-gray-900">{medicine.name}</h5>
                            {isExcluded && (
                              <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded flex items-center gap-1">
                                <AlertCircle size={12} />
                                Requires Motivation
                              </span>
                            )}
                            {isSelected && (
                              <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded flex items-center gap-1">
                                <Check size={12} />
                                Selected
                              </span>
                            )}
                          </div>
                          
                          <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-600 mb-2">
                            <p>
                              <span className="font-medium">Active Ingredient:</span>{' '}
                              {medicine.activeIngredient}
                            </p>
                            <p>
                              <span className="font-medium">CDA Amount:</span>{' '}
                              {selectedPlan === 'core' ? medicine.cdaCore : medicine.cdaExecutive}
                            </p>
                          </div>

                          {/* Motivation section */}
                          <AnimatePresence>
                            {isSelected && isExcluded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="mt-3 p-3 bg-orange-50 border border-orange-200 rounded-lg"
                              >
                                <div className="flex items-start gap-2 mb-2">
                                  <AlertCircle size={16} className="text-orange-600 mt-0.5" />
                                  <div className="flex-1">
                                    <p className="text-sm font-medium text-orange-900 mb-1">
                                      Motivation Required
                                    </p>
                                    <p className="text-xs text-orange-700 mb-2">
                                      This medicine is excluded from the selected plan. Please provide justification.
                                    </p>
                                    <textarea
                                      value={motivations[medicine.id] || ''}
                                      onChange={(e) =>
                                        setMotivations({ ...motivations, [medicine.id]: e.target.value })
                                      }
                                      placeholder="Explain why this patient requires this medicine or dosage..."
                                      className="w-full px-3 py-2 border border-orange-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                                      rows={3}
                                    />
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* Select Checkbox */}
                        <div className="ml-4">
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleMedicine(medicine.id, isExcluded)}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                          </label>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}

          {filteredMedicines.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <FileText size={48} className="mx-auto mb-4 text-gray-300" />
              <p>No medicines found</p>
            </div>
          )}
        </div>
      </div>

      {/* Selection Summary */}
      {selectedMedicines.length > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6"
        >
          <h4 className="font-semibold text-green-900 mb-2">
            {selectedMedicines.length} Medicine(s) Selected
          </h4>
          <div className="text-sm text-green-700">
            {selectedMedicines.filter(id => {
              const medicine = availableMedicines.find(m => m.id === id);
              return medicine?.excludedPlans?.includes(selectedPlan);
            }).length > 0 && (
              <p>
                ⚠️ {selectedMedicines.filter(id => {
                  const medicine = availableMedicines.find(m => m.id === id);
                  return medicine?.excludedPlans?.includes(selectedPlan);
                }).length} medicine(s) require motivation
              </p>
            )}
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
          disabled={selectedMedicines.length === 0}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white rounded-xl font-medium transition-all duration-200 disabled:cursor-not-allowed"
        >
          <span>Confirm Selection</span>
          <ChevronRight size={20} />
        </button>
      </div>
    </motion.div>
  );
}

