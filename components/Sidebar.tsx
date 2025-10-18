'use client';

import { motion } from 'framer-motion';
import { 
  MessageSquare, 
  Sun, 
  User, 
  ExternalLink, 
  LogOut,
  FileText,
  PlusCircle
} from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  onNewCase: () => void;
  onViewCases: () => void;
}

export default function Sidebar({ onNewCase, onViewCases }: SidebarProps) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const menuItems = [
    { icon: MessageSquare, label: 'Clear conversations', action: () => {} },
    { 
      icon: Sun, 
      label: isDarkMode ? 'Light mode' : 'Dark mode', 
      action: () => setIsDarkMode(!isDarkMode) 
    },
    { icon: User, label: 'My account', action: () => {} },
    { icon: ExternalLink, label: 'Updates & FAQ', action: () => {} },
    { icon: LogOut, label: 'Log out', action: () => {} },
  ];

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-[282px] h-screen bg-gradient-to-b from-gray-50 to-gray-100 border-r border-gray-200 flex flex-col"
    >
      {/* Logo Section */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <path d="M12 4 L12 20 M4 12 L20 12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <h2 className="font-bold text-xl gradient-text font-instrument">SaluLink</h2>
            <p className="text-xs text-gray-500">Chronic Care</p>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="space-y-2">
          <button
            onClick={onNewCase}
            className="w-full flex items-center gap-2 px-4 py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <PlusCircle size={20} />
            <span className="font-medium">New Case</span>
          </button>
          <button
            onClick={onViewCases}
            className="w-full flex items-center gap-2 px-4 py-3 bg-white hover:bg-gray-50 text-gray-900 rounded-xl transition-all duration-200 border border-gray-200"
          >
            <FileText size={20} />
            <span className="font-medium">View Cases</span>
          </button>
        </div>
      </div>

      {/* Menu Items */}
      <div className="flex-1 py-6 overflow-y-auto">
        <div className="space-y-1 px-4">
          {menuItems.map((item, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              onClick={item.action}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/60 transition-all duration-200 text-left group"
            >
              <item.icon 
                size={20} 
                className="text-gray-600 group-hover:text-purple-600 transition-colors" 
              />
              <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                {item.label}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <div className="text-xs text-gray-500 text-center">
          <p>Powered by <span className="font-semibold text-purple-600">Authi 1.0</span></p>
          <p className="mt-1">© 2025 SaluLink</p>
        </div>
      </div>
    </motion.div>
  );
}

