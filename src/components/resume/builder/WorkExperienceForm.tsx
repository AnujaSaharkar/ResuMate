"use client";

import React, { useState, useEffect } from "react";
import { Plus, Trash2, Sparkles, Wand2, ChevronDown, ChevronUp } from "lucide-react";
import { WorkExperience } from "@/types/frontend.types";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { aiService } from "@/services/ai.service";

interface WorkExperienceFormProps {
  experiences: WorkExperience[];
  onSave: (experiences: WorkExperience[]) => Promise<void>;
  isSaving: boolean;
}

const EXPERIENCE_LEVELS = [
  "Entry Level (0-1 years)",
  "Junior (1-3 years)",
  "Mid-Level (3-5 years)",
  "Senior (5-8 years)",
  "Lead / Principal (8+ years)",
];

function emptyExperience(): WorkExperience {
  return { company: "", position: "", startDate: "", endDate: "", description: "" };
}

export function WorkExperienceForm({ experiences, onSave, isSaving }: WorkExperienceFormProps) {
  const [items, setItems] = useState<WorkExperience[]>(
    (experiences ?? []).map((e) => ({
      ...e,
      company: e.company ?? "",
      position: e.position ?? "",
      startDate: e.startDate ?? "",
      endDate: e.endDate ?? "",
      description: e.description ?? "",
    }))
  );
  const [expanded, setExpanded] = useState<Set<number>>(new Set([0]));
  const [aiModalIndex, setAiModalIndex] = useState<number | null>(null);
  const [notification, setNotification] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  // AI modal state
  const [aiJobRole, setAiJobRole] = useState("");
  const [aiExpLevel, setAiExpLevel] = useState(EXPERIENCE_LEVELS[0]);
  const [aiYears, setAiYears] = useState("2");
  const [aiTechStack, setAiTechStack] = useState("");
  const [generating, setGenerating] = useState(false);
  const [improving, setImproving] = useState<number | null>(null);

  useEffect(() => {
    if (experiences) {
      setItems(
        experiences.map((e) => ({
          ...e,
          company: e.company ?? "",
          position: e.position ?? "",
          startDate: e.startDate ?? "",
          endDate: e.endDate ?? "",
          description: e.description ?? "",
        }))
      );
    }
  }, [experiences]);

  function showNotif(type: "success" | "error", msg: string) {
    setNotification({ type, msg });
    setTimeout(() => setNotification(null), 3000);
  }

  function addItem() {
    setItems((prev) => [...prev, emptyExperience()]);
    setExpanded((prev) => new Set([...prev, items.length]));
  }

  function removeItem(index: number) {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }

  function updateItem(index: number, field: keyof WorkExperience, value: string) {
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  }

  function toggleExpand(index: number) {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  function openAiModal(index: number) {
    const item = items[index];
    setAiJobRole(item?.position || "");
    setAiModalIndex(index);
  }

  async function handleGenerate() {
    if (!aiJobRole.trim() || aiModalIndex === null) return;
    setGenerating(true);
    try {
      const bullets = await aiService.generateExperienceDescription({
        jobRole: aiJobRole,
        experienceLevel: aiExpLevel,
        yearsOfExperience: Number(aiYears) || 2,
        techStack: aiTechStack
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      });
      const description = bullets.join("\n• ").replace(/^/, "• ");
      updateItem(aiModalIndex, "description", description);
      setAiModalIndex(null);
      showNotif("success", "Description generated");
    } catch (err) {
      showNotif("error", err instanceof Error ? err.message : "Generation failed");
    } finally {
      setGenerating(false);
    }
  }

  async function handleImprove(index: number) {
    const content = items[index]?.description ?? "";
    if (!content.trim()) return;
    setImproving(index);
    try {
      const improved = await aiService.improveContent(content);
      updateItem(index, "description", improved);
      showNotif("success", "Description improved");
    } catch (err) {
      showNotif("error", err instanceof Error ? err.message : "Improvement failed");
    } finally {
      setImproving(null);
    }
  }

  return (
    <div className="space-y-4">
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

      {items.length === 0 && (
        <p className="text-sm text-[var(--text-secondary)] py-4">
          No work experience added yet. Add your first position.
        </p>
      )}

      {items.map((item, index) => (
        <div key={index} className="border border-[var(--border-default)] rounded-lg overflow-hidden">
          {/* Header */}
          <div
            className="flex items-center gap-3 px-4 py-3 bg-[var(--bg-subtle)] cursor-pointer"
            onClick={() => toggleExpand(index)}
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                {item.position || item.company
                  ? `${item.position}${item.position && item.company ? " at " : ""}${item.company}`
                  : `Experience ${index + 1}`}
              </p>
              {(item.startDate || item.endDate) && (
                <p className="text-xs text-[var(--text-tertiary)]">
                  {item.startDate} — {item.endDate || "Present"}
                </p>
              )}
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); removeItem(index); }}
                className="p-1.5 rounded text-[var(--text-tertiary)] hover:text-[var(--error)] hover:bg-[var(--error-subtle)] transition-colors cursor-pointer"
              >
                <Trash2 size={13} />
              </button>
              {expanded.has(index) ? <ChevronUp size={14} className="text-[var(--text-tertiary)]" /> : <ChevronDown size={14} className="text-[var(--text-tertiary)]" />}
            </div>
          </div>

          {/* Expanded content */}
          {expanded.has(index) && (
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Company" id={`exp-company-${index}`} value={item.company ?? ""} onChange={(e) => updateItem(index, "company", e.target.value)} placeholder="Company name" />
                <Input label="Position / Job Title" id={`exp-position-${index}`} value={item.position ?? ""} onChange={(e) => updateItem(index, "position", e.target.value)} placeholder="e.g. Software Engineer" />
                <Input label="Start Date" id={`exp-start-${index}`} type="month" value={item.startDate ?? ""} onChange={(e) => updateItem(index, "startDate", e.target.value)} />
                <Input label="End Date" id={`exp-end-${index}`} type="month" value={item.endDate ?? ""} onChange={(e) => updateItem(index, "endDate", e.target.value)} helperText="Leave blank if current role" />
              </div>

              {/* Description with AI */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openAiModal(index)}
                    leftIcon={<Sparkles size={12} />}
                  >
                    Generate Description
                  </Button>
                  {item.description && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleImprove(index)}
                      loading={improving === index}
                      leftIcon={<Wand2 size={12} />}
                    >
                      {improving === index ? "Improving..." : "Improve"}
                    </Button>
                  )}
                </div>
                <Textarea
                  label="Description"
                  id={`exp-desc-${index}`}
                  value={item.description ?? ""}
                  onChange={(e) => updateItem(index, "description", e.target.value)}
                  placeholder="Describe your responsibilities and achievements..."
                  rows={5}
                />
              </div>
            </div>
          )}
        </div>
      ))}

      <div className="flex items-center justify-between pt-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={addItem}
          leftIcon={<Plus size={14} />}
        >
          Add Experience
        </Button>
        <Button
          variant="primary"
          size="md"
          onClick={() => onSave(items)}
          loading={isSaving}
        >
          {isSaving ? "Saving..." : "Save"}
        </Button>
      </div>

      {/* AI Generate Modal */}
      <Modal
        open={aiModalIndex !== null}
        onClose={() => setAiModalIndex(null)}
        title="Generate Experience Description"
        description="Provide details about the role to generate professional bullet points."
        size="md"
      >
        <div className="space-y-4">
          <Input label="Job Role" id="gen-exp-role" value={aiJobRole} onChange={(e) => setAiJobRole(e.target.value)} placeholder="e.g. Full Stack Developer" />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="gen-exp-level" className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">Experience Level</label>
            <select id="gen-exp-level" value={aiExpLevel} onChange={(e) => setAiExpLevel(e.target.value)} className="form-input">
              {EXPERIENCE_LEVELS.map((l) => <option key={l}>{l}</option>)}
            </select>
          </div>
          <Input label="Years of Experience" id="gen-exp-years" type="number" min="0" max="40" value={aiYears} onChange={(e) => setAiYears(e.target.value)} />
          <Input label="Tech Stack (comma separated)" id="gen-exp-tech" value={aiTechStack} onChange={(e) => setAiTechStack(e.target.value)} placeholder="React, Node.js, MongoDB" />
          <div className="flex gap-2 justify-end pt-1">
            <Button variant="ghost" size="md" onClick={() => setAiModalIndex(null)}>Cancel</Button>
            <Button variant="primary" size="md" onClick={handleGenerate} loading={generating} leftIcon={<Sparkles size={13} />}>
              {generating ? "Generating..." : "Generate"}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
