/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Printer } from 'lucide-react';
import TheoryQuestions from './components/TheoryQuestions';
import MathQuestions from './components/MathQuestions';

export default function App() {
  return (
    <div className="min-h-screen py-8 flex flex-col items-center gap-8">
      {/* Print Button - Hidden when printing */}
      <div className="no-print mb-4 flex gap-4 sticky top-4 z-10">
        <button 
          onClick={() => window.print()} 
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 transition-all font-bold text-lg"
        >
          <Printer size={24} />
          طباعة الأسئلة (PDF)
        </button>
      </div>
      
      {/* Page 1: Theory */}
      <div className="a4-page bg-white w-[210mm] min-h-[297mm] p-[20mm] shadow-2xl relative rounded-sm">
        <TheoryQuestions />
      </div>

      {/* Page 2: Math */}
      <div className="a4-page bg-white w-[210mm] min-h-[297mm] p-[20mm] shadow-2xl relative rounded-sm">
        <MathQuestions />
      </div>
    </div>
  );
}
