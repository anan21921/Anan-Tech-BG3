import React from 'react';
import { ProcessOptions, ProcessingStatus } from '../types';
import { Button } from './Button';
import { BACKGROUND_COLORS, DRESS_OPTIONS } from '../constants';

interface ToolsPanelProps {
  onProcess: (options: ProcessOptions) => void;
  status: ProcessingStatus;
}

export const ToolsPanel: React.FC<ToolsPanelProps> = ({ onProcess, status }) => {
  const isProcessing = status === ProcessingStatus.PROCESSING;

  return (
    <div className="space-y-8 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-full overflow-y-auto">
      
      {/* Background Section */}
      <section>
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">১</span>
          ব্যাকগ্রাউন্ড পরিবর্তন
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {BACKGROUND_COLORS.map((bg) => (
            <button
              key={bg.name}
              onClick={() => onProcess({ type: 'BACKGROUND', color: bg.name })}
              disabled={isProcessing}
              className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all text-left group"
            >
              <span 
                className="w-8 h-8 rounded-full border border-slate-300 shadow-sm" 
                style={{ backgroundColor: bg.hex }}
              />
              <span className="text-sm font-medium text-slate-700 group-hover:text-green-700">{bg.name}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="h-px bg-slate-100" />

      {/* Face Enhance Section */}
      <section>
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
           <span className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-sm">২</span>
           ফেইস ও লাইট ঠিক করুন
        </h3>
        <p className="text-sm text-slate-500 mb-4">
          চেহারার দাগ দূর করা, উজ্জ্বলতা বৃদ্ধি এবং প্রফেশনাল লাইটিং এর জন্য ব্যবহার করুন।
        </p>
        <Button 
          variant="secondary" 
          className="w-full justify-start text-left"
          onClick={() => onProcess({ type: 'FACE' })}
          disabled={isProcessing}
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
          }
        >
          অটো ফেইস ও লাইট ফিক্স
        </Button>
      </section>

      <div className="h-px bg-slate-100" />

      {/* Dress Change Section */}
      <section>
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-sm">৩</span>
          ড্রেস পরিবর্তন
        </h3>
        <div className="space-y-3">
          {DRESS_OPTIONS.map((dress) => (
            <button
              key={dress.id}
              onClick={() => onProcess({ type: 'DRESS', promptDetails: dress.prompt })}
              disabled={isProcessing}
              className="w-full flex items-center justify-between p-3 border border-slate-200 rounded-xl hover:border-orange-500 hover:bg-orange-50 transition-all group"
            >
              <span className="text-sm font-medium text-slate-700 group-hover:text-orange-700">{dress.label}</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400 group-hover:text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          ))}
        </div>
      </section>

    </div>
  );
};