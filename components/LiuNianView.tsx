'use client';

import { useState, useMemo } from 'react';
import { ChartInput, generateChartFromInput } from '@/lib/chart-utils';
import { getMonthlyInterpretation } from '@/lib/interpretations';
import { Calendar, Briefcase, Heart, Sparkles, ArrowRight } from 'lucide-react';
import { DateTime } from 'luxon';

// Helper: Determine color theme based on overall sentiment
function getSentimentTheme(overall: string) {
    const lower = overall.toLowerCase();
    if (lower.includes('volatile') || lower.includes('challenging') || lower.includes('caution')) {
        return {
            border: 'border-red-500/30 hover:border-red-500/50',
            bg: 'bg-red-950/10 hover:bg-red-950/20',
            badge: 'bg-red-500/20 text-red-300 border-red-500/20',
            icon: 'text-red-400',
            title: 'text-red-100'
        };
    } else if (lower.includes('supportive') || lower.includes('smooth') || lower.includes('favorable')) {
        return {
            border: 'border-emerald-500/30 hover:border-emerald-500/50',
            bg: 'bg-emerald-950/10 hover:bg-emerald-950/20',
            badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/20',
            icon: 'text-emerald-400',
            title: 'text-emerald-100'
        };
    } else {
        // Neutral / Steady
        return {
            border: 'border-slate-500/30 hover:border-slate-500/50',
            bg: 'bg-slate-950/10 hover:bg-slate-950/20',
            badge: 'bg-slate-500/20 text-slate-300 border-slate-500/20',
            icon: 'text-slate-400',
            title: 'text-slate-100'
        };
    }
}

