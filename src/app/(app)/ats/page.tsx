"use client";

import React, { useEffect, useState } from "react";
import { BarChart2, ChevronDown, Sparkles } from "lucide-react";
import { atsService } from "@/services/ats.service";
import { resumeService } from "@/services/resume.service";
import { ResumeListItem, ATSResult } from "@/types/frontend.types";
import { ATSScoreDisplay } from "@/components/ats/ATSScoreDisplay";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Spinner } from "@/components/ui/Spinner";
import { resumeToText } from "@/lib/utils";

export default function ATSPage() {
  const [resumes, setResumes] = useState<ResumeListItem[]>([]);
  const [selectedId, setSelectedId] = useState<string>("");
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<ATSResult | null>(null);
  const [error, setError] = useState("");
  const [loadingResumes, setLoadingResumes] = useState(true);

  useEffect(() => {
    loadResumes();
  }, []);

  async function loadResumes() {
    try {
      const data = await resumeService.listResumes();
      setResumes(data);
      if (data.length > 0) setSelectedId(data[0]._id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load resumes");
    } finally {
      setLoadingResumes(false);
    }
  }

  async function handleAnalyze() {
    if (!selectedId) return;
    setError("");
    setResult(null);
    setAnalyzing(true);

    try {
      // Fetch full resume data
      const fullResume = await resumeService.getResume(selectedId);
      const resumeText = resumeToText(fullResume);

      if (!resumeText.trim()) {
        setError("The selected resume has no content to analyze. Please fill in some sections first.");
        return;
      }

      const atsResult = await atsService.analyzeResume(resumeText);
      setResult(atsResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : "ATS analysis failed. Please try again.");
    } finally {
      setAnalyzing(false);
    }
  }

  const selectedResume = resumes.find((r) => r._id === selectedId);

  return (
    <div className="p-6 lg:p-8 max-w-3xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2.5 mb-2">
          <BarChart2 size={20} className="text-[var(--accent)]" />
          <h1 className="text-2xl font-semibold text-[var(--text-primary)]">ATS Analysis</h1>
        </div>
        <p className="text-sm text-[var(--text-secondary)]">
          Check how well your resume performs with Applicant Tracking Systems. Select a resume and run the analysis.
        </p>
      </div>

      {/* Resume selector */}
      <Card padding="md" className="mb-6">
        <p className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-3">
          Select Resume to Analyze
        </p>

        {loadingResumes ? (
          <div className="flex items-center gap-2 py-2">
            <Spinner size="sm" />
            <span className="text-sm text-[var(--text-secondary)]">Loading resumes...</span>
          </div>
        ) : resumes.length === 0 ? (
          <div className="py-4 text-center">
            <p className="text-sm text-[var(--text-secondary)] mb-2">No resumes found.</p>
            <a href="/resumes/create" className="text-sm text-[var(--accent-text)] hover:underline">
              Create your first resume →
            </a>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="relative">
              <select
                id="ats-resume-select"
                value={selectedId}
                onChange={(e) => { setSelectedId(e.target.value); setResult(null); }}
                className="form-input appearance-none pr-9"
              >
                {resumes.map((r) => (
                  <option key={r._id} value={r._id}>
                    {r.personalInfo?.fullname || r.title || "Untitled Resume"} —{" "}
                    {new Date(r.updatedAt).toLocaleDateString()}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none" />
            </div>

            {selectedResume && (
              <p className="text-xs text-[var(--text-tertiary)]">
                Last updated: {new Date(selectedResume.updatedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </p>
            )}

            <Button
              variant="primary"
              size="md"
              onClick={handleAnalyze}
              loading={analyzing}
              disabled={!selectedId || analyzing}
              leftIcon={<Sparkles size={14} />}
            >
              {analyzing ? "Analyzing resume..." : "Analyze ATS Score"}
            </Button>
          </div>
        )}
      </Card>

      {/* Error */}
      {error && (
        <div className="mb-6 px-4 py-3 rounded-md bg-[var(--error-subtle)] border border-[var(--error)]/20 text-sm text-[var(--error)]">
          {error}
        </div>
      )}

      {/* Loading state */}
      {analyzing && (
        <Card padding="lg" className="mb-6 flex flex-col items-center gap-3 py-10">
          <Spinner size="lg" />
          <p className="text-sm text-[var(--text-secondary)]">Analyzing your resume with AI...</p>
          <p className="text-xs text-[var(--text-tertiary)]">This may take a few seconds</p>
        </Card>
      )}

      {/* Results */}
      {result && !analyzing && (
        <ATSScoreDisplay result={result} />
      )}
    </div>
  );
}
