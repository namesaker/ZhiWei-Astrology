'use client';

import { useMemo, useState, useEffect } from 'react';
import { ChartInput, generateChartFromInput } from '@/lib/chart-utils';
import { getPalaceInspectorContent, getMingExplanation, getShenExplanation, getStarTraitSentence, getSecondaryKeywords } from '@/lib/interpretations';
import { formatLunarDateEnglish } from '@/lib/astrology';

// Visual Constants
const STAR_COLORS: Record<string, string> = {
    'major': 'text-rose-400 font-bold drop-shadow-[0_0_2px_rgba(251,113,133,0.8)] shadow-black',
};

// TRAITS MAP (3-5 Adjectives per Star)
const STAR_TRAITS: Record<string, string> = {
    'emperor': 'Leadership, Authority, Stability, Dignity',
    'empress': 'Compassion, Support, Stability, Wealth',
    'advocator': 'Communication, Diplomacy, Fairness',
    'judge': 'Analysis, Ethics, Dispute Resolution',
    'marshal': 'Action, Discipline, Wealth Creation',
    'general': 'Strategy, Authority, Boldness',
    'minister': 'Support, Loyalty, Planning',
    'sage': 'Wisdom, Spirituality, Intuition',
    'scholar': 'Intellect, Learning, Strategy',
    'wolf': 'Desire, Social, Entertainment, Ambition',
    'wicked': 'Innovation, Risk-taking, Change',
    'fortune': 'Joy, Contentment, Luck',
    'sun': 'Vitality, Public, Generosity, Yang',
    'moon': 'Intuition, Wealth, Support, Yin',
    'rebel': 'Breakthrough, Force, Transformation',
    'tangled': 'Complication, Romance, Bond',
    'aide': 'Assistance, Support, Kindness',
    // Fallback
    'default': 'Dynamic, Influential'
};

// Palace Key Synonyms (Canonical -> Possible Data Keys)
const PALACE_KEYS: Record<string, string[]> = {
    'soul': ['soul', 'life', 'ming'],
    'siblings': ['siblings', 'sibling', 'brother'],
    'spouse': ['spouse', 'marriage'],
    'children': ['children', 'child', 'offspring'],
    'wealth': ['wealth', 'money', 'finance'],
    'health': ['health', 'body'],
    'travel': ['surface', 'travel', 'journey', 'migration'],
    'friends': ['friends', 'servant', 'interpersonal'],
    'career': ['career', 'professional', 'official'],
    'property': ['property', 'real estate', 'assets'],
    'mental': ['spirit', 'mental', 'fortune', 'karma', 'happiness', 'enjoyment'],
    'parents': ['parents', 'parent']
};

// Fixed Order for Wheel (12 o'clock -> 11 o'clock)
const FIXED_PALACE_ORDER_KEYS = [
    'soul', 'siblings', 'spouse', 'children',
    'wealth', 'health', 'travel', 'friends',
    'career', 'property', 'mental', 'parents'
];

const DISPLAY_NAMES: Record<string, string> = {
    'soul': 'Life',
    'siblings': 'Siblings',
    'spouse': 'Spouse',
    'children': 'Children',
    'wealth': 'Wealth',
    'health': 'Health',
    'travel': 'Travel',
    'friends': 'Friends',
    'career': 'Career',
    'property': 'Property',
    'mental': 'Fortune',
    'parents': 'Parents'
};

// STATIC DEFINITIONS FOR CARDS
const MING_BULLETS = [
    "Your fundamental personality and potential.",
    "The lens through which you see the world.",
    "The core essence of your destiny path."
];

const SHEN_BULLETS = [
    "Your action style and execution.",
    "How you adapt and change over time.",
    "The practical manifestation of your will."
];

