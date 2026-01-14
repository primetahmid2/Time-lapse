
import React, { useState } from 'react';
import ImageUploader from './components/ImageUploader';
import { generateTimelessImage } from './services/gemini';
import { ImageState, InteractionType } from './types';

const MOMENTS = [
  { id: InteractionType.HUGGING, label: 'Warm Hug', icon: 'fa-heart' },
  { id: InteractionType.WALKING, label: 'Holding Hands', icon: 'fa-walking' },
  { id: InteractionType.BENCH, label: 'Park Bench', icon: 'fa-chair' },
  { id: InteractionType.ALBUM, label: 'Photo Album', icon: 'fa-book-open' },
  { id: InteractionType.TEACHING, label: 'Learning', icon: 'fa-paper-plane' },
  { id: InteractionType.SUNSET, label: 'The Future', icon: 'fa-sun' },
];

const App: React.FC = () => {
  const [childImage, setChildImage] = useState<ImageState>({ file: null, preview: null, base64: null });
  const [adultImage, setAdultImage] = useState<ImageState>({ file: null, preview: null, base64: null });
  const [interaction, setInteraction] = useState<InteractionType>(InteractionType.HUGGING);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!childImage.base64 || !adultImage.base64) {
      setError("Please upload both photos first.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const imageUrl = await generateTimelessImage(childImage.base64, adultImage.base64, interaction);
      setResult(imageUrl);
    } catch (err: any) {
      console.error(err);
      setError("Failed to generate the image. Please try again with different photos.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (result) {
      const link = document.createElement('a');
      link.href = result;
      link.download = `timeless-connection-${Date.now()}.png`;
      link.click();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-blue-500/30">
      {/* Header */}
      <header className="pt-10 pb-6 px-4 text-center">
        <div className="inline-block px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-bold tracking-widest uppercase mb-4 animate-pulse">
          AI Memory Reimagined
        </div>
        <h1 className="text-4xl md:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-br from-white via-blue-200 to-slate-500 mb-4">
          Timeless Connection
        </h1>
        <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base px-4">
          What would you say to your younger self? Choose a moment and see the encounter come to life.
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900/40 backdrop-blur-xl p-5 md:p-8 rounded-[2.5rem] border border-slate-800/50 shadow-2xl">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-sm">1</span>
                Upload Your Memories
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                <ImageUploader 
                  label="Childhood Self" 
                  image={childImage} 
                  setImage={setChildImage}
                  icon="fa-child-reaching"
                />
                <ImageUploader 
                  label="Adult Self" 
                  image={adultImage} 
                  setImage={setAdultImage}
                  icon="fa-user-tie"
                />
              </div>

              <div className="mt-10 space-y-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-sm">2</span>
                  Select the Moment
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {MOMENTS.map((moment) => (
                    <button
                      key={moment.id}
                      onClick={() => setInteraction(moment.id)}
                      className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all gap-2 text-center group ${
                        interaction === moment.id 
                        ? 'bg-blue-600/20 border-blue-500 text-blue-300 shadow-[0_0_15px_rgba(59,130,246,0.2)]' 
                        : 'bg-slate-800/40 border-slate-700/50 hover:border-slate-600 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <i className={`fas ${moment.icon} text-xl transition-transform group-hover:scale-110`}></i>
                      <span className="text-xs font-semibold">{moment.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <div className="mt-6 p-4 bg-red-950/30 border border-red-900/50 text-red-400 rounded-2xl text-xs flex items-center gap-3 animate-shake">
                  <i className="fas fa-circle-exclamation text-lg"></i>
                  {error}
                </div>
              )}

              <button
                onClick={handleGenerate}
                disabled={loading || !childImage.base64 || !adultImage.base64}
                className={`mt-8 w-full py-5 rounded-2xl text-lg font-black transition-all transform hover:-translate-y-1 active:scale-[0.98] ${
                  loading 
                  ? 'bg-slate-800 text-slate-500 cursor-wait' 
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-xl shadow-blue-900/20'
                }`}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-3">
                    <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Creating Vision...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <i className="fas fa-wand-magic-sparkles"></i>
                    Generate Image
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Display Column */}
          <div className="lg:col-span-7 h-full">
            <div className="sticky top-8 bg-slate-900/40 backdrop-blur-xl rounded-[2.5rem] border border-slate-800/50 shadow-2xl p-4 md:p-8 min-h-[500px] flex flex-col items-center justify-center overflow-hidden">
              {result ? (
                <div className="w-full flex flex-col items-center animate-in fade-in zoom-in duration-1000">
                  <div className="relative group w-full max-w-2xl">
                    <img 
                      src={result} 
                      alt="The Timeless Encounter" 
                      className="w-full rounded-3xl shadow-2xl transition-all duration-700 group-hover:scale-[1.01]" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-3xl flex flex-col items-center justify-end pb-8">
                      <div className="flex gap-4">
                        <button 
                          onClick={handleDownload}
                          className="bg-white text-slate-950 px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-blue-50 transition-colors shadow-xl transform hover:scale-105 active:scale-95"
                        >
                          <i className="fas fa-download"></i> Download Photo
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-10 text-center max-w-lg">
                    <div className="h-px w-12 bg-blue-500/30 mx-auto mb-6"></div>
                    <p className="text-xl md:text-2xl font-serif italic text-slate-300 leading-relaxed px-4">
                      "Meeting yourself across the river of time is the ultimate homecoming."
                    </p>
                    <button 
                      onClick={() => {
                        setResult(null);
                        setChildImage({ file: null, preview: null, base64: null });
                        setAdultImage({ file: null, preview: null, base64: null });
                      }}
                      className="mt-8 text-blue-400 hover:text-blue-300 transition-colors flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] font-black mx-auto"
                    >
                      <i className="fas fa-rotate-left"></i> Start New Journey
                    </button>
                  </div>
                </div>
              ) : loading ? (
                <div className="text-center space-y-8 animate-in fade-in duration-500">
                  <div className="relative">
                    <div className="w-32 h-32 border-8 border-blue-500/10 border-t-blue-500 rounded-full animate-spin mx-auto"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl text-blue-400">
                      <i className="fas fa-brain animate-pulse"></i>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-3xl font-black text-white">Synthesizing Time</h3>
                    <p className="text-slate-400 text-sm max-w-xs mx-auto">Our neural networks are aligning features across decades to bridge your past and present...</p>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-8 text-slate-600 py-20 px-4">
                  <div className="relative flex justify-center">
                    <i className="fas fa-images text-[12rem] opacity-5"></i>
                    <div className="absolute inset-0 flex items-center justify-center">
                       <div className="w-24 h-24 rounded-full border border-dashed border-slate-700/50 flex items-center justify-center">
                         <i className="fas fa-plus text-slate-700"></i>
                       </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-slate-400">Waiting for Your Story</h3>
                    <p className="text-slate-500 text-sm max-w-xs mx-auto leading-relaxed">
                      Upload your childhood and adult photos on the left to witness an impossible meeting.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="py-16 px-4 border-t border-slate-900 bg-slate-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <h2 className="text-2xl font-black italic tracking-tighter">TIMELESS CONNECTION</h2>
            <p className="text-slate-500 text-xs text-center md:text-left">A cool app by Tahmid</p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-6">
            <div className="flex gap-6 text-slate-400 text-lg">
              <a href="#" className="hover:text-blue-400 transition-colors"><i className="fab fa-instagram"></i></a>
              <a href="#" className="hover:text-blue-300 transition-colors"><i className="fab fa-twitter"></i></a>
              <a href="#" className="hover:text-white transition-colors"><i className="fab fa-github"></i></a>
            </div>
            <p className="text-slate-600 text-[10px] uppercase tracking-widest font-bold">
              © 2026 Tahmid
            </p>
          </div>
        </div>
      </footer>

      {/* Custom Styles for extra polish */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        .animate-shake {
          animation: shake 0.4s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default App;
