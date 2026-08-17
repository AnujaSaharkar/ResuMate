"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PlusCircle, FileText, Clock, ExternalLink } from "lucide-react";
import { resumeService } from "@/services/resume.service";
import { ResumeListItem } from "@/types/frontend.types";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Spinner } from "@/components/ui/Spinner";
import { ResumeCard } from "@/components/resume/ResumeCard";

export default function ResumesPage() {
  const router = useRouter();
  const [resumes, setResumes] = useState<ResumeListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadResumes();
  }, []);

  async function loadResumes() {
    try {
      const data = await resumeService.listResumes();
      setResumes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load resumes");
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
      setError(err instanceof Error ? err.message : "Failed to create resume");
      setCreating(false);
    }
  }

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto animate-fade-in">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--text-primary)]">
            My Resumes
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {resumes.length > 0
              ? `${resumes.length} resume${resumes.length !== 1 ? "s" : ""} saved`
              : "No resumes yet"}
          </p>
        </div>
        <Button
          variant="primary"
          size="md"
          loading={creating}
          onClick={createNewResume}
          leftIcon={<PlusCircle size={15} />}
        >
          New Resume
        </Button>
      </div>

      {error && (
        <div className="mb-6 px-4 py-3 rounded-md bg-[var(--error-subtle)] border border-[var(--error)]/20 text-sm text-[var(--error)]">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-20">
          <Spinner size="lg" />
        </div>
      ) : resumes.length === 0 ? (
        <EmptyState
          icon={<FileText size={22} />}
          title="No resumes yet"
          description="Create your first AI-powered resume. We'll help you craft each section from scratch."
          actionLabel="Create Resume"
          onAction={createNewResume}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {resumes.map((resume) => (
            <ResumeCard key={resume._id} resume={resume} onRefresh={loadResumes} />
          ))}

          {/* New resume card */}
          <button
            onClick={createNewResume}
            disabled={creating}
            className="card p-4 border-dashed flex flex-col items-center justify-center gap-2 min-h-[140px] text-[var(--text-tertiary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors cursor-pointer disabled:opacity-50 w-full"
          >
            <PlusCircle size={22} />
            <span className="text-sm font-medium">Create New</span>
          </button>
        </div>
      )}
    </div>
  );
}
