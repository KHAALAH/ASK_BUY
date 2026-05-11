import React, { useState, useEffect } from 'react';

interface VoiceAssistantProps {
  onTranscription: (text: string) => void;
  isPredicting: boolean;
}

export const VoiceAssistant: React.FC<VoiceAssistantProps> = ({ onTranscription, isPredicting }) => {
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'en-GB';

      rec.onstart = () => setIsListening(true);
      rec.onend = () => setIsListening(false);
      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        onTranscription(transcript);
      };

      setRecognition(rec);
      
      return () => {
        rec.onstart = null;
        rec.onend = null;
        rec.onresult = null;
        try { rec.stop(); } catch(e) {}
      };
    }
  }, [onTranscription]);

  const toggleListening = () => {
    if (isListening) {
      recognition?.stop();
    } else {
      recognition?.start();
    }
  };

  if (!recognition) return null;

  return (
    <div className="relative">
      <button
        onClick={toggleListening}
        disabled={isPredicting}
        className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 shadow-lg ${
          isListening 
            ? 'bg-red-500 text-white scale-110 shadow-red-500/40' 
            : 'bg-surface-container-high text-on-surface-variant hover:bg-primary/10 hover:text-primary'
        }`}
      >
        <span className="material-symbols-outlined font-bold text-2xl">
          {isListening ? 'mic' : 'mic_none'}
        </span>
        
        {isListening && (
          <div className="absolute inset-0 rounded-full animate-ping bg-red-500 opacity-20"></div>
        )}
      </button>
      
      {isListening && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 bg-on-surface text-white px-6 py-3 rounded-2xl whitespace-nowrap text-xs font-black uppercase tracking-widest animate-in fade-in slide-in-from-bottom-4">
          <span className="flex items-center gap-3">
             <div className="flex gap-1">
                <div className="w-1 h-3 bg-primary animate-bounce"></div>
                <div className="w-1 h-5 bg-primary animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1 h-2 bg-primary animate-bounce [animation-delay:0.4s]"></div>
             </div>
             Listening for input...
          </span>
        </div>
      )}
    </div>
  );
};
