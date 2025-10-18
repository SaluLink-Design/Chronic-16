'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import AssessmentInterface from '@/components/AssessmentInterface';
import CasesModal from '@/components/CasesModal';
import { motion, AnimatePresence } from 'framer-motion';

export default function Dashboard() {
  const [showCasesModal, setShowCasesModal] = useState(false);
  const [currentCase, setCurrentCase] = useState<any>(null);

  const handleNewCase = () => {
    setCurrentCase(null);
  };

  const handleViewCases = () => {
    setShowCasesModal(true);
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
      <Sidebar onNewCase={handleNewCase} onViewCases={handleViewCases} />
      
      <main className="flex-1 overflow-hidden">
        <AssessmentInterface currentCase={currentCase} />
      </main>

      <AnimatePresence>
        {showCasesModal && (
          <CasesModal 
            onClose={() => setShowCasesModal(false)}
            onSelectCase={(caseData) => {
              setCurrentCase(caseData);
              setShowCasesModal(false);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

