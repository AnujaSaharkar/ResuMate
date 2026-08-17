"use client";

import React, { useState, useEffect, useRef, KeyboardEvent } from "react";
import { Sparkles, Plus, X } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { aiService } from "@/services/ai.service";

interface SkillsFormProps {
  skills: string[];
  onSave: (skills: string[]) => Promise<void>;
  isSaving: boolean;
}

const EXPERIENCE_LEVELS = [
  "Entry Level (0-1 years)",
  "Junior (1-3 years)",
  "Mid-Level (3-5 years)",
  "Senior (5-8 years)",
  "Lead / Principal (8+ years)",
];

export function SkillsForm({ skills, onSave, isSaving }: SkillsFormProps) {
  const [current, setCurrent] = useState<string[]>(skills ?? []);
  const [inputValue, setInputValue] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [jobTitle, setJobTitle] = useState("");
  const [experienceLevel, setExperienceLevel] = useState(EXPERIENCE_LEVELS[0]);
  const [generating, setGenerating] = useState(false);
  const [notification, setNotification] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (skills) {
      setCurrent(skills);
    }
  }, [skills]);

  function showNotif(type: "success" | "error", msg: string) {
    setNotification({ type, msg });
    setTimeout(() => setNotification(null), 3000);
  }

  function addSkill(skill: string) {
    const trimmed = skill.trim();
    if (!trimmed || (current ?? []).includes(trimmed)) return;
    setCurrent((prev) => [...(prev ?? []), trimmed]);
    setInputValue("");
  }

  function removeSkill(skill: string) {
    setCurrent((prev) => (prev ?? []).filter((s) => s !== skill));
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addSkill(inputValue);
    }
    if (e.key === "Backspace" && !inputValue && (current ?? []).length > 0) {
      removeSkill(current[current.length - 1]);
    }
  }

  async function handleGenerate() {
    if (!jobTitle.trim()) return;
    setGenerating(true);
    try {
      const result = await aiService.generateSkills({ jobtitle: jobTitle, experienceLevel });
      // Merge with existing, deduplicate
      const merged = Array.from(new Set([...(current ?? []), ...result]));
      setCurrent(merged);
      setShowModal(false);
      showNotif("success", `Added ${result.length} skills`);
    } catch (err) {
      showNotif("error", err instanceof Error ? err.message : "Failed to generate skills");
    } finally {
      setGenerating(false);
    }
  }

  const safeCurrent = current ?? [];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 flex-wrap">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowModal(true)}
          leftIcon={<Sparkles size={13} />}
        >
          Generate Skills
        </Button>
        <p className="text-xs text-[var(--text-tertiary)]">
          or type a skill and press Enter
        </p>
      </div>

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

      {/* Skill tags + input */}
      <div
        className="min-h-[80px] p-3 rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] flex flex-wrap gap-2 cursor-text"
        onClick={() => inputRef.current?.focus()}
      >
        {safeCurrent.map((skill) => (
          <Badge key={skill} variant="accent" onRemove={() => removeSkill(skill)}>
            {skill}
          </Badge>
        ))}
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={safeCurrent.length === 0 ? "Add skills (press Enter after each)" : ""}
          className="flex-1 min-w-[120px] bg-transparent outline-none text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
        />
      </div>

      {inputValue && (
        <button
          type="button"
          onClick={() => addSkill(inputValue)}
          className="inline-flex items-center gap-1 text-xs text-[var(--accent-text)] hover:underline cursor-pointer"
        >
          <Plus size={12} /> Add &quot;{inputValue}&quot;
        </button>
      )}

      {safeCurrent.length > 0 && (
        <p className="text-xs text-[var(--text-tertiary)]">
          {safeCurrent.length} skill{safeCurrent.length !== 1 ? "s" : ""} added
        </p>
      )}

      <div className="flex justify-end">
        <Button
          variant="primary"
          size="md"
          onClick={() => onSave(safeCurrent)}
          loading={isSaving}
        >
          {isSaving ? "Saving..." : "Save Skills"}
        </Button>
      </div>

      {/* Generate Modal */}
      <Modal
        open={showModal}
        onClose={() => setShowModal(false)}
        title="Generate Technical Skills"
        description="We'll generate relevant technical skills based on your job title and experience level."
        size="md"
      >
        <div className="space-y-4">
          <Input
            label="Job Title"
            id="gen-skills-jobtitle"
            placeholder="e.g. Backend Developer"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
          />
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="gen-skills-level"
              className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide"
            >
              Experience Level
            </label>
            <select
              id="gen-skills-level"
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
            Generated skills will be merged with your existing {safeCurrent.length} skill{safeCurrent.length !== 1 ? "s" : ""}.
          </p>
          <div className="flex gap-2 justify-end pt-1">
            <Button variant="ghost" size="md" onClick={() => setShowModal(false)}>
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