export default function AstrolabeView({ input }: { input: ChartInput }) {
    const chart = useMemo(() => generateChartFromInput(input), [input]);

    // Ordered Palace Array (0=Life=12oclock)
    const orderedPalaces = useMemo(() => {
        return FIXED_PALACE_ORDER_KEYS.map(canonicalKey => {
            const possibleKeys = PALACE_KEYS[canonicalKey];
            const p = chart.palaces.find(cp =>
                possibleKeys.some(k => cp.name.toLowerCase().includes(k)) // Loose match
            );
            return p || {
                name: canonicalKey.toUpperCase(), // Placeholder
                majorStars: [], minorStars: [],
                earthlyBranch: '?', heavenlyStem: '?'
            } as any;
        });
    }, [chart]);

    // State for Modal Inspector
    const [inspectedPalaceIndex, setInspectedPalaceIndex] = useState<number | null>(null);

    // Responsive Scaling Logic
    const [scale, setScale] = useState(1);
    const BASE_SIZE = 750;

    useEffect(() => {
        const handleResize = () => {
            if (typeof window !== 'undefined') {
                // Determine available width (subtracting basic padding)
                const availableWidth = Math.min(window.innerWidth - 32, BASE_SIZE);
                const newScale = availableWidth / BASE_SIZE;
                setScale(newScale);
            }
        };

        // Initial calculate
        handleResize();

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);


    // Identify Ming/Shen Palaces
    const mingPalace = orderedPalaces[0];
    const mingIndex = 0;

    const shenIndex = orderedPalaces.findIndex(p => p.earthlyBranch === chart.earthlyBranchOfBodyPalace);
    const shenPalace = (shenIndex !== -1) ? orderedPalaces[shenIndex] : orderedPalaces[0];
    const actualShenIndex = (shenIndex !== -1) ? shenIndex : 0;

    // Helper to check interactivity
    const isInteractive = (index: number) => index === mingIndex || index === actualShenIndex;

    const getTraits = (starName: string) => {
        const key = starName.toLowerCase();
        // Check exact or partial match
        const found = Object.keys(STAR_TRAITS).find(k => key.includes(k));
        return found ? STAR_TRAITS[found] : "Unique, Influential";
    };

    return (
        <div className="w-full min-h-screen flex flex-col items-center pb-32 pt-12 select-none bg-black">

            {/* 1. INTRO */}
            <div className="text-center max-w-2xl mx-auto mb-12 px-4">
                <h1 className="text-4xl font-light text-white mb-6 uppercase tracking-[0.2em]">Destiny Plate</h1>
                <div className="space-y-2">
                    <p className="text-base text-indigo-200/90">Your Destiny Plate is a 12-palace map built from your birth data.</p>
                    <p className="text-sm text-zinc-400">Each palace represents a life domain (career, wealth, relationships, health, etc.).</p>
                    <p className="text-sm text-zinc-400">Stars placed in each palace describe the style and themes of that domain.</p>
                </div>
            </div>

            {/* 2. THE WHEEL (SCALED) */}
            <div
                className="relative w-full flex justify-center overflow-hidden mb-16"
                style={{ height: BASE_SIZE * scale }} // Dynamic height to fit scaled chart
            >
                <div
                    style={{
                        width: BASE_SIZE,
                        height: BASE_SIZE,
                        transform: `scale(${scale})`,
                        transformOrigin: 'top center'
                    }}
                    className="flex-shrink-0 relative"
                >
                    {/* Auto-centering handled by flex-col parent */}

                    {/* Outer Case */}
                    <div className="absolute inset-0 rounded-full bg-zinc-950 shadow-[0_0_100px_rgba(0,0,0,1)] z-0"></div>

                    {/* Segments */}
                    <div className="absolute inset-0 rounded-full overflow-hidden">
                        {orderedPalaces.map((palace, i) => {
                            const angle = i * 30;
                            const isMing = i === mingIndex;
                            const isShen = i === actualShenIndex;
                            const clickable = isInteractive(i);
                            // Find canonical Display Name
                            const canonicalKey = Object.keys(PALACE_KEYS).find(k => PALACE_KEYS[k]?.some(pk => palace.name.toLowerCase().includes(pk))) || '';
                            const displayName = DISPLAY_NAMES[canonicalKey] || palace.name;

                            // BACKGROUND LOGIC
                            let bgClass = (i % 2 === 0) ? 'bg-zinc-900/60' : 'bg-zinc-900/20'; // Checkerboard
                            if (isMing) bgClass = 'bg-indigo-950/60';
                            else if (isShen) bgClass = 'bg-rose-950/60';

                            // Z-INDEX: Ming/Shen always on top
                            const zIndex = (isMing || isShen) ? 30 : 10;

                            return (
                                <div
                                    key={i}
                                    onClick={() => clickable && setInspectedPalaceIndex(i)}
                                    style={{
                                        position: 'absolute',
                                        width: '100%',
                                        height: '100%',
                                        transform: `rotate(${angle}deg)`,
                                        zIndex: zIndex
                                    }}
                                    className={`group pointer-events-none`}
                                >
                                    {/* Separator */}
                                    <div className="absolute top-0 left-1/2 w-[1px] h-[50%] bg-white/5 origin-bottom group-hover:bg-white/20 transition-colors"></div>

                                    {/* WEDGE BACKGROUND */}
                                    <div
                                        className={`
                                            absolute -top-[10%] left-1/2 origin-bottom-left 
                                            ${bgClass} transition-colors duration-300
                                            ${clickable ? 'group-hover:brightness-125 cursor-pointer' : 'cursor-default'}
                                            pointer-events-auto
                                        `}
                                        style={{
                                            transform: 'translateX(-50%)',
                                            clipPath: 'polygon(50% 100%, 0 0, 100% 0)',
                                            width: '210px',
                                            height: '420px'
                                        }}
                                    ></div>

                                    {/* CONTENT CONTAINER */}
                                    <div
                                        className={`pointer-events-auto ${clickable ? 'cursor-pointer' : 'cursor-default'}`}
                                        style={{
                                            position: 'absolute',
                                            top: '50px',
                                            left: '50%',
                                            transform: `translateX(-50%)`,
                                            width: '100px',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            zIndex: 40
                                        }}
                                    >
                                        {/* BADGES (Stacked: Shen top, Ming bottom) */}
                                        {isShen && (
                                            <div className="mb-2 px-2.5 py-0.5 rounded-full bg-rose-600 shadow-[0_0_15px_rgba(225,29,72,0.8)] border border-rose-400/50">
                                                <span className="text-[9px] font-bold text-white tracking-widest">SHEN</span>
                                            </div>
                                        )}
                                        {isMing && (
                                            <div className="mb-2 px-2.5 py-0.5 rounded-full bg-indigo-600 shadow-[0_0_15px_rgba(79,70,229,0.8)] border border-indigo-400/50">
                                                <span className="text-[9px] font-bold text-white tracking-widest">MING</span>
                                            </div>
                                        )}

                                        {/* Name */}
                                        <div className="text-[11px] font-bold uppercase tracking-tighter text-white/95 mb-1.5 drop-shadow-md">
                                            {displayName}
                                        </div>

                                        {/* Branch */}
                                        <div className="w-5 h-5 rounded-full border border-white/10 flex items-center justify-center mb-2 bg-black/40 text-white/40 text-[9px] font-mono">
                                            {palace.earthlyBranch}
                                        </div>

                                        {/* Stars */}
                                        <div className="flex flex-col items-center gap-1.5 w-full pt-1">
                                            {/* Main Stars */}
                                            {palace.majorStars.map((s: any, idx: number) => (
                                                <span key={idx} className={`text-[11px] ${STAR_COLORS['major']} leading-none text-center truncate w-full`}>{s.name}</span>
                                            ))}

                                            {/* Minor Stars */}
                                            <div className="flex flex-wrap justify-center gap-1 mt-1 opacity-90 px-1">
                                                {palace.minorStars.slice(0, 3).map((s: any, idx: number) => (
                                                    <span key={idx} className="text-[8px] text-emerald-300 font-medium tracking-tight bg-emerald-950/40 px-1 rounded border border-emerald-500/20">{s.name}</span>
                                                ))}
                                                {palace.minorStars.length > 3 && <span className="text-[8px] text-emerald-500/50">...</span>}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Center Hub (V11 Compact Text) */}
                    <div className="absolute inset-0 m-auto w-[25%] h-[25%] bg-zinc-950 rounded-full border-4 border-zinc-900 shadow-[0_0_60px_rgba(0,0,0,1)] z-50 flex flex-col items-center justify-center pointer-events-none p-4">
                        <div className="text-[16px] text-indigo-400 font-bold tracking-[0.2em] mb-2">ZhiWei</div>
                        <div className="h-px w-12 bg-white/20 mb-3"></div>
                        {/* Compact Date */}
                        <div className="text-[12px] text-white font-mono mb-1">{input.solarDateStr}</div>
                        {/* Compact Lunar */}
                        <div className="text-[10px] text-emerald-300/80 font-mono text-center leading-tight max-w-[80%]">
                            Lunar: {formatLunarDateEnglish(chart).replace("Lunar Year ", "").replace(", Month ", " / ").replace(", Day ", " / ")}
                        </div>
                    </div>
                </div>
            </div>

            {/* 3. MING & SHEN CARDS */}
            <div className="w-full max-w-6xl px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">

                {/* MING CARD */}
                <div className="bg-indigo-950/20 border border-indigo-500/20 rounded-3xl p-8 hover:bg-indigo-950/30 transition-colors flex flex-col">
                    <div className="flex items-center gap-3 mb-6 border-b border-indigo-500/20 pb-4">
                        <span className="w-3 h-3 bg-indigo-500 rounded-full shadow-[0_0_10px_indigo]"></span>
                        <h3 className="text-base font-bold text-white uppercase tracking-widest">Ming (Life / Core Self)</h3>
                    </div>

                    <ul className="space-y-2.5 mb-6 pl-4 list-disc text-sm text-indigo-100/80 marker:text-indigo-500 leading-relaxed">
                        {MING_BULLETS.map((b, i) => <li key={i}>{b}</li>)}
                    </ul>

                    {/* Key Traits */}
                    <div className="mb-5 text-sm text-white font-medium">
                        <span className="text-zinc-500 uppercase text-xs tracking-wider mr-2 font-bold">Key Traits:</span>
                        {mingPalace.majorStars.map((s: any) => getTraits(s.name)).join(" | ") || "Adaptable, Resilient"}
                    </div>

                    <div className="mb-8 text-sm italic text-indigo-200 border-l-4 border-indigo-500/40 pl-5 py-2 bg-indigo-500/5 rounded-r w-full">
                        "{getMingExplanation(mingPalace.majorStars[0]?.name)}"
                    </div>

                    <div className="flex-1"></div>

                    <div className="mb-4">
                        <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-2">Main Star</div>
                        {mingPalace.majorStars.length > 0 ? mingPalace.majorStars.map((s: any, i: number) => (
                            <div key={i} className="flex gap-2 items-baseline text-sm mb-1">
                                <span className="text-rose-400 font-bold whitespace-nowrap text-base">{s.name}</span>
                            </div>
                        )) : <div className="text-zinc-500 italic text-sm">Empty Palace</div>}
                    </div>

                    <div>
                        <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-2">Secondary Stars</div>
                        <div className="flex flex-wrap gap-2">
                            {mingPalace.minorStars.map((s: any, i: number) => (
                                <span key={i} className="px-3 py-1.5 rounded bg-emerald-950/40 border border-emerald-500/20 text-emerald-300 text-xs font-medium tracking-wide">
                                    #{s.name}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* SHEN CARD */}
                <div className="bg-rose-950/20 border border-rose-500/20 rounded-3xl p-8 hover:bg-rose-950/30 transition-colors flex flex-col">
                    <div className="flex items-center gap-3 mb-6 border-b border-rose-500/20 pb-4">
                        <span className="w-3 h-3 bg-rose-500 rounded-full shadow-[0_0_10px_rose]"></span>
                        <h3 className="text-base font-bold text-white uppercase tracking-widest">Shen (Body / How You Act)</h3>
                    </div>

                    <ul className="space-y-2.5 mb-6 pl-4 list-disc text-sm text-rose-100/80 marker:text-rose-500 leading-relaxed">
                        {SHEN_BULLETS.map((b, i) => <li key={i}>{b}</li>)}
                    </ul>

                    {/* Key Traits */}
                    <div className="mb-5 text-sm text-white font-medium">
                        <span className="text-zinc-500 uppercase text-xs tracking-wider mr-2 font-bold">Key Traits:</span>
                        {shenPalace.majorStars.map((s: any) => getTraits(s.name)).join(" | ") || "Flexible, Pragmatic"}
                    </div>

                    <div className="mb-8 text-sm italic text-rose-200 border-l-4 border-rose-500/40 pl-5 py-2 bg-rose-500/5 rounded-r w-full">
                        "{getShenExplanation(shenPalace.majorStars[0]?.name)}"
                    </div>

                    <div className="flex-1"></div>

                    <div className="mb-4">
                        <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-2">Main Star</div>
                        {shenPalace.majorStars.length > 0 ? shenPalace.majorStars.map((s: any, i: number) => (
                            <div key={i} className="flex gap-2 items-baseline text-sm mb-1">
                                <span className="text-rose-400 font-bold whitespace-nowrap text-base">{s.name}</span>
                            </div>
                        )) : <div className="text-zinc-500 italic text-sm">Empty Palace</div>}
                    </div>

                    <div>
                        <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-2">Secondary Stars</div>
                        <div className="flex flex-wrap gap-2">
                            {shenPalace.minorStars.map((s: any, i: number) => (
                                <span key={i} className="px-3 py-1.5 rounded bg-emerald-950/40 border border-emerald-500/20 text-emerald-300 text-xs font-medium tracking-wide">
                                    #{s.name}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

            </div>

            {/* 4. MODAL INSPECTOR */}
            {inspectedPalaceIndex !== null && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div
                        className="absolute inset-0 bg-black/90 backdrop-blur-md"
                        onClick={() => setInspectedPalaceIndex(null)}
                    ></div>

                    <div className="relative bg-zinc-950 border border-white/10 rounded-2xl w-full max-w-lg shadow-2xl p-8 overflow-hidden">

                        <button
                            onClick={() => setInspectedPalaceIndex(null)}
                            className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>

                        {(() => {
                            const p = orderedPalaces[inspectedPalaceIndex];
                            if (!p) return null;
                            const isM = inspectedPalaceIndex === mingIndex;
                            const isS = inspectedPalaceIndex === actualShenIndex;
                            const canonicalKey = Object.keys(PALACE_KEYS).find(k => PALACE_KEYS[k]?.some(pk => p.name.toLowerCase().includes(pk))) || '';
                            const displayName = DISPLAY_NAMES[canonicalKey] || p.name;

                            return (
                                <div className="space-y-8">
                                    <div className="flex items-center justify-between pr-8">
                                        <h2 className="text-3xl font-light text-white">{displayName}</h2>
                                        <div className="flex gap-2">
                                            {isM && <span className="text-[10px] font-bold bg-indigo-600 px-2 py-1 rounded text-white tracking-widest shadow-[0_0_10px_indigo]">MING</span>}
                                            {isS && <span className="text-[10px] font-bold bg-rose-600 px-2 py-1 rounded text-white tracking-widest shadow-[0_0_10px_rose]">SHEN</span>}
                                        </div>
                                    </div>

                                    <div className="bg-white/5 rounded-xl p-5 text-base text-zinc-300 leading-relaxed border border-white/5">
                                        {getPalaceInspectorContent(displayName, p.majorStars.map((s: any) => s.name))}
                                    </div>

                                    <div className="pt-2 border-t border-white/10">
                                        <h4 className="text-xs uppercase tracking-[0.2em] text-zinc-500 font-bold mb-6">Celestial Influence</h4>

                                        <div className="grid grid-cols-1 gap-6">
                                            <div>
                                                <div className="text-[10px] uppercase tracking-widest text-zinc-600 font-bold mb-2">Main Star</div>
                                                {p.majorStars.length > 0 ? p.majorStars.map((s: any, idx: number) => (
                                                    <div key={idx} className="flex flex-col gap-1 mb-2">
                                                        <div className="text-rose-400 font-bold text-lg">{s.name}</div>
                                                        <div className="text-sm text-zinc-400">{getStarTraitSentence(s.name)}</div>
                                                    </div>
                                                )) : <div className="text-zinc-500 italic text-sm">Empty Palace</div>}
                                            </div>

                                            <div>
                                                <div className="text-[10px] uppercase tracking-widest text-zinc-600 font-bold mb-2">Secondary Stars</div>
                                                <div className="flex flex-wrap gap-2">
                                                    {p.minorStars.map((s: any, idx: number) => (
                                                        <span key={idx} className="px-3 py-1.5 bg-emerald-950/30 rounded border border-emerald-500/30 text-xs text-emerald-300 font-medium tracking-wide">#{s.name}</span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })()}
                    </div>
                </div>
            )}

        </div>
    );
}