// Helper: Month Card Component (Block Style)
function MonthCard({
    monthIndex,
    date,
    palaceName,
    stars
}: {
    monthIndex: number;
    date: Date;
    palaceName: string;
    stars: string[];
}) {
    const content = useMemo(() => getMonthlyInterpretation(monthIndex + 1, stars), [monthIndex, stars]);
    const monthName = DateTime.fromJSDate(date).toFormat('MMMM');
    const year = DateTime.fromJSDate(date).toFormat('yyyy');

    // Extract sentiment keyword (usually "Overall: Volatile")
    const sentiment = content.monthly?.overall.split(':')[1]?.trim() || 'Steady';
    const theme = getSentimentTheme(sentiment);

    return (
        <div className={`
            ${theme.bg} ${theme.border} 
            rounded-2xl p-5 border transition-all duration-300 group flex flex-col justify-between h-full relative overflow-hidden
        `}>
            {/* Decorative BG */}
            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity`} />

            <div className="space-y-4 relative z-10">
                {/* Header */}
                <div className="flex justify-between items-start">
                    <div>
                        <h4 className={`text-xl font-serif ${theme.title}`}>{monthName}</h4>
                        <span className="text-xs text-white/30 font-mono block">{year}</span>
                    </div>
                    <div className={`text-[10px] uppercase tracking-widest px-2 py-1 rounded border ${theme.badge}`}>
                        {sentiment}
                    </div>
                </div>

                {/* Theme */}
                <div className="bg-black/20 rounded-lg p-3 border border-white/5">
                    <div className="flex items-center gap-2 mb-1">
                        <Sparkles className={`w-3 h-3 ${theme.icon}`} />
                        <span className={`text-[10px] uppercase tracking-wider font-bold ${theme.icon}`}>Theme</span>
                    </div>
                    <p className="text-sm text-white/80 leading-snug">{content.theme}</p>
                </div>

                {/* Stars (Subtle) */}
                <div className="flex flex-wrap gap-1.5 opacity-50 text-[10px]">
                    {stars.slice(0, 3).map((s, i) => (
                        <span key={i} className="px-1.5 py-0.5 bg-white/10 rounded text-white/60">{s}</span>
                    ))}
                    {stars.length > 3 && <span className="px-1.5 py-0.5 text-white/30">+{stars.length - 3}</span>}
                </div>
            </div>

            {/* Detailed Snippets */}
            <div className="mt-4 pt-4 border-t border-white/5 space-y-2 relative z-10">
                <div className="flex gap-2">
                    <Briefcase className="w-3 h-3 text-white/40 mt-0.5 shrink-0" />
                    <p className="text-xs text-white/60 line-clamp-2 leading-relaxed">{content.monthly?.work}</p>
                </div>
                <div className="flex gap-2">
                    <Heart className="w-3 h-3 text-white/40 mt-0.5 shrink-0" />
                    <p className="text-xs text-white/60 line-clamp-2 leading-relaxed">{content.monthly?.love}</p>
                </div>
            </div>
        </div>
    );
}


export default function LiuNianView({ input, isLocked = false, onUnlock }: { input: ChartInput, isLocked?: boolean, onUnlock?: () => void }) {
    const chart = useMemo(() => generateChartFromInput(input), [input]);

    // Generate next 12 months starting from NEXT month
    const months = useMemo(() => {
        const list = [];
        const now = new Date();
        const startMonthIndex = now.getMonth() + 1; // Start from next month

        for (let i = 0; i < 12; i++) {
            const d = new Date(now.getFullYear(), startMonthIndex + i, 1);
            // Get horoscope scope for this month
            // Note: iztro monthly scope depends on the date passed.
            const scope = chart.horoscope(d);
            const palace = chart.palaces[scope.monthly.index];

            list.push({
                date: d,
                palaceName: palace.name,
                stars: palace.majorStars.map(s => s.name)
            });
        }
        return list;
    }, [chart]);

    return (
        <div className="w-full space-y-6">
            <div className="border-b border-white/10 pb-6">
                <div className="flex items-end justify-between mb-4">
                    <h3 className="text-xl font-light text-white uppercase tracking-[0.2em] mb-1">LiuNian (Monthly Forecast)</h3>
                    <Calendar className="w-5 h-5 text-white/20 mb-1" />
                </div>

                {/* Intro Text / Legend */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-white/60 leading-relaxed font-serif">
                    <div className="space-y-1">
                        <span className="block text-primary uppercase tracking-wider font-sans text-[10px] font-bold">What is this?</span>
                        <p>This forecast maps the planetary shifts for the upcoming 12 months. Each card reveals the dominant energies affecting your career, relationships, and personal growth during that specific lunar month.</p>
                    </div>
                    <div className="space-y-1">
                        <span className="block text-primary uppercase tracking-wider font-sans text-[10px] font-bold">How to use it</span>
                        <p>Use this as a strategic planning tool. Launch projects during 'Supportive' months, conserve energy during 'Volatile' ones, and focus on steady execution during 'Neutral' periods.</p>
                    </div>
                    <div className="space-y-1">
                        <span className="block text-primary uppercase tracking-wider font-sans text-[10px] font-bold">Disclaimer</span>
                        <p>These are cosmic weather reports, not fatalistic predictions. They indicate themes and suggestions to help you navigate, but your actions and free will remain the ultimate decider.</p>
                    </div>
                </div>
            </div>

            {/* Content Container with Lock support */}
            <div className="relative">
                {/* LOCKED OVERLAY */}
                {isLocked && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/10 backdrop-blur-[2px] rounded-3xl">
                        <button
                            onClick={onUnlock}
                            className="px-6 py-3 bg-white text-zinc-950 font-bold rounded-full shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-105 transition-transform flex items-center gap-2"
                        >
                            <span>Unlock 12-Month Forecast</span>
                        </button>
                    </div>
                )}

                <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ${isLocked ? 'blur-sm select-none opacity-50' : ''}`}>
                    {months.map((m, i) => (
                        <MonthCard
                            key={i}
                            monthIndex={i}
                            date={m.date}
                            palaceName={m.palaceName}
                            stars={m.stars}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

