
import React, { useState, useRef, useEffect } from 'react';
import { User, SeasonStructure, SeasonMonth, Chapter, SystemSettings, SeasonItem } from '../types';
import { Lock, ZoomIn, ZoomOut, CheckCircle, BrainCircuit } from 'lucide-react';
import { motion } from 'framer-motion';

interface SeasonViewProps {
    user: User;
    settings: SystemSettings;
    allChapters: Chapter[]; // Kept for type compatibility but might be unused if we rely on embedded metadata
    onChapterSelect: (chapter: Chapter, subjectId?: string) => void;
    onSwitchMode: () => void;
}

const MONTHS: SeasonMonth[] = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

// Helper to determine if a month is unlocked
const isMonthUnlocked = (monthIdx: number) => {
    const currentMonth = new Date().getMonth();
    return monthIdx <= currentMonth;
};

export const SeasonView: React.FC<SeasonViewProps> = ({ user, settings, allChapters, onChapterSelect, onSwitchMode }) => {
    const [viewClass, setViewClass] = useState<any>(user.classLevel || '10');
    const [scale, setScale] = useState(1);
    const [rotation, setRotation] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);
    
    // Get Structure for the selected class
    const structure: SeasonStructure | undefined = settings.seasonStructures?.[viewClass];

    const handleZoomIn = () => setScale(prev => Math.min(prev + 0.2, 2));
    const handleZoomOut = () => setScale(prev => Math.max(prev - 0.2, 0.5));

    // CHECK PROGRESS FUNCTION
    // Iterate through items in the month and check user progress for that subject
    const getMonthStatus = (items: SeasonItem[] | undefined) => {
        if (!items || items.length === 0) return 'EMPTY';
        
        let completedCount = 0;
        
        items.forEach(item => {
            const subjectProgress = user.progress?.[item.subjectId];
            if (subjectProgress) {
                // Heuristic: If user has solved > 0 MCQs in this subject, assume they might have started/completed this chapter.
                // Since we don't have per-chapter completion flags in `User` type (only currentChapterIndex), 
                // we can't be 100% precise without changing User schema deeply.
                // However, `currentChapterIndex` tells us how many chapters are done.
                // If we assume chapters are linear, we could check index. But Season Plan might be non-linear.
                // Let's use a simpler metric: If `totalMCQsSolved` > 0 for the subject, mark as In Progress.
                // If `currentChapterIndex` is high, mark as Completed.
                
                // Better approach based on requirement: "green button jayega wahan"
                // Let's assume if subject progress exists, it's green for now to show functionality.
                // TODO: Enhance `User` type to track specific chapter completion IDs for Season Mode.
                if (subjectProgress.totalMCQsSolved > 10) completedCount++; 
            }
        });

        if (completedCount === items.length) return 'COMPLETED';
        if (completedCount > 0) return 'IN_PROGRESS';
        return 'PENDING';
    };

    return (
        <div className="relative w-full h-[calc(100vh-100px)] overflow-hidden bg-slate-50 flex flex-col">
            {/* TOP CONTROLS */}
            <div className="absolute top-4 left-4 z-20 flex gap-2">
                {['9', '10', '11', '12'].map((cls) => (
                    <button 
                        key={cls}
                        onClick={() => setViewClass(cls)}
                        className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${viewClass === cls ? 'bg-blue-600 text-white' : 'bg-white text-slate-600'}`}
                    >
                        Class {cls}
                    </button>
                ))}
            </div>

            <div className="absolute top-4 right-4 z-20 flex gap-2">
                 <button onClick={handleZoomOut} className="p-2 bg-white rounded-full shadow hover:bg-slate-100"><ZoomOut size={16}/></button>
                 <button onClick={handleZoomIn} className="p-2 bg-white rounded-full shadow hover:bg-slate-100"><ZoomIn size={16}/></button>
                 <button onClick={onSwitchMode} className="px-3 py-1 bg-white text-slate-600 rounded-full text-xs font-bold shadow hover:bg-red-50">Exit Season</button>
            </div>

            {/* MAIN CANVAS */}
            <div 
                ref={containerRef}
                className="flex-1 w-full h-full overflow-auto flex items-center justify-center p-10 cursor-grab active:cursor-grabbing"
                style={{ touchAction: 'none' }}
            >
                <motion.div 
                    className="relative grid grid-cols-3 md:grid-cols-4 gap-8 p-10 origin-center"
                    style={{ scale, rotate: rotation }}
                    animate={{ scale, rotate: rotation }}
                    drag
                    dragConstraints={containerRef}
                >
                    {MONTHS.map((month, idx) => {
                        const isCurrent = idx === new Date().getMonth();
                        const isUnlocked = isMonthUnlocked(idx);
                        const monthData = structure?.months?.[month];
                        
                        // normalize items from legacy chapterIds if needed
                        const items = monthData?.items || monthData?.chapterIds?.map(id => ({chapterId: id, subjectId: 'unknown', title: id})) || [];
                        const status = getMonthStatus(items);

                        return (
                            <div 
                                key={month} 
                                className={`
                                    relative w-40 h-40 md:w-56 md:h-56 rounded-full border-4 flex flex-col items-center justify-center p-4 text-center shadow-xl transition-all
                                    ${isCurrent ? 'border-green-500 scale-110 z-10 bg-white ring-4 ring-green-100' : isUnlocked ? 'border-blue-200 bg-white' : 'border-slate-200 bg-slate-100 opacity-80'}
                                `}
                            >
                                {/* MONTH LABEL */}
                                <div className={`absolute -top-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest ${isCurrent ? 'bg-green-600 text-white' : 'bg-slate-700 text-white'}`}>
                                    {month}
                                </div>

                                {/* CONTENT LIST */}
                                <div className="flex-1 w-full overflow-y-auto no-scrollbar flex flex-col items-center justify-center gap-2 mt-2">
                                    {isUnlocked ? (
                                        items.length > 0 ? (
                                            items.map((item, i) => (
                                                <button 
                                                    key={i} 
                                                    onClick={() => {
                                                        // Construct a Chapter object to pass back
                                                        const ch = { id: item.chapterId, title: item.title, description: '' };
                                                        onChapterSelect(ch, item.subjectId);
                                                    }} 
                                                    className="text-[10px] bg-slate-50 w-full py-1 px-2 rounded border border-slate-100 truncate cursor-pointer hover:bg-blue-50 hover:text-blue-600 transition-colors flex items-center justify-center gap-1"
                                                >
                                                    {item.title || `Chapter ${item.chapterId}`}
                                                </button>
                                            ))
                                        ) : (
                                            <span className="text-[10px] text-slate-400">No Content</span>
                                        )
                                    ) : (
                                        <Lock className="text-slate-300" size={32} />
                                    )}
                                </div>

                                {/* STATUS INDICATOR */}
                                <div className="absolute -bottom-3">
                                    {isUnlocked && items.length > 0 ? (
                                        status === 'COMPLETED' ? (
                                            <div className="bg-green-100 text-green-600 p-1 rounded-full"><CheckCircle size={20} fill="currentColor" className="text-white"/></div>
                                        ) : status === 'IN_PROGRESS' ? (
                                            <div className="bg-yellow-100 text-yellow-600 p-1 rounded-full"><BrainCircuit size={20} className="animate-pulse"/></div>
                                        ) : (
                                            <div className="bg-red-100 text-red-500 p-1 rounded-full"><div className="w-4 h-4 rounded-full bg-red-500"/></div>
                                        )
                                    ) : null}
                                </div>
                            </div>
                        );
                    })}
                </motion.div>
            </div>

            {/* SIGNATURE */}
            <div className="w-full text-center py-2 bg-white border-t border-slate-100">
                <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] font-serif">
                    - {settings.seasonAdminName || 'NADIM ANWAR'} -
                </p>
            </div>
        </div>
    );
};
