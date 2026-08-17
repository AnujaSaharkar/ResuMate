"use client";

import React, { useState, useCallback } from "react";
import {
  User,
  FileText,
  Code,
  Briefcase,
  FolderOpen,
  GraduationCap,
  Award,
  Eye,
  X,
} from "lucide-react";
import { Resume, BuilderSection, PersonalInfo, WorkExperience, Project, Education } from "@/types/frontend.types";
import { PersonalInfoForm } from "./PersonalInfoForm";
import { SummaryForm } from "./SummaryForm";
import { SkillsForm } from "./SkillsForm";
import { WorkExperienceForm } from "./WorkExperienceForm";
import { ProjectsForm } from "./ProjectsForm";
import { EducationForm } from "./EducationForm";
import { CertificationsForm } from "./CertificationsForm";
import { DesignPanel } from "./DesignPanel";
import { ResumePreview } from "@/components/resume/preview/ResumePreview";
import { DownloadButton } from "@/components/resume/preview/DownloadButton";
import { Spinner } from "@/components/ui/Spinner";
import { exportResumeToPdf } from "@/lib/pdfExporter";
import { cn } from "@/lib/utils";
import { Download, Loader2, Palette } from "lucide-react";

interface ResumeBuilderShellProps {
  resume: Resume;
  onSaveSection: (data: Partial<Resume>) => Promise<void>;
  isSaving: boolean;
}

interface NavSection {
  id: BuilderSection;
  label: string;
  icon: React.ReactNode;
}

const sections: NavSection[] = [
  { id: "personal", label: "Personal Info", icon: <User size={15} /> },
  { id: "summary", label: "Summary", icon: <FileText size={15} /> },
  { id: "skills", label: "Skills", icon: <Code size={15} /> },
  { id: "experience", label: "Experience", icon: <Briefcase size={15} /> },
  { id: "projects", label: "Projects", icon: <FolderOpen size={15} /> },
  { id: "education", label: "Education", icon: <GraduationCap size={15} /> },
  { id: "certifications", label: "Certifications", icon: <Award size={15} /> },
  { id: "design", label: "Design & Style", icon: <Palette size={15} /> },
];

export function ResumeBuilderShell({ resume, onSaveSection, isSaving }: ResumeBuilderShellProps) {
  const [activeSection, setActiveSection] = useState<BuilderSection>("personal");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  const save = useCallback(
    async (data: Partial<Resume>) => {
      await onSaveSection(data);
    },
    [onSaveSection]
  );

  function renderForm() {
    switch (activeSection) {
      case "personal":
        return (
          <PersonalInfoForm
            data={resume.personalInfo ?? { fullname: "", email: "", mobile: "", address: "", github: "", linkedin: "", portfolio: "" }}
            onSave={(pi: PersonalInfo) => save({ personalInfo: pi })}
            isSaving={isSaving}
          />
        );
      case "summary":
        return (
          <SummaryForm
            summary={resume.summary ?? ""}
            skills={resume.skills ?? []}
            onSave={(s: string) => save({ summary: s })}
            isSaving={isSaving}
          />
        );
      case "skills":
        return (
          <SkillsForm
            skills={resume.skills ?? []}
            onSave={(s: string[]) => save({ skills: s })}
            isSaving={isSaving}
          />
        );
      case "experience":
        return (
          <WorkExperienceForm
            experiences={resume.workExperience ?? []}
            onSave={(e: WorkExperience[]) => save({ workExperience: e })}
            isSaving={isSaving}
          />
        );
      case "projects":
        return (
          <ProjectsForm
            projects={resume.projects ?? []}
            onSave={(p: Project[]) => save({ projects: p })}
            isSaving={isSaving}
          />
        );
      case "education":
        return (
          <EducationForm
            education={resume.education ?? []}
            onSave={(e: Education[]) => save({ education: e })}
            isSaving={isSaving}
          />
        );
      case "certifications":
        return (
          <CertificationsForm
            certifications={resume.certifications ?? []}
            onSave={(c: string[]) => save({ certifications: c })}
            isSaving={isSaving}
          />
        );
      case "design":
        return (
          <DesignPanel
            resume={resume}
            onSave={(d: Partial<Resume>) => save(d)}
            isSaving={isSaving}
          />
        );
      default:
        return null;
    }
  }

  const currentSection = sections.find((s) => s.id === activeSection);

  return (
    <div className="flex h-full">
      {/* ---- Section Navigation ---- */}
      <nav className="w-48 flex-shrink-0 border-r border-[var(--border-default)] bg-[var(--bg-surface)] flex flex-col overflow-y-auto">
        <div className="p-3 border-b border-[var(--border-default)]">
          <p className="text-[11px] font-semibold text-[var(--text-tertiary)] uppercase tracking-wider">
            Sections
          </p>
        </div>
        <div className="p-2 flex-1 flex flex-col justify-between">
          <div className="space-y-0.5">
            {sections.map((sec) => (
              <button
                key={sec.id}
                onClick={() => setActiveSection(sec.id)}
                className={cn(
                  "nav-item w-full text-left mb-0.5",
                  activeSection === sec.id && "active"
                )}
              >
                {sec.icon}
                <span className="text-xs">{sec.label}</span>
              </button>
            ))}
          </div>

          {/* Resume Preview & Download Buttons */}
          <div className="pt-4 border-t border-[var(--border-default)] mt-auto space-y-2">
            {/* Resume Preview Button */}
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="w-full py-2.5 px-3 rounded-lg border border-[var(--border-default)] bg-[var(--bg-muted)] hover:bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Eye size={14} />
              <span>Resume Preview</span>
            </button>

            {/* Download PDF Button */}
            <button
              type="button"
              disabled={downloadingPdf}
              onClick={async () => {
                setDownloadingPdf(true);
                try {
                  await exportResumeToPdf(resume);
                } catch (err) {
                  console.error("PDF export failed:", err);
                } finally {
                  setDownloadingPdf(false);
                }
              }}
              className="w-full py-2.5 px-3 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {downloadingPdf ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  <span>Preparing PDF...</span>
                </>
              ) : (
                <>
                  <Download size={14} />
                  <span>Download PDF</span>
                </>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* ---- Editor ---- */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Editor header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--border-default)] bg-[var(--bg-surface)]">
          <div className="flex items-center gap-2">
            <span className="text-[var(--text-tertiary)]">{currentSection?.icon}</span>
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">
              {currentSection?.label}
            </h2>
            {isSaving && (
              <div className="flex items-center gap-1.5 text-xs text-[var(--text-tertiary)] ml-2">
                <Spinner size="sm" />
                <span>Saving...</span>
              </div>
            )}
          </div>
        </div>

        {/* Form content */}
        <div className="flex-1 overflow-y-auto p-5">
          {renderForm()}
        </div>
      </div>

      {/* ---- Preview Overlay ---- */}
      {previewOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[var(--bg-subtle)]">
          <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-default)] bg-[var(--bg-surface)]">
            <div className="flex items-center gap-2">
              <Eye size={14} className="text-[var(--text-tertiary)]" />
              <span className="text-xs font-semibold text-[var(--text-secondary)]">Resume Preview</span>
            </div>
            <div className="flex items-center gap-2">
              <DownloadButton resume={resume} />
              <button
                onClick={() => setPreviewOpen(false)}
                className="p-1.5 rounded-md text-[var(--text-tertiary)] hover:bg-[var(--bg-muted)] transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            <div className="max-w-3xl mx-auto bg-white shadow-[var(--shadow-lg)] rounded border border-[var(--border-default)]">
              <ResumePreview resume={resume} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

