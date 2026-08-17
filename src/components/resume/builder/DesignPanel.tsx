"use client";

import React, { useState } from "react";
import { Check, Sparkles, Image as ImageIcon, Layout, Type, Palette, MoveVertical, ShieldCheck, Upload, Trash2 } from "lucide-react";
import { Resume } from "@/types/frontend.types";
import { Button } from "@/components/ui/Button";

interface DesignPanelProps {
  resume: Resume;
  onSave: (data: Partial<Resume>) => Promise<void>;
  isSaving: boolean;
}

export const TEMPLATES = [
  { id: "classic", name: "Classic", desc: "Traditional single-column corporate layout", ats: true, badge: "Popular" },
  { id: "modern", name: "Modern", desc: "Contemporary header banner with tech badges", ats: true, badge: "Recommended" },
  { id: "minimal", name: "Minimal", desc: "Ultra-clean layout optimized for maximum readability", ats: true, badge: "100% ATS" },
  { id: "professional", name: "Professional", desc: "Structured hierarchy ideal for experienced roles", ats: true, badge: "Corporate" },
  { id: "creative", name: "Creative", desc: "Visual accent block with modern section badges", ats: false, badge: "Design" },
  { id: "executive", name: "Executive", desc: "Elegant typography & spacious executive styling", ats: true, badge: "Executive" },
];

export const FONTS = [
  { id: "Inter", name: "Inter (Sans)", family: "'Inter', sans-serif" },
  { id: "Roboto", name: "Roboto (Sans)", family: "'Roboto', sans-serif" },
  { id: "Open Sans", name: "Open Sans", family: "'Open Sans', sans-serif" },
  { id: "Lato", name: "Lato", family: "'Lato', sans-serif" },
  { id: "Montserrat", name: "Montserrat", family: "'Montserrat', sans-serif" },
  { id: "Poppins", name: "Poppins", family: "'Poppins', sans-serif" },
  { id: "Merriweather", name: "Merriweather (Serif)", family: "'Merriweather', serif" },
  { id: "Georgia", name: "Georgia (Serif)", family: "Georgia, serif" },
  { id: "Times New Roman", name: "Times New Roman", family: "'Times New Roman', Times, serif" },
  { id: "Arial", name: "Arial (Standard)", family: "Arial, sans-serif" },
];

export const ACCENT_COLORS = [
  { id: "orange", name: "Warm Orange", hex: "#f97316" },
  { id: "blue", name: "Royal Blue", hex: "#2563eb" },
  { id: "green", name: "Emerald Green", hex: "#16a34a" },
  { id: "purple", name: "Deep Purple", hex: "#9333ea" },
  { id: "red", name: "Crimson Red", hex: "#dc2626" },
  { id: "neutral", name: "Slate Charcoal", hex: "#334155" },
];

