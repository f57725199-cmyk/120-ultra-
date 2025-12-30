
import React, { useState, useRef, useEffect } from 'react';
import { User, SeasonStructure, SeasonMonth, Chapter, SystemSettings, SeasonItem } from '../types';
import { Lock, ZoomIn, ZoomOut, CheckCircle, BrainCircuit, Globe, RotateCw, FileText } from 'lucide-react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

interface EarthSeasonViewProps {
    user: User;
    settings: SystemSettings;
    onChapterSelect: (chapter: Chapter, subjectId?: string) => void;
    onSwitchMode: () => void;
}

const MONTHS: SeasonMonth[] = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

const isMonthUnlocked = (monthIdx: number) => {
    const currentMonth = new Date().getMonth();
    return monthIdx <= currentMonth;
};

export const EarthSeasonView: React.FC<EarthSeasonViewProps> = ({ user, settings, onChapterSelect, onSwitchMode }) => {
    const [viewClass, setViewClass] = useState<any>(user.classLevel || '10');
    const [selectedMonth, setSelectedMonth] = useState<SeasonMonth | null>(null);
    const [scale, setScale] = useState(1);
    const [rotationY, setRotationY] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);
    
    // Get Structure for the selected class
    const structure: SeasonStructure | undefined = settings.seasonStructures?.[viewClass];

    const handleZoomIn = () => setScale(prev => Math.min(prev + 0.1, 1.5));
    const handleZoomOut = () => setScale(prev => Math.max(prev - 0.1, 0.6));

    const getMonthStatus = (items: SeasonItem[] | undefined) => {
        if (!items || items.length === 0) return 'EMPTY';
        let completedCount = 0;
        items.forEach(item => {
            const subjectProgress = user.progress?.[item.subjectId];
            if (subjectProgress && subjectProgress.totalMCQsSolved > 0) completedCount++; 
        });
        if (completedCount === items.length) return 'COMPLETED';
        if (completedCount > 0) return 'IN_PROGRESS';
        return 'PENDING';
    };

    // Calculate position on a sphere for each month
    // We place 12 months around the equator or spiral
    const getPosition = (index: number, total: number, radius: number) => {
        const phi = Math.acos(-1 + (2 * index) / total);
        const theta = Math.sqrt(total * Math.PI) * phi;
        
        // Simple Ring layout for better usability on 2D screen simulating 3D
        // Let's do a tilted ring
        const angle = (index / total) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius; // Depth
        const y = Math.sin(angle * 2) * (radius * 0.3); // Slight wave
        
        return { x, y, z, angle };
    };

    // Drag Logic
    const isDragging = useRef(false);
    const startX = useRef(0);

    const handlePointerDown = (e: React.PointerEvent) => {
        isDragging.current = true;
        startX.current = e.clientX;
    };
    
    const handlePointerMove = (e: React.PointerEvent) => {
        if (!isDragging.current) return;
        const delta = e.clientX - startX.current;
        setRotationY(prev => prev + delta * 0.5);
        startX.current = e.clientX;
    };

    const handlePointerUp = () => {
        isDragging.current = false;
    };

    return (
        <div className="relative w-full h-[calc(100vh-80px)] overflow-hidden bg-slate-900 flex flex-col text-white">
            {/* STARS BG */}
            <div className="absolute inset-0 z-0 opacity-50 pointer-events-none" style={{
                backgroundImage: 'radial-gradient(white 1px, transparent 1px)',
                backgroundSize: '40px 40px'
            }}></div>

            {/* TOP CONTROLS */}
            <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
                {['9', '10', '11', '12'].map((cls) => (
                    <button 
                        key={cls}
                        onClick={() => setViewClass(cls)}
                        className={`px-3 py-1 rounded-full text-xs font-bold shadow-lg border ${viewClass === cls ? 'bg-blue-600 border-blue-400 text-white' : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'}`}
                    >
                        Class {cls}
                    </button>
                ))}
            </div>

            <div className="absolute top-4 right-4 z-20 flex gap-2">
                 <button onClick={handleZoomOut} className="p-2 bg-slate-800 rounded-full shadow border border-slate-700 hover:bg-slate-700"><ZoomOut size={16}/></button>
                 <button onClick={handleZoomIn} className="p-2 bg-slate-800 rounded-full shadow border border-slate-700 hover:bg-slate-700"><ZoomIn size={16}/></button>
                 <button onClick={onSwitchMode} className="px-3 py-1 bg-red-600 text-white rounded-full text-xs font-bold shadow hover:bg-red-700">Exit 3D Mode</button>
            </div>

            {/* MAIN 3D CANVAS */}
            <div 
                className="flex-1 w-full h-full relative flex items-center justify-center perspective-1000 overflow-hidden cursor-move"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                style={{ perspective: '1200px' }}
            >
                {/* ROTATING CONTAINER */}
                <motion.div
                    className="relative w-64 h-64 preserve-3d"
                    style={{ 
                        scale, 
                        rotateY: rotationY,
                        transformStyle: 'preserve-3d'
                    }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                >
                    {/* EARTH CORE (Iron Texture) */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-slate-600 via-slate-400 to-slate-800 shadow-[0_0_50px_rgba(0,0,0,0.8)_inset] opacity-90 border-4 border-slate-500/30">
                         {/* Metallic Sheen */}
                         <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/10 to-transparent"></div>
                         {/* Grid Lines */}
                         <div className="absolute inset-0 rounded-full opacity-20" style={{
                             backgroundImage: 'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)',
                             backgroundSize: '20px 20px',
                             borderRadius: '50%'
                         }}></div>
                    </div>
                    
                    {/* ORBITAL RING */}
                    <div className="absolute inset-[-40px] rounded-full border border-slate-600/30 rotate-x-60 pointer-events-none"></div>

                    {/* MONTHS AROUND */}
                    {MONTHS.map((month, idx) => {
                        const radius = 180; // Distance from center
                        const angleStep = 360 / 12;
                        const angle = idx * angleStep;
                        
                        const isUnlocked = isMonthUnlocked(idx);
                        const monthData = structure?.months?.[month];
                        // Normalize legacy structure
                        const items = monthData?.items || monthData?.chapterIds?.map(id => ({chapterId: id, subjectId: 'unknown', title: id})) || [];
                        const status = getMonthStatus(items);

                        return (
                            <div
                                key={month}
                                className="absolute top-1/2 left-1/2 w-16 h-16 -ml-8 -mt-8 flex items-center justify-center preserve-3d"
                                style={{
                                    transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                                    transformStyle: 'preserve-3d'
                                }}
                            >
                                <div 
                                    onClick={(e) => { e.stopPropagation(); if(isUnlocked) setSelectedMonth(month); }}
                                    className={`
                                        relative w-full h-full rounded-full border-2 flex flex-col items-center justify-center shadow-2xl transition-all cursor-pointer hover:scale-110
                                        ${selectedMonth === month ? 'bg-yellow-400 text-black border-yellow-200 scale-125 z-50' : 
                                          isUnlocked ? 
                                            (status === 'COMPLETED' ? 'bg-green-600 text-white border-green-400' : 'bg-blue-600 text-white border-blue-400') 
                                          : 'bg-slate-800 text-slate-500 border-slate-700 opacity-60'}
                                    `}
                                    // Counter-rotate text so it always faces somewhat forward relative to the button
                                    // Actually, in CSS 3D, to make it face camera, we need complex math. 
                                    // Simple fix: Backface visibility hidden + double sided or just let it rotate.
                                    // Better: We rotate the CONTENT inside negative to the parent Y rotation? No, parent Y changes.
                                    // We will just let it spin, it looks cool.
                                >
                                    <span className="font-black text-[10px] tracking-widest">{month}</span>
                                    {status === 'COMPLETED' && <CheckCircle size={10} className="mt-1" />}
                                    {!isUnlocked && <Lock size={10} className="mt-1" />}
                                </div>
                            </div>
                        );
                    })}
                </motion.div>
                
                <div className="absolute bottom-10 text-center pointer-events-none">
                    <div className="flex items-center gap-2 justify-center text-slate-400 text-xs uppercase tracking-widest animate-pulse">
                         <RotateCw size={14} /> Drag to Rotate Earth
                    </div>
                </div>
            </div>

            {/* SIDE PANEL (DRAWER) */}
            {selectedMonth && (
                <div className="absolute top-0 right-0 bottom-0 w-80 bg-white/95 backdrop-blur shadow-2xl z-40 flex flex-col border-l border-slate-200 animate-in slide-in-from-right">
                    <div className="p-4 bg-slate-100 border-b flex justify-between items-center">
                        <div>
                            <h3 className="font-black text-2xl text-slate-800">{selectedMonth}</h3>
                            <p className="text-xs text-slate-500 uppercase font-bold">Syllabus Content</p>
                        </div>
                        <button onClick={() => setSelectedMonth(null)} className="p-2 bg-white rounded-full text-slate-400 hover:text-red-500 shadow-sm"><ZoomOut size={16} /></button>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {(() => {
                            const monthData = structure?.months?.[selectedMonth];
                            const items = monthData?.items || monthData?.chapterIds?.map(id => ({chapterId: id, subjectId: 'unknown', title: id})) || [];
                            
                            if (items.length === 0) return <div className="text-center py-10 text-slate-400 text-sm">No Content Scheduled</div>;

                            return items.map((item, idx) => (
                                <button 
                                    key={idx}
                                    onClick={() => onChapterSelect({ id: item.chapterId, title: item.title, description: '' }, item.subjectId)}
                                    className="w-full text-left p-3 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50 transition-all group bg-white shadow-sm"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                            <FileText size={14} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs font-bold text-slate-400 uppercase mb-0.5">{item.subjectId}</p>
                                            <p className="font-bold text-slate-800 text-sm truncate">{item.title || `Chapter ${item.chapterId}`}</p>
                                        </div>
                                    </div>
                                </button>
                            ));
                        })()}
                    </div>

                    <div className="p-4 bg-slate-50 border-t text-center">
                         <p className="text-[10px] text-slate-400">
                             Tap a chapter to open content.<br/>
                             Complete all to mark month Green.
                         </p>
                    </div>
                </div>
            )}

            {/* SIGNATURE */}
            <div className="absolute bottom-0 w-full text-center py-2 bg-slate-900/80 backdrop-blur border-t border-slate-800 z-30">
                <p className="text-xs font-black text-slate-500 uppercase tracking-[0.3em] font-serif">
                    - {settings.seasonAdminName || 'NADIM ANWAR'} -
                </p>
            </div>
        </div>
    );
};
