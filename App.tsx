import React, { useState, useRef } from 'react';
import { Upload, Sparkles, Image as ImageIcon, X } from 'lucide-react';
import { SCENARIO_OPTIONS } from './constants';
import { ScenarioType, GeneratedImage } from './types';
import { generateStickerScenario } from './services/geminiService';
import { Button } from './components/Button';
import { ResultCard } from './components/ResultCard';

const App: React.FC = () => {
  // State
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedScenario, setSelectedScenario] = useState<ScenarioType>(ScenarioType.LAPTOP);
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [results, setResults] = useState<GeneratedImage[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handlers
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Please upload a valid image file.');
        return;
      }
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setError(null);
    }
  };

  const handleClearFile = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleGenerate = async () => {
    if (!selectedFile) {
      setError("Please upload a sticker reference image first.");
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const generatedBase64 = await generateStickerScenario(selectedFile, selectedScenario, customPrompt);
      
      const newImage: GeneratedImage = {
        id: Date.now().toString(),
        url: generatedBase64,
        scenario: selectedScenario,
        promptUsed: customPrompt || "Standard generation",
        createdAt: Date.now()
      };

      setResults(prev => [newImage, ...prev]);
    } catch (err: any) {
      setError(err.message || "Failed to generate image. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <Sparkles size={20} />
            </div>
            <h1 className="text-xl font-bold text-slate-900">StickerMockup AI</h1>
          </div>
          <div className="text-sm text-slate-500 hidden sm:block">
            Powered by Gemini 2.5 Flash Image
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Controls */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* 1. Upload Section */}
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <span className="bg-indigo-100 text-indigo-700 w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
                Upload Stickers
              </h2>
              
              {!selectedFile ? (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-indigo-500 hover:bg-slate-50 transition-colors"
                >
                  <Upload className="text-slate-400 mb-3" size={32} />
                  <p className="text-sm font-medium text-slate-700">Click to upload sticker sheet</p>
                  <p className="text-xs text-slate-500 mt-1">PNG or JPG suggested</p>
                </div>
              ) : (
                <div className="relative rounded-xl overflow-hidden border border-slate-200 group">
                  <img src={previewUrl!} alt="Preview" className="w-full h-48 object-contain bg-slate-50" />
                  <button 
                    onClick={handleClearFile}
                    className="absolute top-2 right-2 p-1.5 bg-white/90 backdrop-blur rounded-full text-slate-600 hover:text-red-600 shadow-sm"
                  >
                    <X size={16} />
                  </button>
                  <div className="absolute bottom-0 inset-x-0 bg-white/90 backdrop-blur p-2 text-xs text-center font-medium truncate">
                    {selectedFile.name}
                  </div>
                </div>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*"
                onChange={handleFileChange}
              />
            </section>

            {/* 2. Scenario Selection */}
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <span className="bg-indigo-100 text-indigo-700 w-6 h-6 rounded-full flex items-center justify-center text-xs">2</span>
                Choose Scenario
              </h2>
              
              <div className="grid grid-cols-2 gap-3">
                {SCENARIO_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const isSelected = selectedScenario === option.id;
                  return (
                    <button
                      key={option.id}
                      onClick={() => setSelectedScenario(option.id)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        isSelected 
                          ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600' 
                          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <Icon className={`mb-2 ${isSelected ? 'text-indigo-600' : 'text-slate-500'}`} size={24} />
                      <div className={`text-sm font-medium ${isSelected ? 'text-indigo-900' : 'text-slate-700'}`}>
                        {option.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 3. Custom Prompt */}
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <span className="bg-indigo-100 text-indigo-700 w-6 h-6 rounded-full flex items-center justify-center text-xs">3</span>
                Customize Details
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">
                    Describe arrangement, colors, or lighting
                  </label>
                  <textarea
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    placeholder="e.g., Make it look like a messy student desk, bright daylight..."
                    className="w-full rounded-lg border-slate-200 text-sm focus:border-indigo-500 focus:ring-indigo-500 min-h-[100px] resize-y p-3"
                  />
                </div>

                {error && (
                  <div className="p-3 bg-red-50 text-red-700 text-sm rounded-lg border border-red-100">
                    {error}
                  </div>
                )}

                <Button 
                  onClick={handleGenerate} 
                  isLoading={isGenerating} 
                  disabled={!selectedFile}
                  className="w-full"
                >
                  Generate Scenario
                </Button>
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN: Results */}
          <div className="lg:col-span-8">
            <section>
               <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <ImageIcon size={24} className="text-slate-400" />
                Generated Mockups
              </h2>

              {results.length === 0 ? (
                <div className="bg-white rounded-3xl border-2 border-dashed border-slate-200 p-12 text-center h-[500px] flex flex-col items-center justify-center text-slate-400">
                  <div className="bg-slate-50 p-4 rounded-full mb-4">
                    <Sparkles size={32} className="text-slate-300" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-600 mb-1">No mockups yet</h3>
                  <p className="max-w-xs mx-auto">Upload your stickers and select a scenario to start generating professional product shots.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Latest Result First */}
                  {results.map((img) => (
                    <ResultCard key={img.id} image={img} />
                  ))}
                </div>
              )}
            </section>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
