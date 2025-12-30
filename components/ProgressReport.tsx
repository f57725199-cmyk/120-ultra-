
import React, { useMemo } from 'react';
import { User, Subject } from '../types';
import { BarChart2, Calendar, CheckCircle, XCircle, Activity, PieChart } from 'lucide-react';

interface Props {
  user: User;
  onBack: () => void;
}

export const ProgressReport: React.FC<Props> = ({ user, onBack }) => {
    // 1. Calculate Aggregates
    const stats = useMemo(() => {
        const history = user.mcqHistory || [];
        const totalTests = history.length;
        const totalQuestions = history.reduce((acc, h) => acc + h.totalQuestions, 0);
        const totalCorrect = history.reduce((acc, h) => acc + h.correctCount, 0);
        const totalWrong = history.reduce((acc, h) => acc + h.wrongCount, 0);
        
        const accuracy = totalQuestions > 0 ? (totalCorrect / totalQuestions) * 100 : 0;
        const avgScore = totalTests > 0 ? history.reduce((acc, h) => acc + h.score, 0) / totalTests : 0;
        
        // Subject-wise breakdown
        const subjectStats: Record<string, { total: number, correct: number, wrong: number }> = {};
        history.forEach(h => {
            if (!subjectStats[h.subjectId]) {
                subjectStats[h.subjectId] = { total: 0, correct: 0, wrong: 0 };
            }
            subjectStats[h.subjectId].total += h.totalQuestions;
            subjectStats[h.subjectId].correct += h.correctCount;
            subjectStats[h.subjectId].wrong += h.wrongCount;
        });

        return { totalTests, totalQuestions, totalCorrect, totalWrong, accuracy, avgScore, subjectStats, history };
    }, [user.mcqHistory]);

    return (
        <div className="bg-slate-50 min-h-screen p-4 pb-20">
            <div className="flex items-center gap-4 mb-6">
                <button onClick={onBack} className="bg-white p-2 rounded-full shadow-sm hover:bg-slate-100"><BarChart2 size={20} /></button>
                <div>
                    <h2 className="text-xl font-black text-slate-800">Progress Report</h2>
                    <p className="text-xs text-slate-500">MCQ Performance Analysis</p>
                </div>
            </div>

            {/* OVERALL STATS CARDS */}
            <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-2 font-bold text-sm">
                        {stats.totalTests}
                    </div>
                    <p className="text-xs font-bold text-slate-500 uppercase">Tests Taken</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 font-bold text-sm ${stats.accuracy > 70 ? 'bg-green-100 text-green-600' : stats.accuracy > 40 ? 'bg-yellow-100 text-yellow-600' : 'bg-red-100 text-red-600'}`}>
                        {stats.accuracy.toFixed(0)}%
                    </div>
                    <p className="text-xs font-bold text-slate-500 uppercase">Accuracy</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
                    <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center mb-2 font-bold text-sm">
                        {stats.totalCorrect}
                    </div>
                    <p className="text-xs font-bold text-slate-500 uppercase">Correct</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
                    <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-2 font-bold text-sm">
                        {stats.totalWrong}
                    </div>
                    <p className="text-xs font-bold text-slate-500 uppercase">Wrong</p>
                </div>
            </div>

            {/* SUBJECT BREAKDOWN */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm mb-6">
                <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <PieChart size={18} /> Subject-wise Accuracy
                </h3>
                <div className="space-y-4">
                    {Object.entries(stats.subjectStats).map(([subId, subData]) => {
                        const acc = (subData.correct / subData.total) * 100;
                        return (
                            <div key={subId}>
                                <div className="flex justify-between items-end mb-1">
                                    <span className="text-xs font-bold uppercase text-slate-600">{subId}</span>
                                    <span className="text-xs font-black">{acc.toFixed(0)}%</span>
                                </div>
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-600 rounded-full" style={{ width: `${acc}%` }}></div>
                                </div>
                            </div>
                        );
                    })}
                    {Object.keys(stats.subjectStats).length === 0 && <p className="text-xs text-slate-400">No data available yet.</p>}
                </div>
            </div>

            {/* RECENT HISTORY */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <Activity size={18} /> Recent Attempts
                </h3>
                <div className="space-y-4 max-h-[50vh] overflow-y-auto">
                    {stats.history.length === 0 && <p className="text-xs text-slate-400">No attempts found.</p>}
                    {[...stats.history].reverse().map((entry) => (
                        <div key={entry.id} className="border-b last:border-0 pb-3 mb-3 border-slate-50">
                            <div className="flex justify-between items-start mb-1">
                                <div>
                                    <p className="font-bold text-sm text-slate-700">{entry.chapterTitle || 'Unknown Chapter'}</p>
                                    <p className="text-[10px] text-slate-400 uppercase">{entry.subjectId} • {new Date(entry.timestamp).toLocaleDateString()}</p>
                                </div>
                                <div className="text-right">
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-black ${entry.score > (entry.maxScore * 0.7) ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                                        {entry.score}/{entry.maxScore}
                                    </span>
                                </div>
                            </div>
                            <div className="flex gap-3 text-[10px] font-bold">
                                <span className="text-green-600 flex items-center gap-0.5"><CheckCircle size={10} /> {entry.correctCount} Correct</span>
                                <span className="text-red-500 flex items-center gap-0.5"><XCircle size={10} /> {entry.wrongCount} Wrong</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
