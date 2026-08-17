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
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] flex flex-col transition-colors duration-200">
      {/* Top Header */}
      <header className="sticky top-0 z-40 w-full border-b border-[var(--border-default)] bg-[var(--bg-surface)]/80 backdrop-blur-md px-6 py-3.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center shadow-md">
              <FileText size={16} className="text-white" />
            </div>
            <span className="font-extrabold text-base tracking-tight text-[var(--text-primary)]">
              ResuMate
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/auth/login"
              className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] px-3 py-2 rounded-lg hover:bg-[var(--bg-subtle)] transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/auth/register"
              className="text-xs font-semibold text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 px-4 py-2 rounded-lg shadow-sm transition-all"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative px-6 pt-16 pb-20 max-w-6xl mx-auto text-center overflow-hidden">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 dark:text-orange-400 text-xs font-semibold mb-6 animate-fade-in">
            <Sparkles size={14} /> Next-Gen AI Resume Platform
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[var(--text-primary)] leading-[1.1] max-w-4xl mx-auto mb-6">
            Build a Resume That <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 bg-clip-text text-transparent">
              Gets You Hired Fast.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto mb-8 leading-relaxed">
            Create ATS-friendly, professional resumes with AI-powered content assistance, 6 modern templates, custom typography, and instant A4 PDF export.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            <Link
              href="/auth/register"
              className="inline-flex items-center gap-2 text-sm font-bold text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 px-6 py-3.5 rounded-xl shadow-lg hover:shadow-orange-500/20 transition-all cursor-pointer"
            >
              Get Started Free <ArrowRight size={16} />
            </Link>
            <Link
              href="/auth/login"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-default)] hover:bg-[var(--bg-subtle)] px-6 py-3.5 rounded-xl transition-all cursor-pointer shadow-sm"
            >
              Sign In to Account
            </Link>
          </div>

          {/* Interactive Feature Visual Preview Mockup */}
          <div className="relative max-w-4xl mx-auto rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-2xl p-4 sm:p-6 text-left overflow-hidden">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[var(--border-default)]">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <span className="text-xs text-[var(--text-tertiary)] ml-2">resumeai.app/editor</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[var(--accent-text)] font-semibold bg-orange-500/10 px-2.5 py-1 rounded-full border border-orange-500/20">
                <ShieldCheck size={13} /> 98% ATS Score
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-default)] space-y-2">
                <div className="text-xs font-semibold uppercase text-[var(--text-tertiary)] tracking-wider">AI Content Assistant</div>
                <div className="text-xs font-medium text-[var(--text-primary)]">"Built scalable microservices API reducing latency by 45%."</div>
                <div className="inline-flex items-center gap-1 text-[11px] text-orange-600 font-semibold pt-1">
                  <Sparkles size={11} /> AI Suggested Improvement
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-default)] space-y-2">
                <div className="text-xs font-semibold uppercase text-[var(--text-tertiary)] tracking-wider">Templates & Typography</div>
                <div className="flex gap-1.5 pt-1">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-orange-500 text-white font-medium">Inter</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[var(--bg-muted)] text-[var(--text-secondary)] font-medium">Roboto</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[var(--bg-muted)] text-[var(--text-secondary)] font-medium">Poppins</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-default)] space-y-2">
                <div className="text-xs font-semibold uppercase text-[var(--text-tertiary)] tracking-wider">Print-Ready PDF</div>
                <div className="flex items-center justify-between text-xs text-[var(--text-primary)] font-medium">
                  <span>High-DPI A4 Export</span>
                  <CheckCircle2 size={15} className="text-green-500" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Cards Grid */}
        <section className="px-6 py-16 bg-[var(--bg-surface)] border-t border-[var(--border-default)]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                Everything You Need to Land Your Next Role
              </h2>
              <p className="text-sm text-[var(--text-secondary)] mt-2">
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

      {/* Footer */}
      <footer className="border-t border-[var(--border-default)] py-8 px-6 text-center text-xs text-[var(--text-tertiary)] bg-[var(--bg-base)]">
        <p>© {new Date().getFullYear()} ResuMate. All rights reserved.</p>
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
    <div className="p-6 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-base)] hover:border-[var(--border-strong)] transition-all space-y-3">
      <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-base font-bold text-[var(--text-primary)]">{title}</h3>
      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{description}</p>
    </div>
  );
}