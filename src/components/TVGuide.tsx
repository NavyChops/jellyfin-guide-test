import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Tv, Play, Info, Settings as SettingsIcon, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { Channel, Program, JellyfinItem } from '../types';
import { fetchJellyfinItems, generateSchedule } from '../services/jellyfinService';
import { enrichMetadata } from '../services/geminiService';

const HOUR_WIDTH = 300; // pixels per hour

export default function TVGuide() {
  const [channels, setChannels] = useState<Channel[]>([]);
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [enrichedData, setEnrichedData] = useState<{ summary: string, tags: string[] } | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [scrollX, setScrollX] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadData = async () => {
      const items = await fetchJellyfinItems();
      const schedule = generateSchedule(items);
      setChannels(schedule);
      setIsLoading(false);
    };
    loadData();

    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const handleProgramClick = async (program: Program) => {
    setSelectedProgram(program);
    setEnrichedData(null);
    // Enrich with Gemini
    const enriched = await enrichMetadata(program.title, program.description);
    setEnrichedData(enriched);
  };

  const getProgramWidth = (start: Date, end: Date) => {
    const durationMs = end.getTime() - start.getTime();
    const durationHours = durationMs / (1000 * 60 * 60);
    return durationHours * HOUR_WIDTH;
  };

  const getProgramOffset = (start: Date) => {
    const guideStart = new Date(currentTime);
    guideStart.setMinutes(0, 0, 0);
    const offsetMs = start.getTime() - guideStart.getTime();
    const offsetHours = offsetMs / (1000 * 60 * 60);
    return offsetHours * HOUR_WIDTH;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#0a0502] text-white">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Tv size={48} className="text-[#ff4e00]" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0502] text-[#e0d8d0] font-sans selection:bg-[#ff4e00] selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0a0502]/80 backdrop-blur-md border-bottom border-[#ff4e00]/20 p-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#ff4e00] rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(255,78,0,0.4)]">
            <Tv className="text-white" size={24} />
          </div>
          <h1 className="text-2xl font-light tracking-tight">Jellyfin <span className="text-[#ff4e00] font-medium">Guide</span></h1>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-sm font-mono opacity-60">
            {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
          <button className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <SettingsIcon size={20} />
          </button>
        </div>
      </header>

      {/* Guide Grid */}
      <main className="relative overflow-hidden">
        {/* Time Header */}
        <div className="flex ml-48 border-b border-white/10 bg-[#0a0502]">
          {Array.from({ length: 12 }).map((_, i) => {
            const time = new Date(currentTime);
            time.setMinutes(0, 0, 0);
            time.setHours(time.getHours() + i);
            return (
              <div key={i} className="flex-shrink-0 border-r border-white/5 py-3 px-4 text-xs font-mono opacity-40" style={{ width: HOUR_WIDTH }}>
                {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            );
          })}
        </div>

        {/* Channels */}
        <div className="relative">
          {['Movie', 'Episode'].map((type) => {
            const typeChannels = channels.filter(c => c.programs[0]?.type === type);
            if (typeChannels.length === 0) return null;

            return (
              <div key={type}>
                <div className="bg-white/5 px-6 py-2 text-[10px] uppercase tracking-[0.2em] font-bold text-[#ff4e00] border-b border-white/5">
                  {type === 'Movie' ? 'Movie Channels' : 'TV Channels'}
                </div>
                {typeChannels.map((channel) => (
                  <div key={channel.id} className="flex border-b border-white/5 group">
                    {/* Channel Info */}
                    <div className="w-48 flex-shrink-0 bg-[#0a0502] border-r border-white/10 p-4 flex flex-col justify-center sticky left-0 z-20">
                      <div className="text-sm font-medium">{channel.genre}</div>
                      <div className="text-[10px] uppercase tracking-widest opacity-40 mt-1">{type === 'Movie' ? 'Movies' : 'TV Shows'}</div>
                    </div>

                    {/* Programs Row */}
                    <div className="flex relative overflow-x-auto no-scrollbar py-2">
                      {channel.programs.map((program, idx) => (
                        <motion.button
                          key={program.id}
                          whileHover={{ backgroundColor: 'rgba(255, 78, 0, 0.1)' }}
                          onClick={() => handleProgramClick(program)}
                          className="flex-shrink-0 mx-1 rounded-md border border-white/5 bg-white/5 p-3 text-left transition-all relative overflow-hidden group/prog"
                          style={{ 
                            width: getProgramWidth(program.startTime, program.endTime) - 8,
                            marginLeft: idx === 0 ? getProgramOffset(program.startTime) + 4 : 4
                          }}
                        >
                          <div className="text-sm font-medium truncate">{program.title}</div>
                          <div className="text-[10px] opacity-40 mt-1">
                            {program.startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {program.endTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </div>
                          <div className="absolute inset-0 bg-gradient-to-r from-[#ff4e00]/0 to-[#ff4e00]/10 opacity-0 group-hover/prog:opacity-100 transition-opacity" />
                        </motion.button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            );
          })}

          {/* Current Time Indicator */}
          <div 
            className="absolute top-0 bottom-0 w-px bg-[#ff4e00] z-30 shadow-[0_0_10px_#ff4e00]"
            style={{ left: `calc(12rem + ${((currentTime.getMinutes() / 60) * HOUR_WIDTH)}px)` }}
          >
            <div className="absolute -top-1 -left-1 w-2 h-2 bg-[#ff4e00] rounded-full" />
          </div>
        </div>
      </main>

      {/* Program Detail Modal */}
      <AnimatePresence>
        {selectedProgram && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProgram(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-2xl bg-[#151619] rounded-3xl overflow-hidden shadow-2xl border border-white/10"
              onClick={e => e.stopPropagation()}
            >
              <div className="relative h-64 bg-gradient-to-b from-[#ff4e00]/20 to-transparent">
                <div className="absolute inset-0 flex items-center justify-center">
                   <Tv size={80} className="text-[#ff4e00]/20" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-[#151619] to-transparent">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 bg-[#ff4e00] text-white text-[10px] font-bold rounded uppercase">Live</span>
                    <span className="text-xs opacity-60">{selectedProgram.genre}</span>
                  </div>
                  <h2 className="text-4xl font-bold tracking-tight">{selectedProgram.title}</h2>
                </div>
              </div>

              <div className="p-8 space-y-6">
                <div className="flex items-center gap-4 text-sm opacity-60">
                  <div className="flex items-center gap-1"><Tv size={14} /> {selectedProgram.type}</div>
                  <div>•</div>
                  <div>{selectedProgram.startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {selectedProgram.endTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                </div>

                <div className="space-y-4">
                  <p className="text-lg leading-relaxed opacity-80">
                    {enrichedData ? enrichedData.summary : selectedProgram.description}
                  </p>
                  
                  {enrichedData && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {enrichedData.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs flex items-center gap-1.5">
                          <Sparkles size={12} className="text-[#ff4e00]" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-4 pt-4">
                  <button 
                    onClick={() => {
                      const now = new Date();
                      const start = selectedProgram.startTime;
                      const diffMs = now.getTime() - start.getTime();
                      const diffSec = Math.max(0, Math.floor(diffMs / 1000));
                      const minutes = Math.floor(diffSec / 60);
                      const seconds = diffSec % 60;
                      
                      const isLive = now >= selectedProgram.startTime && now <= selectedProgram.endTime;
                      
                      alert(isLive 
                        ? `Starting playback at ${minutes}:${seconds.toString().padStart(2, '0')} (Live progress)`
                        : `Starting playback from the beginning.`
                      );
                    }}
                    className="flex-1 bg-[#ff4e00] hover:bg-[#ff6a00] text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#ff4e00]/20"
                  >
                    <Play size={20} fill="currentColor" /> 
                    {new Date() >= selectedProgram.startTime && new Date() <= selectedProgram.endTime 
                      ? 'Watch Live' 
                      : 'Watch from Start'}
                  </button>
                  <button className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all flex items-center justify-center gap-2 text-sm">
                    <Info size={18} /> More Details
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  );
}