export function DesignPanel({ resume, onSave, isSaving }: DesignPanelProps) {
  const [selectedTemplate, setSelectedTemplate] = useState(resume.template || "classic");
  const [selectedFont, setSelectedFont] = useState(resume.font || "Inter");
  const [selectedAccent, setSelectedAccent] = useState(resume.accentColor || "orange");
  const [showPhoto, setShowPhoto] = useState(resume.showPhoto ?? false);
  const [photo, setPhoto] = useState(resume.photo || "");
  const [photoStyle, setPhotoStyle] = useState<"circle" | "square">(resume.photoStyle || "circle");
  const [spacing, setSpacing] = useState<"compact" | "comfortable" | "spacious">(resume.spacing || "comfortable");
  const [atsFriendly, setAtsFriendly] = useState(resume.atsFriendly ?? true);

  function handlePhotoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setPhoto(result);
      onSave({ photo: result, showPhoto: true });
    };
    reader.readAsDataURL(file);
  }

  async function handleApplyChanges(overrides: Partial<Resume> = {}) {
    await onSave({
      template: selectedTemplate,
      font: selectedFont,
      accentColor: selectedAccent,
      showPhoto,
      photo,
      photoStyle,
      spacing,
      atsFriendly,
      ...overrides,
    });
  }

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      {/* ---- Template Gallery ---- */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layout size={16} className="text-[var(--accent)]" />
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">Template Gallery</h3>
          </div>
          <span className="text-xs text-[var(--text-tertiary)]">6 Professional Layouts</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {TEMPLATES.map((tmpl) => {
            const isSelected = selectedTemplate === tmpl.id;
            return (
              <button
                key={tmpl.id}
                type="button"
                onClick={() => {
                  setSelectedTemplate(tmpl.id);
                  handleApplyChanges({ template: tmpl.id });
                }}
                className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer relative flex flex-col justify-between ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--accent-subtle)]/40 shadow-[0_0_0_2px_var(--accent)]"
                    : "border-[var(--border-default)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-[var(--text-primary)]">{tmpl.name}</span>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[var(--accent-subtle)] text-[var(--accent-text)] border border-[var(--accent)]/20">
                      {tmpl.badge}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{tmpl.desc}</p>
                </div>

                <div className="flex items-center justify-between mt-3 pt-2 border-t border-[var(--border-default)]/60 text-[11px]">
                  <span className="flex items-center gap-1 text-[var(--text-tertiary)]">
                    {tmpl.ats && <ShieldCheck size={12} className="text-[var(--success)]" />}
                    {tmpl.ats ? "ATS Compatible" : "Creative Layout"}
                  </span>
                  {isSelected && (
                    <span className="flex items-center gap-1 text-xs font-semibold text-[var(--accent-text)]">
                      <Check size={13} /> Active
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-[var(--border-default)]" />

      {/* ---- Typography / Font Selector ---- */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Type size={16} className="text-[var(--accent)]" />
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">Resume Font</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {FONTS.map((f) => {
            const isSelected = selectedFont === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setSelectedFont(f.id);
                  handleApplyChanges({ font: f.id });
                }}
                className={`p-3 rounded-lg border text-left flex items-center justify-between cursor-pointer transition-all ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--accent-subtle)]/50 text-[var(--accent-text)] font-semibold"
                    : "border-[var(--border-default)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                }`}
              >
                <span style={{ fontFamily: f.family }} className="text-sm">
                  {f.name}
                </span>
                {isSelected && <Check size={14} className="text-[var(--accent)]" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-[var(--border-default)]" />

      {/* ---- Accent Color Swatches ---- */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Palette size={16} className="text-[var(--accent)]" />
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">Accent Theme Color</h3>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {ACCENT_COLORS.map((c) => {
            const isSelected = selectedAccent === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setSelectedAccent(c.id);
                  handleApplyChanges({ accentColor: c.id });
                }}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium cursor-pointer transition-all ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--accent-subtle)] text-[var(--text-primary)] shadow-sm"
                    : "border-[var(--border-default)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] text-[var(--text-secondary)]"
                }`}
              >
                <span className="w-3.5 h-3.5 rounded-full shadow-inner flex-shrink-0" style={{ backgroundColor: c.hex }} />
                <span>{c.name}</span>
                {isSelected && <Check size={12} className="text-[var(--accent)]" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-[var(--border-default)]" />

      {/* ---- Profile Photo Option ---- */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ImageIcon size={16} className="text-[var(--accent)]" />
            <div>
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">Include Profile Photo</h3>
              <p className="text-xs text-[var(--text-secondary)]">Show a professional portrait photo on your resume</p>
            </div>
          </div>

          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={showPhoto}
              onChange={(e) => {
                const val = e.target.checked;
                setShowPhoto(val);
                handleApplyChanges({ showPhoto: val });
              }}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-[var(--bg-muted)] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[var(--accent)]"></div>
          </label>
        </div>

        {showPhoto && (
          <div className="p-4 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] space-y-4 animate-fade-in">
            <div className="flex items-center gap-4">
              {photo ? (
                <div className="relative group">
                  <img
                    src={photo}
                    alt="Profile Preview"
                    className={`w-16 h-16 object-cover border-2 border-[var(--accent)] shadow-sm ${
                      photoStyle === "circle" ? "rounded-full" : "rounded-lg"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setPhoto("");
                      handleApplyChanges({ photo: "" });
                    }}
                    className="absolute -top-1 -right-1 p-1 bg-[var(--error)] text-white rounded-full opacity-90 hover:opacity-100 transition-opacity"
                    title="Remove photo"
                  >
                    <Trash2 size={10} />
                  </button>
                </div>
              ) : (
                <div className="w-16 h-16 rounded-full bg-[var(--bg-subtle)] border-2 border-dashed border-[var(--border-strong)] flex flex-col items-center justify-center text-[var(--text-tertiary)]">
                  <ImageIcon size={20} />
                </div>
              )}

              <div className="flex-1 space-y-1">
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--accent-subtle)] text-[var(--accent-text)] hover:bg-[var(--accent)] hover:text-white transition-colors cursor-pointer border border-[var(--accent)]/20">
                  <Upload size={12} />
                  <span>{photo ? "Change Photo" : "Upload Photo"}</span>
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                </label>
                <p className="text-[11px] text-[var(--text-tertiary)]">Recommended: Square JPG or PNG under 2MB</p>
              </div>
            </div>

            {/* Photo style selection */}
            <div className="flex items-center gap-3 pt-2 border-t border-[var(--border-default)]">
              <span className="text-xs font-medium text-[var(--text-secondary)]">Frame Style:</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPhotoStyle("circle");
                    handleApplyChanges({ photoStyle: "circle" });
                  }}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer border ${
                    photoStyle === "circle"
                      ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                      : "bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border-default)]"
                  }`}
                >
                  Circular
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPhotoStyle("square");
                    handleApplyChanges({ photoStyle: "square" });
                  }}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer border ${
                    photoStyle === "square"
                      ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                      : "bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border-default)]"
                  }`}
                >
                  Rounded Square
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-[var(--border-default)]" />

      {/* ---- Spacing Options ---- */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <MoveVertical size={16} className="text-[var(--accent)]" />
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">Layout Density & Spacing</h3>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {(["compact", "comfortable", "spacious"] as const).map((s) => {
            const isSelected = spacing === s;
            return (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setSpacing(s);
                  handleApplyChanges({ spacing: s });
                }}
                className={`py-2 px-3 rounded-lg border text-xs capitalize font-medium cursor-pointer transition-colors text-center ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--accent-subtle)] text-[var(--accent-text)]"
                    : "border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
