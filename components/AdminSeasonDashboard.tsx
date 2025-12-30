
import React, { useState, useEffect } from 'react';
import { User, SystemSettings, SeasonStructure, SeasonMonth, ClassLevel, Chapter, Subject, Board, Stream } from '../types';
import { Save, Plus, Trash, Edit2, Check, BookOpen } from 'lucide-react';
import { getSubjectsList } from '../constants';
import { fetchChapters } from '../services/gemini';

interface AdminSeasonDashboardProps {
    settings: SystemSettings;
    // Removed allChapters prop as we will fetch internally
    onUpdateSettings: (s: SystemSettings) => void;
    onBack: () => void;
}

const MONTHS: SeasonMonth[] = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

export const AdminSeasonDashboard: React.FC<AdminSeasonDashboardProps> = ({ settings, onUpdateSettings, onBack }) => {
    const [selectedClass, setSelectedClass] = useState<ClassLevel>('10');
    const [structures, setStructures] = useState<Record<string, SeasonStructure>>(settings.seasonStructures || {});
    const [adminName, setAdminName] = useState(settings.seasonAdminName || 'NADIM ANWAR');
    
    // Internal Data Fetching
    const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
    const [chapters, setChapters] = useState<Chapter[]>([]);
    const [loadingChapters, setLoadingChapters] = useState(false);
    
    // Editor State
    const [activeMonth, setActiveMonth] = useState<SeasonMonth | null>(null);
    const [isDirty, setIsDirty] = useState(false);

    // Initialize structure if missing
    useEffect(() => {
        if (!structures[selectedClass]) {
            setStructures(prev => ({
                ...prev,
                [selectedClass]: {
                    classLevel: selectedClass,
                    months: MONTHS.reduce((acc, m) => ({ ...acc, [m]: { month: m, chapterIds: [], items: [] } }), {} as any)
                }
            }));
        }
        // Reset subject/chapters when class changes
        setSelectedSubject(null);
        setChapters([]);
    }, [selectedClass]);

    const handleSubjectSelect = async (subj: Subject) => {
        setSelectedSubject(subj);
        setLoadingChapters(true);
        try {
            // Using default board/stream logic or maybe we should let admin pick?
            // Assuming CBSE/Science for simplicity or fetching commonly used ones
            // Actually, for syllabus structuring, we might want to be board agnostic or specific.
            // Let's use 'CBSE' and 'Science' as defaults for fetching chapters list
            const ch = await fetchChapters('CBSE', selectedClass, 'Science', subj, 'English');
            setChapters(ch);
        } catch (e) {
            console.error(e);
            setChapters([]);
        }
        setLoadingChapters(false);
    };

    const handleAddChapter = (chapter: Chapter) => {
        if (!activeMonth || !selectedSubject) return;
        setStructures(prev => {
            const clsStruct = { ...prev[selectedClass] };
            const monthData = { ...clsStruct.months[activeMonth] };
            
            // Legacy check + New Item check
            if (!monthData.chapterIds.includes(chapter.id)) {
                monthData.chapterIds = [...monthData.chapterIds, chapter.id];
                monthData.items = [...(monthData.items || []), {
                    chapterId: chapter.id,
                    subjectId: selectedSubject.id,
                    title: chapter.title
                }];
                
                clsStruct.months[activeMonth] = monthData;
                setIsDirty(true);
                return { ...prev, [selectedClass]: clsStruct };
            }
            return prev;
        });
    };

    const handleRemoveChapter = (chapterId: string) => {
        if (!activeMonth) return;
        setStructures(prev => {
            const clsStruct = { ...prev[selectedClass] };
            const monthData = { ...clsStruct.months[activeMonth] };
            
            monthData.chapterIds = monthData.chapterIds.filter(id => id !== chapterId);
            monthData.items = (monthData.items || []).filter(item => item.chapterId !== chapterId);
            
            clsStruct.months[activeMonth] = monthData;
            setIsDirty(true);
            return { ...prev, [selectedClass]: clsStruct };
        });
    };

    const handleSave = () => {
        onUpdateSettings({
            ...settings,
            seasonStructures: structures,
            seasonAdminName: adminName
        });
        setIsDirty(false);
        alert("Season Structure Saved!");
    };

    const currentStructure = structures[selectedClass];

    return (
        <div className="bg-white min-h-screen p-6">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-2xl font-black text-slate-800">Season Planner Config</h1>
                        <p className="text-slate-500 text-sm">Design the monthly syllabus structure</p>
                    </div>
                    <div className="flex gap-4">
                        <button onClick={onBack} className="px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg font-bold">Cancel</button>
                        <button 
                            onClick={handleSave} 
                            disabled={!isDirty}
                            className={`px-6 py-2 rounded-lg font-bold flex items-center gap-2 ${isDirty ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-200 text-slate-400'}`}
                        >
                            <Save size={18}/> Save Changes
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* LEFT SIDEBAR: CONTROLS */}
                    <div className="space-y-6">
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Target Class</label>
                            <div className="flex flex-wrap gap-2">
                                {['9', '10', '11', '12'].map((cls) => (
                                    <button 
                                        key={cls}
                                        onClick={() => setSelectedClass(cls as ClassLevel)}
                                        className={`flex-1 py-2 rounded-lg text-sm font-bold border ${selectedClass === cls ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:border-blue-400'}`}
                                    >
                                        {cls}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Signature Name</label>
                            <input 
                                type="text" 
                                value={adminName} 
                                onChange={(e) => { setAdminName(e.target.value); setIsDirty(true); }}
                                className="w-full p-2 border border-slate-200 rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="e.g. NADIM ANWAR"
                            />
                        </div>

                        {/* CONTENT SOURCE SELECTOR */}
                        {activeMonth && (
                             <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex flex-col h-[500px]">
                                <h3 className="text-sm font-black text-blue-900 mb-2">Add to {activeMonth}</h3>
                                
                                {/* Subject List */}
                                <div className="mb-2">
                                    <label className="text-[10px] font-bold text-blue-700 uppercase">Select Subject</label>
                                    <select 
                                        className="w-full p-2 rounded border border-blue-200 text-xs mt-1"
                                        onChange={(e) => {
                                            const sub = getSubjectsList(selectedClass, 'Science').find(s => s.id === e.target.value);
                                            if (sub) handleSubjectSelect(sub);
                                        }}
                                        value={selectedSubject?.id || ''}
                                    >
                                        <option value="">-- Choose Subject --</option>
                                        {getSubjectsList(selectedClass, 'Science').map(s => (
                                            <option key={s.id} value={s.id}>{s.name}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Chapter List */}
                                {loadingChapters ? (
                                    <div className="flex-1 flex items-center justify-center text-xs text-blue-400 font-bold">Loading...</div>
                                ) : (
                                    <div className="flex-1 overflow-y-auto custom-scrollbar space-y-1 bg-white p-2 rounded border border-blue-100">
                                        {chapters.length > 0 ? chapters.map(ch => (
                                            <button 
                                                key={ch.id} 
                                                onClick={() => handleAddChapter(ch)}
                                                className="w-full text-left p-2 bg-slate-50 hover:bg-blue-100 rounded text-xs text-slate-700 truncate border border-transparent hover:border-blue-200 transition-all flex items-center gap-2"
                                            >
                                                <Plus size={12} className="text-blue-500"/>
                                                <span className="truncate">{ch.title}</span>
                                            </button>
                                        )) : (
                                            <div className="text-center text-slate-400 text-xs py-4">Select a subject</div>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* MAIN EDITOR: MONTHS GRID */}
                    <div className="lg:col-span-3">
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {MONTHS.map(month => {
                                const monthData = currentStructure?.months?.[month];
                                const isActive = activeMonth === month;
                                
                                return (
                                    <div 
                                        key={month}
                                        onClick={() => setActiveMonth(month)}
                                        className={`
                                            relative min-h-[160px] rounded-xl border-2 transition-all cursor-pointer p-4
                                            ${isActive ? 'border-blue-500 bg-blue-50/30 ring-4 ring-blue-50' : 'border-slate-200 bg-white hover:border-blue-300'}
                                        `}
                                    >
                                        <div className="flex justify-between items-start mb-3">
                                            <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${isActive ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                                                {month}
                                            </span>
                                            {isActive && <Edit2 size={14} className="text-blue-500" />}
                                        </div>
                                        
                                        <div className="space-y-1">
                                            {/* Prefer 'items' but fallback to 'chapterIds' if items missing (migration) */}
                                            {(monthData?.items || monthData?.chapterIds?.map(id => ({chapterId: id, title: id})))?.map((item: any) => {
                                                return (
                                                    <div key={item.chapterId} className="group flex items-center justify-between text-xs p-1.5 bg-slate-50 rounded border border-slate-100">
                                                        <span className="truncate flex-1" title={item.title}>{item.title}</span>
                                                        {isActive && (
                                                            <button 
                                                                onClick={(e) => { e.stopPropagation(); handleRemoveChapter(item.chapterId); }}
                                                                className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-100 text-red-500 rounded"
                                                            >
                                                                <Trash size={12} />
                                                            </button>
                                                        )}
                                                    </div>
                                                )
                                            })}
                                            {(!monthData?.chapterIds || monthData.chapterIds.length === 0) && (
                                                <div className="text-center py-4 text-slate-300 text-xs italic">
                                                    Empty
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
