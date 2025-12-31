import React, { useState, useRef } from 'react';
import { Header } from './components/Header';
import { Button } from './components/Button';
import { ToolsPanel } from './components/ToolsPanel';
import { editImageWithGemini } from './services/geminiService';
import { ProcessOptions, ProcessingStatus } from './types';
import { downloadCroppedImage } from './utils/imageUtils';
import { PASSPORT_SIZES } from './constants';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [status, setStatus] = useState<ProcessingStatus>(ProcessingStatus.IDLE);
  const [error, setError] = useState<string | null>(null);
  const [downloadMenuOpen, setDownloadMenuOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError("ফাইলের সাইজ ৫ মেগাবাইটের কম হতে হবে।");
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setOriginalImage(result);
        setCurrentImage(result);
        setStatus(ProcessingStatus.IDLE);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProcess = async (options: ProcessOptions) => {
    if (!currentImage) return;

    setStatus(ProcessingStatus.PROCESSING);
    setError(null);

    let prompt = "";
    
    // Construct Prompt based on Bengali Request logic but in English for the AI
    if (options.type === 'BACKGROUND') {
      prompt = `Remove the background and replace it with a clean, solid ${options.color} background. Keep the person photorealistic, sharply focused, and do not change the person's size significantly. Ensure edges are smooth.`;
    } else if (options.type === 'FACE') {
      prompt = `Professional passport photo retouching. Fix lighting to be balanced studio lighting. Smooth the skin slightly but keep natural texture. Sharpen facial features. Remove shadows from the face. High quality, photorealistic.`;
    } else if (options.type === 'DRESS') {
      prompt = `Change the person's clothing to ${options.promptDetails}. Keep the neck and head exactly the same. Ensure the new clothing fits naturally and looks like a professional passport photo.`;
    }

    try {
      const newImage = await editImageWithGemini(currentImage, prompt);
      setCurrentImage(newImage);
      setStatus(ProcessingStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError("দুঃখিত, ছবিটি প্রসেস করা সম্ভব হয়নি। দয়া করে আবার চেষ্টা করুন।");
      setStatus(ProcessingStatus.ERROR);
    }
  };

  const handleReset = () => {
    setCurrentImage(originalImage);
    setStatus(ProcessingStatus.IDLE);
  };

  const handleDownload = (width: number, height: number, name: string) => {
    if (currentImage) {
      downloadCroppedImage(currentImage, width, height, `passport_photo_${name}.jpg`);
      setDownloadMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!originalImage ? (
          // Upload View
          <div className="max-w-xl mx-auto mt-20 text-center">
            <div className="bg-white rounded-3xl p-10 shadow-xl border border-slate-100">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-slate-800 mb-4">আপনার ছবি আপলোড করুন</h2>
              <p className="text-slate-500 mb-8 leading-relaxed">
                পাসপোর্ট সাইজের ছবি তৈরির জন্য একটি ভালো মানের ছবি সিলেক্ট করুন। 
                আমরা এআই ব্যবহার করে ব্যাকগ্রাউন্ড এবং লাইটিং ঠিক করে দিব।
              </p>
              
              <input 
                type="file" 
                accept="image/*" 
                ref={fileInputRef} 
                className="hidden" 
                onChange={handleFileChange}
              />
              <Button 
                onClick={() => fileInputRef.current?.click()}
                className="w-full sm:w-auto px-8 py-3 text-lg"
              >
                ছবি সিলেক্ট করুন
              </Button>
            </div>
          </div>
        ) : (
          // Editor View
          <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-140px)]">
            
            {/* Left Column: Preview */}
            <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 p-4 flex flex-col relative overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                 <h3 className="font-bold text-slate-700">প্রিভিউ</h3>
                 <div className="flex gap-2">
                    <Button variant="secondary" onClick={handleReset} disabled={status === ProcessingStatus.PROCESSING} className="text-xs">
                       অরিজিনাল ছবি
                    </Button>
                    <div className="relative">
                      <Button 
                        onClick={() => setDownloadMenuOpen(!downloadMenuOpen)}
                        disabled={status === ProcessingStatus.PROCESSING}
                      >
                        ডাউনলোড
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </Button>
                      
                      {downloadMenuOpen && (
                        <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-100 z-10 p-2">
                          <p className="text-xs font-semibold text-slate-400 px-3 py-2 uppercase">সাইজ সিলেক্ট করুন</p>
                          {PASSPORT_SIZES.map(size => (
                            <button
                              key={size.name}
                              onClick={() => handleDownload(size.widthMm, size.heightMm, size.name)}
                              className="w-full text-left px-3 py-3 hover:bg-slate-50 rounded-lg text-sm group"
                            >
                              <div className="font-medium text-slate-800 group-hover:text-green-700">{size.name}</div>
                              <div className="text-xs text-slate-500">{size.description}</div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                 </div>
              </div>

              <div className="flex-1 bg-slate-100 rounded-xl relative flex items-center justify-center overflow-hidden border border-slate-200 border-dashed">
                {currentImage && (
                  <img 
                    src={currentImage} 
                    alt="Current" 
                    className="max-h-full max-w-full object-contain shadow-lg"
                  />
                )}
                
                {status === ProcessingStatus.PROCESSING && (
                  <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center flex-col z-10">
                    <div className="w-16 h-16 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mb-4"></div>
                    <p className="text-slate-800 font-medium animate-pulse">AI ছবিটি প্রসেস করছে...</p>
                    <p className="text-slate-500 text-sm mt-2">দয়া করে অপেক্ষা করুন</p>
                  </div>
                )}
              </div>

              {error && (
                <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-lg text-sm flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {error}
                </div>
              )}
            </div>

            {/* Right Column: Controls */}
            <div className="w-full lg:w-96 flex-shrink-0">
               <ToolsPanel onProcess={handleProcess} status={status} />
            </div>

          </div>
        )}
      </main>
    </div>
  );
};

export default App;