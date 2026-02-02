'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, ArrowRight, Sparkles, Calendar, Clock } from 'lucide-react';
import { searchCitiesAction } from '@/app/actions/city-search';
import { CityResult } from '@/lib/time';
import { cn } from '@/lib/utils';
import PolicyModal from './PolicyModal';

// Helper to generate arrays
const range = (start: number, end: number) => Array.from({ length: end - start + 1 }, (_, i) => start + i);
const years = range(1930, new Date().getFullYear()).reverse();
const months = range(1, 12);
const days = range(1, 31);
const hours = range(1, 12);
const minutes = range(0, 59);

export default function InputForm() {
    const router = useRouter();

    // Date State
    const [year, setYear] = useState<number>(2000);
    const [month, setMonth] = useState<number>(1);
    const [day, setDay] = useState<number>(1);

    // Time State
    const [hour, setHour] = useState<number>(10);
    const [minute, setMinute] = useState<number>(0);
    const [ampm, setAmPm] = useState<'AM' | 'PM'>('AM');
    const [unknownTime, setUnknownTime] = useState(false);

    const [gender, setGender] = useState<'male' | 'female'>('male');

    // City Search State
    const [cityQuery, setCityQuery] = useState('');
    const [cityResults, setCityResults] = useState<CityResult[]>([]);
    const [selectedCity, setSelectedCity] = useState<CityResult | null>(null);
    const [isSearching, setIsSearching] = useState(false);
    const [showCityResults, setShowCityResults] = useState(false);

    // Policy Modal State
    const [policyType, setPolicyType] = useState<'privacy' | 'refund' | 'terms' | null>(null);

    // ... (rest of the file until footer)


    useEffect(() => {
        const timer = setTimeout(async () => {
            if (cityQuery.length >= 2 && !selectedCity) {
                setIsSearching(true);
                const results = await searchCitiesAction(cityQuery);
                setCityResults(results);
                setIsSearching(false);
                setShowCityResults(true);
            } else if (cityQuery.length < 2) {
                setCityResults([]);
                setShowCityResults(false);
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [cityQuery, selectedCity]);

    // Generate days dynamically based on Year/Month
    const getDaysInMonth = (y: number, m: number) => new Date(y, m, 0).getDate();
    const daysInCurrentMonth = getDaysInMonth(year, month);
    const dynamicDays = Array.from({ length: daysInCurrentMonth }, (_, i) => i + 1);

    // Auto-adjust day if selected day exceeds new month length
    useEffect(() => {
        if (day > daysInCurrentMonth) {
            setDay(daysInCurrentMonth);
        }
    }, [year, month, daysInCurrentMonth, day]);

    const handleCitySelect = (city: CityResult) => {
        setSelectedCity(city);
        setCityQuery(`${city.name}, ${city.country}`);
        setShowCityResults(false);
    };

    const handleCityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCityQuery(e.target.value);
        setSelectedCity(null); // Reset selection on edit
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!selectedCity) {
            alert('Please select a birth city to determine timezone.');
            return;
        }

        // Format Date: YYYY-MM-DD
        const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

        // Format Time: HH:mm (24-hour)
        let hour24 = hour;
        if (ampm === 'PM' && hour !== 12) hour24 += 12;
        if (ampm === 'AM' && hour === 12) hour24 = 0;
        const timeStr = `${String(hour24).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;

        const params = new URLSearchParams();
        params.set('date', dateStr);
        params.set('gender', gender);
        params.set('city', selectedCity.name);
        params.set('country', selectedCity.country);
        params.set('tz', selectedCity.timezone);

        if (unknownTime) {
            // V13: Use default 10:00 AM for unknown time to generate full report
            params.set('time', '10:00');
        } else {
            params.set('time', timeStr);
        }

        router.push(`/result?${params.toString()}`);
    };

    const SelectClass = "w-full bg-zinc-900/50 backdrop-blur-md text-white border border-white/10 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/50 outline-none appearance-none cursor-pointer hover:bg-white/5 hover:border-white/30 transition-all font-mono";

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto space-y-8 glass-panel p-8 rounded-3xl border border-white/5 relative z-10 shadow-2xl">
            <div className="text-center space-y-2 mb-8">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4 ring-1 ring-primary/30">
                    <Sparkles className="w-5 h-5" />
                </div>
                <h2 className="text-3xl font-light tracking-[0.2em] text-white uppercase font-serif">ZhiWei Astrology</h2>
                <p className="text-white/40 text-sm tracking-wide">Enter your birth details to reveal the stars</p>
            </div>

            {/* Date Row */}
            <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest text-primary font-bold ml-1 flex items-center gap-2">
                    <Calendar className="w-3 h-3" /> Birth Date
                </label>
                <div className="grid grid-cols-10 gap-2">
                    <div className="col-span-3 relative">
                        <select
                            value={year}
                            onChange={(e) => setYear(Number(e.target.value))}
                            className={SelectClass}
                        >
                            {years.map(y => <option key={y} value={y}>{y}</option>)}
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/20">▼</div>
                    </div>
                    <div className="col-span-4 relative">
                        <select
                            value={month}
                            onChange={(e) => setMonth(Number(e.target.value))}
                            className={SelectClass}
                        >
                            {months.map(m => <option key={m} value={m}>{new Date(2000, m - 1, 1).toLocaleString('en-US', { month: 'long' })}</option>)}
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/20">▼</div>
                    </div>
                    <div className="col-span-3 relative">
                        <select
                            value={day}
                            onChange={(e) => setDay(Number(e.target.value))}
                            className={SelectClass}
                        >
                            {dynamicDays.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/20">▼</div>
                    </div>
                </div>
            </div>

            {/* Gender & City */}
            <div className="space-y-6">
                <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-widest text-primary font-bold ml-1">Gender</label>
                    <div className="flex bg-zinc-900/50 rounded-xl p-1.5 border border-white/10">
                        <button
                            type="button"
                            onClick={() => setGender('male')}
                            className={cn(
                                "flex-1 py-2.5 text-xs uppercase tracking-wider font-bold rounded-lg transition-all duration-300",
                                gender === 'male' ? "bg-primary text-white shadow-[0_0_15px_rgba(167,139,250,0.3)]" : "text-white/30 hover:text-white hover:bg-white/5"
                            )}
                        >
                            Male
                        </button>
                        <button
                            type="button"
                            onClick={() => setGender('female')}
                            className={cn(
                                "flex-1 py-2.5 text-xs uppercase tracking-wider font-bold rounded-lg transition-all duration-300",
                                gender === 'female' ? "bg-primary text-white shadow-[0_0_15px_rgba(167,139,250,0.3)]" : "text-white/30 hover:text-white hover:bg-white/5"
                            )}
                        >
                            Female
                        </button>
                    </div>
                </div>

                {/* City Search */}
                <div className="space-y-3 relative">
                    <label className="text-[10px] uppercase tracking-widest text-primary font-bold ml-1 flex items-center gap-2">
                        <MapPin className="w-3 h-3" /> Birth City
                    </label>
                    <div className="relative group">
                        <input
                            type="text"
                            required
                            placeholder="Enter city name..."
                            value={cityQuery}
                            onChange={handleCityChange}
                            onFocus={() => setShowCityResults(true)}
                            className="w-full bg-zinc-900/50 text-white placeholder:text-white/20 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-zinc-900 transition-all font-mono text-sm"
                        />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-50 group-focus-within:opacity-100 transition-opacity">
                            {isSearching ? (
                                <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                            ) : (
                                <MapPin className="w-4 h-4 text-white/20" />
                            )}
                        </div>
                    </div>

                    {/* City Results Dropdown */}
                    {showCityResults && cityResults.length > 0 && (
                        <div className="absolute z-50 w-full mt-2 bg-zinc-950/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl max-h-60 overflow-y-auto overflow-x-hidden thin-scrollbar">
                            {cityResults.map((city, i) => (
                                <div
                                    key={i}
                                    onClick={() => handleCitySelect(city)}
                                    className="px-4 py-3 hover:bg-primary/20 cursor-pointer text-white transition-colors border-b border-white/5 last:border-0 flex justify-between items-center group"
                                >
                                    <div>
                                        <div className="font-medium text-white group-hover:text-primary transition-colors">{city.name}</div>
                                        <div className="text-[10px] text-white/40 uppercase tracking-wide">{city.country}</div>
                                    </div>
                                    <div className="text-[10px] font-mono text-white/30 bg-white/5 px-2 py-1 rounded">{city.timezone}</div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Time & Unknown check */}
            <div className="space-y-4 pt-4 border-t border-white/5">
                <label className="text-[10px] uppercase tracking-widest text-primary font-bold ml-1 flex items-center gap-2">
                    <Clock className="w-3 h-3" /> Birth Time
                </label>

                <div className={cn("grid grid-cols-3 gap-2 transition-opacity duration-300", unknownTime && "opacity-30 pointer-events-none grayscale")}>
                    <div className="relative">
                        <select
                            value={hour}
                            onChange={(e) => setHour(Number(e.target.value))}
                            className={SelectClass}
                        >
                            {hours.map(h => <option key={h} value={h}>{h}</option>)}
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/20">▼</div>
                    </div>
                    <div className="relative">
                        <select
                            value={minute}
                            onChange={(e) => setMinute(Number(e.target.value))}
                            className={SelectClass}
                        >
                            {minutes.map(m => <option key={m} value={m}>{String(m).padStart(2, '0')}</option>)}
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/20">▼</div>
                    </div>
                    <div className="flex bg-zinc-900/50 rounded-xl border border-white/10 p-1">
                        <button type="button" onClick={() => setAmPm('AM')} className={cn("flex-1 text-xs font-bold rounded-lg transition-colors", ampm === 'AM' ? "bg-white text-black" : "text-white/40 hover:text-white")}>AM</button>
                        <button type="button" onClick={() => setAmPm('PM')} className={cn("flex-1 text-xs font-bold rounded-lg transition-colors", ampm === 'PM' ? "bg-white text-black" : "text-white/40 hover:text-white")}>PM</button>
                    </div>
                </div>

                <label className="flex items-center space-x-3 cursor-pointer group select-none">
                    <div className={cn(
                        "w-5 h-5 rounded-md border border-white/20 flex items-center justify-center transition-all bg-zinc-900/50",
                        unknownTime ? "bg-primary border-primary text-white" : "group-hover:border-primary/50 text-transparent"
                    )}>
                        <Sparkles className="w-3 h-3" />
                    </div>
                    <input
                        type="checkbox"
                        className="hidden"
                        checked={unknownTime}
                        onChange={(e) => setUnknownTime(e.target.checked)}
                    />
                    <span className="text-xs text-white/60 group-hover:text-white transition-colors uppercase tracking-wider">
                        I don't know the exact time <span className="normal-case text-white/40 ml-1">(Without an exact time, some parts of the chart may be less reliable.)</span>
                    </span>
                </label>
            </div>

            <button type="submit" className="w-full bg-gradient-to-r from-primary to-indigo-600 hover:from-primary/90 hover:to-indigo-600/90 text-white font-bold py-4 rounded-xl shadow-[0_0_30px_rgba(79,70,229,0.3)] hover:shadow-[0_0_50px_rgba(79,70,229,0.5)] transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-xs group">
                <span>Reveal Your Destiny</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="text-center text-[10px] text-white/30 mt-6 leading-relaxed px-4">
                By revealing your destiny, I agree to the{' '}
                <button
                    type="button"
                    onClick={() => setPolicyType('terms')}
                    className="underline hover:text-white/60 transition-colors"
                >
                    Terms of Service
                </button>
                ,{' '}
                <button
                    type="button"
                    onClick={() => setPolicyType('privacy')}
                    className="underline hover:text-white/60 transition-colors"
                >
                    Privacy Policy
                </button>
                {', and '}
                <button
                    type="button"
                    onClick={() => setPolicyType('refund')}
                    className="underline hover:text-white/60 transition-colors"
                >
                    Refund Policy
                </button>
                .
            </div>

            <PolicyModal type={policyType} onClose={() => setPolicyType(null)} />
        </form>
    );
}

