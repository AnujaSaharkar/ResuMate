"use client";

import React, { useState, useEffect } from "react";
import { Plus, Trash2, Sparkles, Wand2, ChevronDown, ChevronUp, GitBranch, Globe } from "lucide-react";
import { Project } from "@/types/frontend.types";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { aiService } from "@/services/ai.service";

interface ProjectsFormProps {
  projects: Project[];
  onSave: (projects: Project[]) => Promise<void>;
  isSaving: boolean;
}

const EXPERIENCE_LEVELS = [
  "Entry Level (0-1 years)",
  "Junior (1-3 years)",
  "Mid-Level (3-5 years)",
  "Senior (5-8 years)",
  "Lead / Principal (8+ years)",
];

function emptyProject(): Project {
  return { title: "", description: "", githubURL: "", liveURL: "", techStack: [] };
}

export function ProjectsForm({ projects, onSave, isSaving }: ProjectsFormProps) {
  const [items, setItems] = useState<Project[]>(
    (projects ?? []).map((p) => ({
      ...p,
      title: p.title ?? "",
      description: p.description ?? "",
      githubURL: p.githubURL ?? "",
      liveURL: p.liveURL ?? "",
      techStack: p.techStack ?? [],
    }))
  );
  const [expanded, setExpanded] = useState<Set<number>>(new Set([0]));
  const [aiModalIndex, setAiModalIndex] = useState<number | null>(null);
  const [notification, setNotification] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  const [techInputs, setTechInputs] = useState<Record<number, string>>({});

  // AI modal state
  const [aiJobTitle, setAiJobTitle] = useState("");
  const [aiExpLevel, setAiExpLevel] = useState(EXPERIENCE_LEVELS[0]);
  const [generating, setGenerating] = useState(false);
  const [improving, setImproving] = useState<number | null>(null);

  useEffect(() => {
    if (projects) {
      setItems(
        projects.map((p) => ({
          ...p,
          title: p.title ?? "",
          description: p.description ?? "",
          githubURL: p.githubURL ?? "",
          liveURL: p.liveURL ?? "",
          techStack: p.techStack ?? [],
        }))
      );
    }
  }, [projects]);

  function showNotif(type: "success" | "error", msg: string) {
    setNotification({ type, msg });
    setTimeout(() => setNotification(null), 3000);
  }

  function addItem() {
    setItems((prev) => [...prev, emptyProject()]);
    setExpanded((prev) => new Set([...prev, items.length]));
  }

  function removeItem(index: number) {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }

  function updateItem<K extends keyof Project>(index: number, field: K, value: Project[K]) {
    setItems((prev) => prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)));
  }

  function addTech(index: number, tech: string) {
    const trimmed = tech.trim();
    if (!trimmed) return;
    const current = items[index]?.techStack ?? [];
    if (current.includes(trimmed)) return;
    updateItem(index, "techStack", [...current, trimmed]);
    setTechInputs((prev) => ({ ...prev, [index]: "" }));
  }

  function removeTech(projIndex: number, tech: string) {
    const current = items[projIndex]?.techStack ?? [];
    updateItem(projIndex, "techStack", current.filter((t) => t !== tech));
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
    setAiModalIndex(index);
  }

  async function handleGenerate() {
    if (!aiJobTitle.trim() || aiModalIndex === null) return;
    setGenerating(true);
    try {
      const techStack = items[aiModalIndex]?.techStack ?? [];
      const result = await aiService.generateProjectDescription({
        jobtitle: aiJobTitle,
        experienceLevel: aiExpLevel,
        techStack,
      });
      updateItem(aiModalIndex, "description", result);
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
        <div className={`px-3 py-2 rounded-md text-sm border ${notification.type === "success" ? "bg-[var(--success-subtle)] text-[var(--success)] border-[var(--success)]/20" : "bg-[var(--error-subtle)] text-[var(--error)] border-[var(--error)]/20"}`}>
          {notification.msg}
        </div>
      )}

      {items.length === 0 && (
        <p className="text-sm text-[var(--text-secondary)] py-4">No projects added yet.</p>
      )}

      {items.map((item, index) => (
        <div key={index} className="border border-[var(--border-default)] rounded-lg overflow-hidden">
          <div className="flex items-center gap-3 px-4 py-3 bg-[var(--bg-subtle)] cursor-pointer" onClick={() => toggleExpand(index)}>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                {item.title || `Project ${index + 1}`}
              </p>
              {(item.techStack?.length ?? 0) > 0 && (
                <p className="text-xs text-[var(--text-tertiary)] truncate">{(item.techStack ?? []).slice(0, 4).join(", ")}</p>
              )}
            </div>
            <div className="flex items-center gap-1">
              <button type="button" onClick={(e) => { e.stopPropagation(); removeItem(index); }} className="p-1.5 rounded text-[var(--text-tertiary)] hover:text-[var(--error)] hover:bg-[var(--error-subtle)] transition-colors cursor-pointer">
                <Trash2 size={13} />
              </button>
              {expanded.has(index) ? <ChevronUp size={14} className="text-[var(--text-tertiary)]" /> : <ChevronDown size={14} className="text-[var(--text-tertiary)]" />}
            </div>
          </div>

          {expanded.has(index) && (
            <div className="p-4 space-y-4">
              <Input label="Project Title" id={`proj-title-${index}`} value={item.title ?? ""} onChange={(e) => updateItem(index, "title", e.target.value)} placeholder="e.g. AI Resume Builder" />

              {/* Tech stack */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">Tech Stack</label>
                <div className="flex flex-wrap gap-2 p-2 border border-[var(--border-default)] rounded-md bg-[var(--bg-surface)] min-h-[40px]">
                  {(item.techStack ?? []).map((t) => (
                    <Badge key={t} variant="accent" onRemove={() => removeTech(index, t)}>{t}</Badge>
                  ))}
                  <input
                    type="text"
                    value={techInputs[index] ?? ""}
                    onChange={(e) => setTechInputs((prev) => ({ ...prev, [index]: e.target.value }))}
                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addTech(index, techInputs[index] ?? ""); } }}
                    placeholder="Add tech..."
                    className="flex-1 min-w-[80px] bg-transparent outline-none text-xs text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
                  />
                </div>
              </div>

              {/* Description with AI */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <Button variant="outline" size="sm" onClick={() => openAiModal(index)} leftIcon={<Sparkles size={12} />}>
                    Generate Description
                  </Button>
                  {item.description && (
                    <Button variant="ghost" size="sm" onClick={() => handleImprove(index)} loading={improving === index} leftIcon={<Wand2 size={12} />}>
                      {improving === index ? "Improving..." : "Improve"}
                    </Button>
                  )}
                </div>
                <Textarea label="Description" id={`proj-desc-${index}`} value={item.description ?? ""} onChange={(e) => updateItem(index, "description", e.target.value)} placeholder="Describe the project..." rows={4} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="GitHub URL" id={`proj-github-${index}`} type="text" inputMode="url" value={item.githubURL ?? ""} onChange={(e) => updateItem(index, "githubURL", e.target.value)} placeholder="github.com/..." leftAddon={<GitBranch size={13} />} />
                <Input label="Live URL" id={`proj-live-${index}`} type="text" inputMode="url" value={item.liveURL ?? ""} onChange={(e) => updateItem(index, "liveURL", e.target.value)} placeholder="yourproject.com" leftAddon={<Globe size={13} />} />
              </div>
            </div>
          )}
        </div>
      ))}

      <div className="flex items-center justify-between pt-2">
        <Button variant="ghost" size="sm" onClick={addItem} leftIcon={<Plus size={14} />}>Add Project</Button>
        <Button variant="primary" size="md" onClick={() => onSave(items)} loading={isSaving}>
          {isSaving ? "Saving..." : "Save"}
        </Button>
      </div>

      {/* AI Generate Modal */}
      <Modal open={aiModalIndex !== null} onClose={() => setAiModalIndex(null)} title="Generate Project Description" description="Provide the role context for this project's description." size="md">
        <div className="space-y-4">
          <Input label="Your Job Title" id="gen-proj-title" value={aiJobTitle} onChange={(e) => setAiJobTitle(e.target.value)} placeholder="e.g. Full Stack Developer" />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="gen-proj-level" className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">Experience Level</label>
            <select id="gen-proj-level" value={aiExpLevel} onChange={(e) => setAiExpLevel(e.target.value)} className="form-input">
              {EXPERIENCE_LEVELS.map((l) => <option key={l}>{l}</option>)}
            </select>
          </div>
          {aiModalIndex !== null && (items[aiModalIndex]?.techStack?.length ?? 0) > 0 && (
            <p className="text-xs text-[var(--text-secondary)]">
              Using tech stack: {items[aiModalIndex].techStack.join(", ")}
            </p>
          )}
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
