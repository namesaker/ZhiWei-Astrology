'use client';

import { useState } from 'react';
import { ChartInput } from '@/lib/chart-utils';
import AstrolabeView from '@/components/AstrolabeView';
import DaXianView from '@/components/DaXianView';
import LiuNianView from '@/components/LiuNianView';
import PolicyModal from '@/components/PolicyModal';
import { Lock, X } from 'lucide-react';

export default function ResultClientLayout({ input }: { input: ChartInput }) {
    const [isLocked, setIsLocked] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [policyType, setPolicyType] = useState<'privacy' | 'refund' | 'terms' | null>(null);

    const handleUnlockRequest = () => {
        setShowModal(true);
    };

    const handleActualUnlock = () => {
        // In a real app, this would trigger Stripe/Payment
        // For now, we simulate success
        setIsLocked(false);
        setShowModal(false);
    };

    return (
        <div className="w-full max-w-6xl mx-auto flex flex-col gap-12 pb-20">

            {/* Module 1: Destiny Plate (Always Unlocked) */}
            <section className="bg-zinc-950 rounded-3xl p-1 md:p-8">
                <AstrolabeView input={input} />
            </section>

            {/* Module 2: DaXian (Locked) */}
            <section className="bg-secondary/20 border border-white/5 rounded-3xl p-6 md:p-8 backdrop-blur-sm relative">
                <DaXianView input={input} isLocked={isLocked} onUnlock={handleUnlockRequest} />
            </section>

            {/* Module 3: LiuNian (Locked) */}
            <section className="bg-secondary/20 border border-white/5 rounded-3xl p-6 md:p-8 backdrop-blur-sm relative">
                <LiuNianView input={input} isLocked={isLocked} onUnlock={handleUnlockRequest} />
            </section>

            {/* PAYWALL MODAL */}
            {showModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowModal(false)} />

                    <div className="relative bg-zinc-900 border border-white/10 rounded-2xl w-full max-w-md p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="flex flex-col items-center text-center space-y-6">
                            <div className="w-16 h-16 bg-indigo-500/10 rounded-full flex items-center justify-center mb-2">
                                <Lock className="w-8 h-8 text-indigo-400" />
                            </div>

                            <div className="space-y-2">
                                <h3 className="text-2xl font-bold text-white">Unlock Full Report</h3>
                                <p className="text-white/60 text-sm leading-relaxed">
                                    Gain immediate access to your detailed Decade (DaXian) and Monthly (LiuNian) forecasts.
                                </p>
                            </div>

                            <button
                                onClick={handleActualUnlock}
                                className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-bold tracking-wide shadow-lg shadow-indigo-900/20 transform hover:scale-[1.02] transition-all"
                            >
                                Unlock DaXian + LiuNian Full Report for only $4.99
                            </button>

                            <p className="text-[10px] text-white/30 uppercase tracking-widest mb-4">
                                One-time payment • Lifetime access
                            </p>
                            <div className="flex gap-2 text-[10px] text-white/30">
                                <button onClick={() => setPolicyType('terms')} className="hover:text-white underline transition-colors">Terms of Service</button>
                                <span>•</span>
                                <button onClick={() => setPolicyType('privacy')} className="hover:text-white underline transition-colors">Privacy Policy</button>
                                <span>•</span>
                                <button onClick={() => setPolicyType('refund')} className="hover:text-white underline transition-colors">Refund Policy</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <PolicyModal type={policyType} onClose={() => setPolicyType(null)} />

        </div>
    );
}
