"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, Wand2 } from "lucide-react";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { aiService } from "@/services/ai.service";

interface SummaryFormProps {
  summary: string;
  skills: string[];
  onSave: (summary: string) => Promise<void>;
  isSaving: boolean;
}

const EXPERIENCE_LEVELS = [
  "Entry Level (0-1 years)",
  "Junior (1-3 years)",
  "Mid-Level (3-5 years)",
  "Senior (5-8 years)",
  "Lead / Principal (8+ years)",
];

export function SummaryForm({ summary, skills, onSave, isSaving }: SummaryFormProps) {
  const [current, setCurrent] = useState(summary ?? "");
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [improving, setImproving] = useState(false);
  const [notification, setNotification] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  // Generate modal state
  const [jobTitle, setJobTitle] = useState("");
  const [experienceLevel, setExperienceLevel] = useState(EXPERIENCE_LEVELS[0]);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    if (summary !== undefined) {
      setCurrent(summary ?? "");
    }
  }, [summary]);

  function showNotif(type: "success" | "error", msg: string) {
    setNotification({ type, msg });
    setTimeout(() => setNotification(null), 3000);
  }

  async function handleGenerate() {
    if (!jobTitle.trim()) return;
    setGenerating(true);
    try {
      const result = await aiService.generateSummary({
        jobtitle: jobTitle,
        experienceLevel,
        skills: skills ?? [],
      });
      setCurrent(result);
      setShowGenerateModal(false);
      showNotif("success", "Summary generated successfully");
    } catch (err) {
      showNotif("error", err instanceof Error ? err.message : "Failed to generate summary");
    } finally {
      setGenerating(false);
    }
  }

  async function handleImprove() {
    if (!current.trim()) return;
    setImproving(true);
    try {
      const result = await aiService.improveContent(current);
      setCurrent(result);
      showNotif("success", "Content improved");
    } catch (err) {
      showNotif("error", err instanceof Error ? err.message : "Failed to improve content");
    } finally {
      setImproving(false);
    }
  }

  async function handleSave() {
    await onSave(current);
    showNotif("success", "Summary saved");
  }

  return (
    <div className="space-y-4">
      {/* AI action bar */}
      <div className="flex items-center gap-2 flex-wrap">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowGenerateModal(true)}
          leftIcon={<Sparkles size={13} />}
        >
          Generate with AI
        </Button>
        {current && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleImprove}
            loading={improving}
            leftIcon={<Wand2 size={13} />}
          >
            {improving ? "Improving..." : "Improve with AI"}
          </Button>
        )}
      </div>

      {/* Notification */}
      {notification && (
        <div
          className={`px-3 py-2 rounded-md text-sm border ${
            notification.type === "success"
              ? "bg-[var(--success-subtle)] text-[var(--success)] border-[var(--success)]/20"
              : "bg-[var(--error-subtle)] text-[var(--error)] border-[var(--error)]/20"
          }`}
        >
          {notification.msg}
        </div>
      )}

      <Textarea
        label="Professional Summary"
        id="summary-text"
        placeholder="A results-driven software engineer with..."
        value={current}
        onChange={(e) => setCurrent(e.target.value)}
        rows={6}
        helperText="60-80 words recommended for ATS optimization"
      />

      <div className="flex justify-end">
        <Button variant="primary" size="md" onClick={handleSave} loading={isSaving}>
          {isSaving ? "Saving..." : "Save Summary"}
        </Button>
      </div>

      {/* Generate Modal */}
      <Modal
        open={showGenerateModal}
        onClose={() => setShowGenerateModal(false)}
        title="Generate Professional Summary"
        description="Provide your job information and we'll create an ATS-optimized summary."
        size="md"
      >
        <div className="space-y-4">
          <Input
            label="Job Title"
            id="gen-sum-jobtitle"
            placeholder="e.g. Full Stack Developer"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
          />

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="gen-sum-level"
              className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide"
            >
              Experience Level
            </label>
            <select
              id="gen-sum-level"
              value={experienceLevel}
              onChange={(e) => setExperienceLevel(e.target.value)}
              className="form-input"
            >
              {EXPERIENCE_LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>

          <p className="text-xs text-[var(--text-secondary)]">
            Your existing skills ({(skills ?? []).length}) will be included in the generation.
          </p>

          <div className="flex gap-2 justify-end pt-1">
            <Button
              variant="ghost"
              size="md"
              onClick={() => setShowGenerateModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={handleGenerate}
              loading={generating}
              leftIcon={<Sparkles size={13} />}
            >
              {generating ? "Generating..." : "Generate"}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
