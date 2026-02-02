'use client';

import { useState, useMemo } from 'react';
import { ChartInput, generateChartFromInput } from '@/lib/chart-utils';
import AstrolabeView from './AstrolabeView';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { ZODIAC_HOURS } from '@/lib/astrology';

export default function UnknownView({ inputs }: { inputs: ChartInput[] }) {
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    // We don't strictly need to generate charts for the list if we just show time labels,
    // but generating them lets us pass chart input to View easily.
    // Actually AstrolabeView takes input now. 
    // The list just needs to show labels. labels come from ZODIAC_HOURS[input.timeIndex].

    // Charts only needed if we want to preview something specific to the chart on the card (like "Life Palace: ...").
    // For now, let's just loop inputs.

    if (selectedIndex !== null) {
        return (
            <div className="flex flex-col items-center">
                <button
                    onClick={() => setSelectedIndex(null)}
                    className="mb-4 flex items-center gap-2 text-white/60 hover:text-white transition-colors"
                >
                    <ChevronLeft className="w-4 h-4" />
                    Back to Summary
                </button>
                <div className="w-full">
                    <div className="text-center mb-4 text-white">
                        <span className="text-lg font-bold">{ZODIAC_HOURS[inputs[selectedIndex].timeIndex]}</span>
                    </div>
                    {/* Pass the input directly to avoid serializing issues even locally if AstrolabeView expects input */}
                    <AstrolabeView input={inputs[selectedIndex]} />
                </div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {inputs.map((input, i) => {
                    const label = ZODIAC_HOURS[input.timeIndex];
                    return (
                        <button
                            key={i}
                            onClick={() => setSelectedIndex(i)}
                            className="flex flex-col items-start p-4 bg-secondary/30 hover:bg-secondary/50 border border-white/5 hover:border-primary/50 rounded-xl transition-all text-left group"
                        >
                            <div className="flex items-center gap-2 mb-2 text-primary">
                                <Clock className="w-4 h-4" />
                                <span className="text-sm font-bold uppercase tracking-wider">{label}</span>
                            </div>

                            <div className="flex items-center text-xs text-white/70 group-hover:text-white transition-colors mt-2">
                                <span>View Chart</span>
                                <ChevronRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
