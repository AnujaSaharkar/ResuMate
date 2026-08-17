"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { resumeService } from "@/services/resume.service";
import { Resume } from "@/types/frontend.types";
import { ResumeBuilderShell } from "@/components/resume/builder/ResumeBuilderShell";
import { FullPageSpinner } from "@/components/ui/Spinner";
import { Input } from "@/components/ui/Input";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

interface PageProps {
  params: Promise<{ resumeId: string }>;
}

export default function ResumeBuilderPage({ params }: PageProps) {
  const router = useRouter();
  const [resumeId, setResumeId] = useState<string>("");
  const [resume, setResume] = useState<Resume | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [titleValue, setTitleValue] = useState("");
  const [titleSaved, setTitleSaved] = useState(false);

  useEffect(() => {
    params.then(({ resumeId: id }) => {
      setResumeId(id);
      loadResume(id);
    });
  }, [params]);

  async function loadResume(id: string) {
    setLoading(true);
    try {
      const data = await resumeService.getResume(id);
      setResume(data);
      setTitleValue(data.title || "");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load resume"
      );
    } finally {
      setLoading(false);
    }
  }

  const handleSaveSection = useCallback(
    async (data: Partial<Resume>) => {
      if (!resumeId) return;
      setIsSaving(true);
      try {
        const updated = await resumeService.updateResume(resumeId, data);
        setResume(updated);
      } catch (err) {
        console.error("Save failed:", err);
      } finally {
        setIsSaving(false);
      }
    },
    [resumeId]
  );

  async function handleTitleSave() {
    if (!resumeId) return;
    setIsSaving(true);
    try {
      await resumeService.updateResume(resumeId, { title: titleValue });
      setTitleSaved(true);
      setTimeout(() => setTitleSaved(false), 2000);
    } catch (err) {
      console.error("Title save failed:", err);
    } finally {
      setIsSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <FullPageSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4 p-8">
        <p className="text-[var(--error)] text-sm">{error}</p>
        <button
          onClick={() => router.push("/resumes")}
          className="text-sm text-[var(--accent-text)] hover:underline cursor-pointer"
        >
          Back to My Resumes
        </button>
      </div>
    );
  }

  if (!resume) return null;

  return (
    <div className="flex flex-col h-full">
      {/* Top bar */}
      <div className="flex items-center gap-3 px-4 py-2.5 border-b border-[var(--border-default)] bg-[var(--bg-surface)] flex-shrink-0">
        <Link
          href="/resumes"
          className="p-1.5 rounded-md text-[var(--text-tertiary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] transition-colors"
        >
          <ArrowLeft size={16} />
        </Link>

        {/* Editable title */}
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <input
            type="text"
            value={titleValue}
            onChange={(e) => setTitleValue(e.target.value)}
            onBlur={handleTitleSave}
            onKeyDown={(e) => { if (e.key === "Enter") handleTitleSave(); }}
            placeholder="Untitled Resume"
            className="bg-transparent outline-none text-sm font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] border-b border-transparent hover:border-[var(--border-default)] focus:border-[var(--border-focus)] transition-colors px-1 py-0.5 flex-1 max-w-xs"
          />
          {titleSaved && (
            <span className="text-xs text-[var(--success)] flex items-center gap-1">
              <Save size={11} /> Saved
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 ml-auto text-xs text-[var(--text-tertiary)]">
          {isSaving && <span>Saving...</span>}
        </div>
      </div>

      {/* Builder */}
      <div className="flex-1 overflow-hidden">
        <ResumeBuilderShell
          resume={resume}
          onSaveSection={handleSaveSection}
          isSaving={isSaving}
        />
      </div>
    </div>
  );
}
