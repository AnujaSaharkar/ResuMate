"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import { Resume } from "@/types/frontend.types";
import { resumeService } from "@/services/resume.service";

interface ResumeContextValue {
  resume: Resume | null;
  isSaving: boolean;
  lastSaved: Date | null;
  setResume: (resume: Resume | null) => void;
  updateField: <K extends keyof Resume>(field: K, value: Resume[K]) => void;
  saveResume: (resumeId: string, data: Partial<Resume>) => Promise<void>;
}

const ResumeContext = createContext<ResumeContextValue | null>(null);

export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [resume, setResume] = useState<Resume | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  const updateField = useCallback(
    <K extends keyof Resume>(field: K, value: Resume[K]) => {
      setResume((prev) => {
        if (!prev) return prev;
        return { ...prev, [field]: value };
      });
    },
    []
  );

  const saveResume = useCallback(
    async (resumeId: string, data: Partial<Resume>) => {
      setIsSaving(true);
      try {
        const updated = await resumeService.updateResume(resumeId, data);
        setResume(updated);
        setLastSaved(new Date());
      } finally {
        setIsSaving(false);
      }
    },
    []
  );

  return (
    <ResumeContext.Provider
      value={{
        resume,
        isSaving,
        lastSaved,
        setResume,
        updateField,
        saveResume,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume(): ResumeContextValue {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error("useResume must be used within ResumeProvider");
  return ctx;
}
