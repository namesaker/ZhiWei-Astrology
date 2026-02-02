import { Suspense } from 'react';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { generateChart, Gender } from '@/lib/astrology';
import { getDateFromInput } from '@/lib/time';
import { inputsFromDate, generateUnknownInputs } from '@/lib/chart-utils';

function ResultLoading() {
    return (
        <div className="min-h-screen flex items-center justify-center text-white">
            <div className="animate-pulse flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                <p className="tracking-widest uppercase text-xs opacity-70">Calculating Destiny...</p>
            </div>
        </div>
    );
}

// Main Content Component
async function ResultContent({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
    const params = await searchParams;
    const date = params['date'] as string;
    const time = params['time'] as string;
    const unknownStr = params['unknown'] as string;
    const tz = params['tz'] as string;
    const city = params['city'] as string;
    const gender = params['gender'] as string;

    if (!date || !city || !tz || !gender) {
        redirect('/');
    }

    const isUnknown = unknownStr === 'true';
    const birthDate = getDateFromInput(date, time || '12:00', tz);

    // Components
    const UnknownView = (await import('@/components/UnknownView')).default;
    const ResultClientLayout = (await import('@/components/ResultClientLayout')).default;

    if (isUnknown) {
        const unknownInputs = generateUnknownInputs(birthDate, gender as Gender);
        return (
            <div className="w-full flex flex-col items-center">
                <h2 className="text-2xl mb-2 text-white font-light tracking-widest uppercase">Uncertain Birth Time</h2>
                <p className="mb-8 text-white/50 text-sm">Generated {unknownInputs.length} possibilities for {date}</p>
                <UnknownView inputs={unknownInputs} />
            </div>
        );
    } else {
        // Prepare safe input data for client components
        const inputData = inputsFromDate(birthDate, gender as Gender);

        return (
            <ResultClientLayout input={inputData} />
        );
    }
}

export default async function ResultPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
    // Unwrapping searchParams if needed (Next.js 15 might require await request.searchParams? 
    // No, Page props searchParams is a promise in recent canary, but let's assume standard behavior or fix if errors)
    // Next 15: searchParams is a Promise.

    return (
        <main className="min-h-screen bg-neutral-950 p-4 font-sans">
            <header className="mb-8 flex items-center gap-4">
                <Link href="/" className="text-white/50 hover:text-white transition-colors flex items-center gap-3">
                    <ArrowLeft className="w-5 h-5" />
                    <span className="text-sm tracking-widest uppercase font-bold">Back</span>
                </Link>
            </header>

            <Suspense fallback={<ResultLoading />}>
                <ResultContent searchParams={searchParams} />
            </Suspense>
        </main>
    );
}
