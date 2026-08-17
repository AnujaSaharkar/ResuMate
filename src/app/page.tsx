import Link from "next/link";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import {
  FileText,
  Sparkles,
  ShieldCheck,
  Layout,
  Type,
  Download,
  ArrowRight,
  BarChart2,
  CheckCircle2,
  Phone,
  ChevronDown,
  ExternalLink,
  RefreshCw,
  Star,
  Users,
  Check,
  Zap,
} from "lucide-react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  // If already authenticated, redirect to dashboard
  if (token) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] flex flex-col font-sans transition-colors duration-200">
      {/* 1. Top Announcement / Contact Header Bar */}
      <div className="w-full bg-[#0a192f] dark:bg-stone-950 text-slate-200 text-xs py-2 px-4 text-center border-b border-slate-800 flex items-center justify-center gap-2">
        <Phone size={13} className="text-amber-400" />
        <span className="font-medium tracking-wide">Call Us: (252) 555-0126</span>
        <span className="hidden sm:inline text-slate-500">|</span>
        <span className="hidden sm:inline text-slate-300">24/7 AI Resume Assistant Available</span>
      </div>

      {/* 2. Main Navigation Header */}
      <header className="sticky top-0 z-40 w-full border-b border-[var(--border-default)] bg-[var(--bg-surface)]/90 backdrop-blur-md px-4 sm:px-8 py-3.5 transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-500 flex items-center justify-center shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform">
              <FileText size={18} className="text-white" />
            </div>
            <span className="font-black text-lg tracking-tight text-[var(--text-primary)]">
              Resu<span className="text-orange-500">Mate</span>
            </span>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-[var(--text-secondary)]">
            <Link href="/" className="text-orange-500 font-bold hover:text-orange-600 transition-colors">
              Home
            </Link>
            <a href="#about" className="hover:text-[var(--text-primary)] transition-colors">
              About Us
            </a>
            <div className="relative group flex items-center gap-1 cursor-pointer hover:text-[var(--text-primary)] transition-colors">
              <span>Resumes</span>
              <ChevronDown size={13} />
            </div>
            <a href="#criteria" className="hover:text-[var(--text-primary)] transition-colors">
              Selection Criteria
            </a>
            <a href="#features" className="hover:text-[var(--text-primary)] transition-colors">
              Prices
            </a>
          </nav>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/auth/login"
              className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] px-3 py-2 rounded-lg hover:bg-[var(--bg-subtle)] transition-colors"
            >
              Log In
            </Link>
            <Link
              href="/auth/register"
              className="text-xs font-bold text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 px-4 sm:px-5 py-2.5 rounded-full shadow-md shadow-orange-500/20 hover:shadow-lg transition-all"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      {/* 3. Hero Main Section Wrapper */}
      <main className="flex-1">
        <section className="relative px-4 sm:px-6 pt-10 pb-16 max-w-7xl mx-auto overflow-hidden">
          {/* Light Blue & Warm Gradient Hero Container Card */}
          <div className="relative rounded-3xl bg-gradient-to-b from-sky-100/70 via-sky-50/30 to-white dark:from-orange-950/20 dark:via-stone-900/40 dark:to-[var(--bg-surface)] border border-sky-200/60 dark:border-stone-800/80 shadow-xl px-6 sm:px-12 pt-12 pb-14 text-center overflow-hidden">
            
            {/* Vector Wave Lines Background (Left side decor) */}
            <div className="absolute top-0 left-0 bottom-0 w-1/2 pointer-events-none opacity-40 dark:opacity-20 overflow-hidden">
              <svg className="w-full h-full text-sky-400 dark:text-orange-500" viewBox="0 0 400 600" fill="none" preserveAspectRatio="none">
                <path d="M-80,40 C60,160 160,40 260,220 C360,400 160,480 260,580" stroke="currentColor" strokeWidth="1.8" strokeDasharray="5 5" />
                <path d="M-120,100 C20,220 120,100 220,280 C320,460 120,540 220,640" stroke="currentColor" strokeWidth="1.8" />
                <path d="M-160,160 C-20,280 80,160 180,340 C280,520 80,600 180,700" stroke="currentColor" strokeWidth="1.8" strokeDasharray="8 8" />
              </svg>
            </div>

            {/* Vector Wave Lines Background (Right side decor) */}
            <div className="absolute top-0 right-0 bottom-0 w-1/3 pointer-events-none opacity-30 dark:opacity-15 overflow-hidden">
              <svg className="w-full h-full text-sky-300 dark:text-amber-500" viewBox="0 0 300 600" fill="none" preserveAspectRatio="none">
                <path d="M100,20 C180,120 220,40 320,180 C420,320 220,420 320,520" stroke="currentColor" strokeWidth="1.5" />
                <path d="M140,80 C220,180 260,100 360,240 C460,380 260,480 360,580" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
              </svg>
            </div>

            {/* Main Headline */}
            <h1 className="relative z-10 text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15] max-w-4xl mx-auto mb-5">
              The{" "}
              <span className="relative inline-block text-orange-500 dark:text-orange-400">
                Resume
                {/* Hand-drawn Swoosh Underline SVG */}
                <svg
                  className="absolute -bottom-2 sm:-bottom-3 left-0 w-full h-3 sm:h-4 text-sky-500 dark:text-orange-400 overflow-visible"
                  viewBox="0 0 160 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M 3 14 Q 40 4 80 14 T 157 8"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              to get your Dream job
            </h1>

            {/* Subtitle */}
            <p className="relative z-10 text-sm sm:text-base md:text-lg text-slate-600 dark:text-stone-300 font-medium max-w-xl mx-auto mb-8">
              Create an impressive resume in minutes. Free to Download
            </p>

            {/* Primary CTA Button */}
            <div className="relative z-10 flex flex-col items-center gap-4 mb-12">
              <Link
                href="/auth/register"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-sm sm:text-base shadow-xl shadow-orange-500/30 hover:scale-105 transition-all cursor-pointer"
              >
                Create My Resume
              </Link>

              {/* Social Proof Line */}
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-stone-300">
                <ShieldCheck size={16} className="text-amber-500" />
                <span>Trusted by 1.5M+ job finder worldwide</span>
              </div>
            </div>

            {/* 4. Triple Overlapping Resume Cards Showcase */}
            <div className="relative z-10 max-w-4xl mx-auto pt-4 pb-2">
              <div className="flex items-center justify-center gap-3 sm:gap-6 relative">
                
                {/* Left Resume Card (Dark Navy Theme) */}
                <div className="w-56 sm:w-64 h-72 rounded-2xl bg-slate-900 text-white shadow-xl border border-slate-800 p-4 transform -rotate-3 hover:rotate-0 transition-transform duration-300 hidden md:flex flex-col gap-3 shrink-0 text-left opacity-90 hover:opacity-100">
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
                    <div className="w-10 h-10 rounded-full bg-slate-700 overflow-hidden flex items-center justify-center font-bold text-xs text-amber-400">
                      JG
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">JANE GREEN</div>
                      <div className="text-[10px] text-slate-400">UI/UX Designer</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 w-3/4 rounded bg-slate-700" />
                    <div className="h-1.5 w-full rounded bg-slate-800" />
                    <div className="h-1.5 w-5/6 rounded bg-slate-800" />
                  </div>
                  <div className="pt-2 border-t border-slate-800 space-y-1.5">
                    <div className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">Experience</div>
                    <div className="h-2 w-2/3 rounded bg-slate-700" />
                    <div className="h-1.5 w-full rounded bg-slate-800" />
                    <div className="h-1.5 w-4/5 rounded bg-slate-800" />
                  </div>
                </div>

                {/* Center Featured Resume Card */}
                <div className="w-72 sm:w-80 h-[340px] sm:h-[360px] rounded-2xl bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 shadow-2xl border border-stone-200 dark:border-stone-800 p-5 z-20 transform sm:-translate-y-2 hover:translate-y-0 transition-transform duration-300 flex flex-col justify-between text-left relative">
                  <div>
                    {/* Header profile area */}
                    <div className="flex items-center gap-3.5 pb-4 mb-4 border-b border-stone-100 dark:border-stone-800">
                      <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm shadow-md border-2 border-orange-500">
                        SD
                      </div>
                      <div>
                        <div className="text-xs font-black tracking-wider text-slate-900 dark:text-white uppercase">
                          SHERLOCK DECKARD ADKINS
                        </div>
                        <div className="text-[11px] font-semibold text-orange-500">
                          Senior Product Designer
                        </div>
                      </div>
                    </div>

                    {/* Section details */}
                    <div className="space-y-3">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">
                          Work History
                        </div>
                        <div className="text-xs font-bold text-slate-800 dark:text-stone-200">
                          Lead UI Designer &bull; Tech Corp
                        </div>
                        <div className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 leading-snug">
                          Led design system migration improving velocity by 35%. Designed multi-platform web application.
                        </div>
                      </div>

                      <div className="pt-2 border-t border-stone-100 dark:border-stone-800">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1.5">
                          Core Skills
                        </div>
                        <div className="flex flex-wrap gap-1">
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 font-semibold border border-orange-500/20">
                            Figma
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-stone-800 text-slate-700 dark:text-stone-300 font-semibold">
                            Next.js
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-stone-800 text-slate-700 dark:text-stone-300 font-semibold">
                            Tailwind CSS
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-stone-400 pt-2 border-t border-stone-100 dark:border-stone-800">
                    <span>ATS Verified Layout</span>
                    <span className="text-green-500 font-bold flex items-center gap-1">
                      <CheckCircle2 size={13} /> Ready
                    </span>
                  </div>
                </div>

                {/* Right Resume Card */}
                <div className="w-56 sm:w-64 h-72 rounded-2xl bg-white dark:bg-stone-850 text-stone-900 dark:text-stone-100 shadow-xl border border-stone-200 dark:border-stone-800 p-4 transform rotate-3 hover:rotate-0 transition-transform duration-300 hidden md:flex flex-col gap-3 shrink-0 text-left opacity-90 hover:opacity-100 relative">
                  <div className="flex items-center gap-3 pb-3 border-b border-stone-100 dark:border-stone-800">
                    <div className="w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-xs">
                      PS
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">PARMINDER SINGH</div>
                      <div className="text-[10px] text-stone-400">Software Engineer</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 w-full rounded bg-stone-100 dark:bg-stone-800" />
                    <div className="h-1.5 w-4/5 rounded bg-stone-100 dark:bg-stone-800" />
                    <div className="h-1.5 w-3/4 rounded bg-stone-100 dark:bg-stone-800" />
                  </div>
                </div>

                {/* Floating Chat/ATS Bubble Top-Right */}
                <div className="absolute -top-4 right-2 sm:right-12 z-30 bg-amber-400 text-slate-950 font-bold px-3.5 py-1.5 rounded-2xl rounded-bl-none shadow-lg text-xs flex items-center gap-1.5 border border-amber-300 animate-pulse">
                  <Sparkles size={14} className="text-slate-900" />
                  <span>Great ATS score! 98%</span>
                </div>

                {/* Floating Bottom Left Badge */}
                <div className="absolute -bottom-3 left-4 sm:left-10 z-30 bg-white/95 dark:bg-stone-900/95 backdrop-blur text-xs font-semibold px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-700 shadow-lg text-stone-800 dark:text-stone-200 flex items-center gap-1.5">
                  <ExternalLink size={13} className="text-sky-500" />
                  <span>Visit site</span>
                </div>

                {/* Floating Corner Refresh Circle Icon */}
                <div className="absolute -bottom-3 right-4 sm:right-10 z-30 w-10 h-10 rounded-full bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 shadow-xl flex items-center justify-center text-orange-500 hover:rotate-180 transition-transform cursor-pointer">
                  <RefreshCw size={17} />
                </div>
              </div>
            </div>

            {/* 5. Client Logos Bar ("Our clients are employed by:") */}
            <div className="relative z-10 pt-12 border-t border-sky-200/50 dark:border-stone-800/80 mt-10">
              <p className="text-xs font-medium text-slate-500 dark:text-stone-400 mb-6 uppercase tracking-wider">
                Our clients are employed by:
              </p>

              <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 opacity-75 grayscale hover:grayscale-0 transition-all text-slate-700 dark:text-stone-300 font-bold text-sm sm:text-base">
                {/* Google Logo */}
                <div className="flex items-center gap-1 font-semibold tracking-tight text-base sm:text-lg">
                  <span className="text-blue-500">G</span>
                  <span className="text-red-500">o</span>
                  <span className="text-amber-500">o</span>
                  <span className="text-blue-500">g</span>
                  <span className="text-green-500">l</span>
                  <span className="text-red-500">e</span>
                </div>

                {/* Facebook Logo */}
                <div className="font-black tracking-tight text-slate-800 dark:text-white text-base sm:text-lg">
                  facebook
                </div>

                {/* Microsoft Logo */}
                <div className="flex items-center gap-2 font-semibold tracking-tight text-slate-700 dark:text-stone-200">
                  <div className="grid grid-cols-2 gap-0.5 w-4 h-4">
                    <div className="bg-[#f25022] w-1.5 h-1.5" />
                    <div className="bg-[#7fba00] w-1.5 h-1.5" />
                    <div className="bg-[#00a4ef] w-1.5 h-1.5" />
                    <div className="bg-[#ffb900] w-1.5 h-1.5" />
                  </div>
                  <span>Microsoft</span>
                </div>

                {/* Amazon Logo */}
                <div className="font-bold tracking-tight text-slate-800 dark:text-white text-base sm:text-lg relative">
                  amazon
                  <div className="text-amber-500 text-[10px] -mt-1 font-black">⌒</div>
                </div>

                {/* Airbnb Logo */}
                <div className="flex items-center gap-1.5 font-bold tracking-tight text-[#FF5A5F]">
                  <div className="w-4 h-4 rounded-full border-2 border-[#FF5A5F] flex items-center justify-center text-[10px]">
                    ▲
                  </div>
                  <span>airbnb</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Everything You Need Features Section */}
        <section id="features" className="px-6 py-20 bg-[var(--bg-surface)] border-t border-[var(--border-default)]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-500 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20">
                Powerful Features
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-[var(--text-primary)] mt-3">
                Everything You Need to Land Your Next Role
              </h2>
              <p className="text-sm text-[var(--text-secondary)] max-w-lg mx-auto mt-2">
                Engineered for students, developers, and working professionals.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <FeatureCard
                icon={<BarChart2 className="text-orange-500" size={22} />}
                title="ATS Score Analyzer"
                description="Get instant AI feedback on keyword optimization, structure readability, and recruiter compliance."
              />
              <FeatureCard
                icon={<Layout className="text-orange-500" size={22} />}
                title="6 Modern Templates"
                description="Choose between Classic, Modern, Minimal, Professional, Creative, and Executive design layouts."
              />
              <FeatureCard
                icon={<Type className="text-orange-500" size={22} />}
                title="Custom Typography & Styling"
                description="Customize resume font family, accent color swatches, layout spacing, and profile photo frames."
              />
              <FeatureCard
                icon={<Sparkles className="text-orange-500" size={22} />}
                title="AI Writer & Bullet Generator"
                description="Generate punchy bullet points, executive summaries, and technical skills tailored to job titles."
              />
              <FeatureCard
                icon={<Download className="text-orange-500" size={22} />}
                title="Instant High-DPI PDF Download"
                description="Download multi-page print-ready A4 PDFs matching live preview layouts accurately."
              />
              <FeatureCard
                icon={<ShieldCheck className="text-orange-500" size={22} />}
                title="100% Private & Persistent"
                description="Your resume data is stored securely and synced across devices with full backward compatibility."
              />
            </div>
          </div>
        </section>
      </main>

      {/* 7. Footer */}
      <footer className="border-t border-[var(--border-default)] py-8 px-6 text-center text-xs text-[var(--text-tertiary)] bg-[var(--bg-base)]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-orange-500 flex items-center justify-center text-white font-bold text-xs">
              R
            </div>
            <span className="font-bold text-[var(--text-primary)]">ResuMate</span>
          </div>
          <p>© {new Date().getFullYear()} ResuMate. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#about" className="hover:underline">Privacy Policy</a>
            <a href="#criteria" className="hover:underline">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="p-6 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-base)] hover:border-[var(--border-strong)] transition-all space-y-3 shadow-sm hover:shadow-md">
      <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-base font-bold text-[var(--text-primary)]">{title}</h3>
      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{description}</p>
    </div>
  );
}