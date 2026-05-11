import React from 'react';
import { ChevronLeft, BookOpen, Zap, Lightbulb, Mic, Image as ImageIcon, MessageSquare, ChevronRight } from 'lucide-react';

export const Dashboard: React.FC = () => {
  return (
    <div className="relative min-h-screen w-full bg-[#0a192f] text-white overflow-hidden font-sans">
      
      {/* Dynamic Ambient Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        {/* Top Left Teal */}
        <div className="absolute -top-[10%] -left-[20%] w-[70vw] h-[70vw] bg-teal-600/30 rounded-full mix-blend-screen filter blur-[100px] opacity-80"></div>
        {/* Middle Right Red/Orange */}
        <div className="absolute top-[20%] -right-[30%] w-[80vw] h-[80vw] bg-red-600/40 rounded-full mix-blend-screen filter blur-[120px] opacity-80"></div>
        {/* Bottom Center Deep Blue/Purple */}
        <div className="absolute bottom-[-10%] left-[10%] w-[80vw] h-[60vw] bg-purple-900/40 rounded-full mix-blend-screen filter blur-[100px] opacity-60"></div>
      </div>

      <main className="relative z-10 w-full max-w-md mx-auto h-screen flex flex-col p-6 overflow-y-auto overflow-x-hidden scrollbar-hide">
         
         {/* HEADER */}
         <header className="flex justify-between items-center mt-4 mb-8">
            <button className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all shadow-[0_4px_30px_rgba(0,0,0,0.1)] active:scale-95">
               <ChevronLeft size={24} className="text-white/80" />
            </button>
            <div className="w-12 h-12 rounded-full overflow-hidden border border-white/20 shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
               <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&q=80" alt="Avatar" className="w-full h-full object-cover" />
            </div>
         </header>

         {/* GREETING */}
         <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h2 className="text-3xl font-light italic text-white/90 mb-1 tracking-wide">Hello, Orest</h2>
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight tracking-tight">
               What are we going <br /> to do today?
            </h1>
         </div>

         {/* HORIZONTAL CAROUSEL CARDS */}
         <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-hide -mx-6 px-6 snap-x snap-mandatory animate-in fade-in slide-in-from-right-8 duration-700 delay-150 fill-mode-both">
            
            {/* Card 1 */}
            <div className="min-w-[180px] w-[180px] h-[220px] rounded-[32px] bg-gradient-to-br from-white/10 to-transparent backdrop-blur-xl border border-white/20 p-6 flex flex-col shadow-[0_8px_32px_rgba(0,0,0,0.1)] snap-start group hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(20,184,166,0.3)] transition-all cursor-pointer">
               <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mb-auto border border-white/10">
                  <BookOpen size={18} className="text-teal-100" />
               </div>
               <p className="text-base font-medium leading-snug">Learn a foreign language for any purpose</p>
            </div>

            {/* Card 2 */}
            <div className="min-w-[180px] w-[180px] h-[220px] rounded-[32px] bg-gradient-to-br from-red-500/40 via-orange-500/20 to-transparent backdrop-blur-xl border border-white/20 p-6 flex flex-col shadow-[0_8px_32px_rgba(0,0,0,0.1)] snap-start group hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(239,68,68,0.3)] transition-all cursor-pointer relative overflow-hidden">
               <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mb-auto border border-white/30 relative z-10">
                  <Zap size={18} className="text-white" />
               </div>
               <p className="text-base font-medium leading-snug relative z-10">Roleplay your next job interview</p>
            </div>

            {/* Card 3 */}
            <div className="min-w-[180px] w-[180px] h-[220px] rounded-[32px] bg-gradient-to-br from-amber-500/40 to-orange-600/10 backdrop-blur-xl border border-white/20 p-6 flex flex-col shadow-[0_8px_32px_rgba(0,0,0,0.1)] snap-start group hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(245,158,11,0.3)] transition-all cursor-pointer">
               <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mb-auto border border-white/30">
                  <Lightbulb size={18} className="text-amber-100" />
               </div>
               <p className="text-base font-medium leading-snug">Come up with product ideas</p>
            </div>

         </div>

         {/* NEXT FUNCTIONS */}
         <div className="mt-4 flex-grow flex flex-col mb-24 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300 fill-mode-both">
            <div className="flex justify-between items-center mb-6">
               <h3 className="text-xl font-medium tracking-wide text-white/90">Next Functions</h3>
               <button className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/20 transition-all">
                  <ChevronRight size={18} className="text-white/60" />
               </button>
            </div>

            <div className="flex flex-col items-center gap-3 w-full">
               {/* Faded Top Button */}
               <button className="w-3/4 py-3.5 rounded-full bg-white/5 border border-white/10 text-white/40 flex items-center justify-center gap-3 backdrop-blur-sm scale-95 opacity-50 cursor-not-allowed">
                  <Mic size={18} />
                  <span className="font-medium">Voice the task</span>
               </button>
               
               {/* Faded Mid Button */}
               <button className="w-[85%] py-4 rounded-full bg-white/5 border border-white/10 text-white/50 flex items-center justify-center gap-3 backdrop-blur-md scale-[0.98] opacity-70 cursor-not-allowed">
                  <span className="w-5 h-5 rounded-full border border-white/50 flex items-center justify-center text-[10px]">A</span>
                  <span className="font-medium">Automate the voice</span>
               </button>

               {/* MAIN ACTIVE BUTTON */}
               <button className="relative w-full py-5 rounded-full bg-gradient-to-r from-purple-600/40 via-fuchsia-600/30 to-rose-600/20 border border-white/20 text-white flex items-center justify-center gap-3 backdrop-blur-xl shadow-[0_0_40px_rgba(168,85,247,0.3)] hover:shadow-[0_0_50px_rgba(168,85,247,0.5)] hover:scale-[1.02] transition-all group z-10 overflow-hidden cursor-pointer">
                  <div className="absolute inset-0 bg-white/5 group-hover:bg-transparent transition-all"></div>
                  <Mic size={20} className="relative z-10" />
                  <span className="font-semibold text-lg relative z-10 tracking-wide">Make my voice speech</span>
               </button>

               {/* Faded Bottom Buttons */}
               <button className="w-[85%] py-4 rounded-full bg-white/5 border border-white/10 text-white/40 flex items-center justify-center gap-3 backdrop-blur-md scale-[0.98] opacity-70 mt-1 cursor-not-allowed">
                  <ImageIcon size={18} />
                  <span className="font-medium">Make a picture</span>
               </button>

               <button className="w-3/4 py-3.5 rounded-full bg-white/5 border border-white/10 text-white/30 flex items-center justify-center gap-3 backdrop-blur-sm scale-95 opacity-50 cursor-not-allowed">
                  <BookOpen size={18} />
                  <span className="font-medium">Teach me</span>
               </button>
            </div>
         </div>

      </main>

      {/* BOTTOM ACTION BAR */}
      <footer className="fixed bottom-0 left-0 w-full z-50 pointer-events-none pb-6 px-4 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-500 fill-mode-both">
         <div className="max-w-md mx-auto flex justify-center gap-3 pointer-events-auto">
            
            <button className="flex-1 max-w-[120px] py-4 rounded-[30px] bg-gradient-to-t from-white/10 to-transparent border border-white/20 backdrop-blur-xl flex flex-col items-center justify-center gap-2 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all active:scale-95 shadow-lg group">
               <Mic size={22} className="text-white/80 group-hover:text-white transition-colors" />
               <span className="text-[10px] font-medium text-white/70 tracking-wider">Voice Message</span>
            </button>
            
            <button className="flex-1 max-w-[120px] py-4 rounded-[30px] bg-gradient-to-t from-white/10 to-transparent border border-white/20 backdrop-blur-xl flex flex-col items-center justify-center gap-2 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all active:scale-95 shadow-lg group">
               <ImageIcon size={22} className="text-white/80 group-hover:text-white transition-colors" />
               <span className="text-[10px] font-medium text-white/70 tracking-wider">Image</span>
            </button>
            
            <button className="flex-1 max-w-[120px] py-4 rounded-[30px] bg-gradient-to-t from-teal-500/20 to-transparent border border-teal-500/30 backdrop-blur-xl flex flex-col items-center justify-center gap-2 hover:bg-teal-500/20 hover:shadow-[0_0_20px_rgba(20,184,166,0.3)] transition-all active:scale-95 shadow-[0_0_15px_rgba(20,184,166,0.2)] group">
               <MessageSquare size={22} className="text-teal-100" />
               <span className="text-[10px] font-medium text-teal-100 tracking-wider">Text Message</span>
            </button>

         </div>
      </footer>

    </div>
  );
};
