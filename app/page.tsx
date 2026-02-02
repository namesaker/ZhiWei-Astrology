import Image from "next/image";
import InputForm from '@/components/InputForm';

export default function Home() {
  return (
    <main className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,0,255,0.2),rgba(0,0,0,0)_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(50,50,150,0.1),rgba(0,0,0,0)_40%)]" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="relative z-10 w-full max-w-4xl flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl font-light text-center mb-2 tracking-tighter text-white">
          <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
            Zi Wei Dou Shu
          </span>
        </h1>
        <p className="text-white/40 mb-12 uppercase tracking-[0.3em] text-xs md:text-sm">
          Ancient Imperial Astrology
        </p>

        <InputForm />
      </div>
    </main>
  );
}
