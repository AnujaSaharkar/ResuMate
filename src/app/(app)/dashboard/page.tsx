"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  PlusCircle,
  FileText,
  BarChart2,
  Clock,
  ArrowRight,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { resumeService } from "@/services/resume.service";
import { ResumeListItem } from "@/types/frontend.types";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Spinner } from "@/components/ui/Spinner";
import { ResumeCard } from "@/components/resume/ResumeCard";

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [resumes, setResumes] = useState<ResumeListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    loadResumes();
  }, []);

  async function loadResumes() {
    try {
      const data = await resumeService.listResumes();
      setResumes(data);
    } catch {
      // silently fail — show empty state
    } finally {
      setLoading(false);
    }
  }

  async function createNewResume() {
    setCreating(true);
    try {
      const resume = await resumeService.createResume();
      router.push(`/resumes/${resume._id}`);
    } catch (err) {
      console.error(err);
    } finally {
      setCreating(false);
    }
  }

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto animate-fade-in">
      {/* Premium Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-orange-500/10 via-amber-500/5 to-transparent border border-orange-500/20 p-6 lg:p-8 mb-8 shadow-sm">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 dark:text-orange-400 text-xs font-semibold mb-3">
            <Sparkles size={13} /> AI-Powered Resume Engine
          </div>
          <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] leading-tight mb-2">
            Build a Resume That Gets Noticed.
          </h1>
          <p className="text-sm lg:text-base text-[var(--text-secondary)] leading-relaxed mb-6">
            Create an ATS-friendly, professional resume with AI-powered writing assistance, custom typography, and 6 modern templates.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              size="lg"
              loading={creating}
              onClick={createNewResume}
              leftIcon={<PlusCircle size={17} />}
              className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-md border-none font-semibold"
            >
              Create New Resume
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() => router.push("/resumes")}
              leftIcon={<Sparkles size={15} />}
            >
              Explore Templates
            </Button>
          </div>
        </div>

        {/* Decorative background accent */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-orange-500/10 to-transparent pointer-events-none rounded-r-2xl hidden md:block" />
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard
          icon={<FileText size={18} />}
          label="Total Resumes"
          value={String(resumes.length)}
        />
        <StatCard
          icon={<TrendingUp size={18} />}
          label="AI Features"
          value="6"
          sublabel="Available"
        />
        <StatCard
          icon={<BarChart2 size={18} />}
          label="ATS Analysis"
          value="Ready"
          sublabel="Analyze any resume"
        />
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
        <QuickAction
          icon={<PlusCircle size={18} />}
          title="Create New Resume"
          description="Start from scratch with AI assistance"
          loading={creating}
          onClick={createNewResume}
        />
        <QuickAction
          icon={<BarChart2 size={18} />}
          title="Analyze ATS Score"
          description="Check how well your resume passes ATS systems"
          onClick={() => router.push("/ats")}
        />
      </div>

      {/* Recent resumes */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-[var(--text-primary)]">
            Recent Resumes
          </h2>
          {resumes.length > 0 && (
            <Link
              href="/resumes"
              className="text-xs text-[var(--accent-text)] hover:underline flex items-center gap-1"
            >
              View all <ArrowRight size={12} />
            </Link>
          )}
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Spinner size="md" />
          </div>
        ) : resumes.length === 0 ? (
          <EmptyState
            icon={<FileText size={22} />}
            title="No resumes yet"
            description="Create your first resume to get started. Our AI will help you craft each section."
            actionLabel="Create Resume"
            onAction={createNewResume}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {resumes.slice(0, 6).map((resume) => (
              <ResumeCard key={resume._id} resume={resume} onRefresh={loadResumes} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ---- Sub-components ----

function StatCard({
  icon,
  label,
  value,
  sublabel,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sublabel?: string;
}) {
  return (
    <Card padding="md" className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-lg bg-[var(--accent-subtle)] flex items-center justify-center text-[var(--accent)]">
        {icon}
      </div>
      <div>
        <p className="text-[11px] text-[var(--text-tertiary)] uppercase tracking-wide font-medium">
          {label}
        </p>
        <p className="text-lg font-semibold text-[var(--text-primary)] leading-tight">
          {value}
        </p>
        {sublabel && (
          <p className="text-[11px] text-[var(--text-tertiary)]">{sublabel}</p>
        )}
      </div>
    </Card>
  );
}

function QuickAction({
  icon,
  title,
  description,
  onClick,
  loading,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
  loading?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="card p-4 text-left hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-md)] transition-all duration-150 cursor-pointer group disabled:opacity-60 disabled:cursor-not-allowed w-full"
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-[var(--accent-subtle)] flex items-center justify-center text-[var(--accent)] flex-shrink-0 group-hover:bg-[var(--accent)] group-hover:text-white transition-colors duration-150">
          {loading ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            icon
          )}
        </div>
        <div>
          <p className="text-sm font-medium text-[var(--text-primary)]">{title}</p>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">{description}</p>
        </div>
      </div>
    </button>
  );
}
