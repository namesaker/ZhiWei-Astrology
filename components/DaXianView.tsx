'use client';

import { useMemo } from 'react';
import { ChartInput, generateChartFromInput } from '@/lib/chart-utils';
import { getDaXianInterpretation } from '@/lib/interpretations';
import { ArrowRight, Zap, AlertTriangle, TrendingUp } from 'lucide-react';


export default function DaXianView({ input, isLocked = false, onUnlock }: { input: ChartInput, isLocked?: boolean, onUnlock?: () => void }) {
    const chart = useMemo(() => generateChartFromInput(input), [input]);

    // Calculate Current Age & Decade
    const currentYear = new Date().getFullYear();
    const horoscopeData = chart.horoscope(new Date());
    const currentAge = horoscopeData.age.nominalAge;

    // Find the palace for the current decade
    const currentDecadePalace = chart.palaces.find(p =>
        currentAge >= p.decadal.range[0] && currentAge <= p.decadal.range[1]
    );

    if (!currentDecadePalace) return null; // Should not happen

    // Generate Content
    const content = getDaXianInterpretation(
        currentDecadePalace.decadal.range[0],
        currentDecadePalace.name,
        currentDecadePalace.majorStars.map(s => s.name)
    );

    const range = currentDecadePalace.decadal.range;

    return (
        <div className="w-full space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div>
                    <h3 className="text-xl font-light text-white uppercase tracking-[0.2em] mb-1">DaXian (Current Major Cycle)</h3>
                    <p className="text-xs text-white/50 mt-1">
                        The overarching theme of your life from age {range[0]} to {range[1]}.
                    </p>
                </div>
                <div className="bg-primary/10 px-4 py-2 rounded-lg border border-primary/20 text-right">
                    <span className="block text-[10px] text-primary uppercase tracking-wider">Current Age</span>
                    <span className="text-2xl font-bold text-white">{currentAge}</span>
                </div>
            </div>

            {/* Main Content Card */}
            <div className="bg-zinc-900/40 rounded-3xl p-6 md:p-8 border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-32 bg-primary/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                {/* LOCKED OVERLAY */}
                {isLocked && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/10 backdrop-blur-[2px]">
                        <button
                            onClick={onUnlock}
                            className="px-6 py-3 bg-white text-zinc-950 font-bold rounded-full shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-105 transition-transform flex items-center gap-2"
                        >
                            <span>Unlock DaXian Analysis</span>
                        </button>
                    </div>
                )}

                <div className={`relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 ${isLocked ? 'blur-sm select-none opacity-50' : ''}`}>

                    {/* Left Col: Theme & Summary */}
                    <div className="md:col-span-2 space-y-6">
                        <div>
                            <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-widest text-white/60 mb-3">
                                {range[0]}-{range[1]} Decade Theme
                            </span>
                            <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">
                                {isLocked ? "Hidden Theme" : content.theme}
                            </h2>
                            <p className="text-white/80 leading-relaxed font-light text-sm md:text-base">
                                {content.summary}
                            </p>
                        </div>

                        <div className="bg-white/5 rounded-xl p-4 border-l-2 border-primary">
                            <p className="text-white/60 text-xs italic">
                                "{content.quote}"
                            </p>
                        </div>
                    </div>

                    {/* Right Col: Action Bullets */}
                    <div className="space-y-4">
                        <div className="space-y-3">
                            <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                                <Zap className="w-3 h-3" /> Best Moves
                            </h4>
                            <ul className="space-y-2">
                                {content.advice?.bestMoves.map((item, i) => (
                                    <li key={i} className="text-xs text-white/70 pl-2 border-l border-white/10">
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="space-y-3 pt-4 border-t border-white/5">
                            <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
                                <AlertTriangle className="w-3 h-3" /> Watch Out
                            </h4>
                            <ul className="space-y-2">
                                {content.advice?.watchOuts.map((item, i) => (
                                    <li key={i} className="text-xs text-white/70 pl-2 border-l border-white/10">
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="space-y-3 pt-4 border-t border-white/5">
                            <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                                <TrendingUp className="w-3 h-3" /> Leverage
                            </h4>
                            <ul className="space-y-2">
                                {content.advice?.leverage.map((item, i) => (
                                    <li key={i} className="text-xs text-white/70 pl-2 border-l border-white/10">
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

