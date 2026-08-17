"use client";

import React, { useState, useEffect } from "react";
import { Plus, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { Education } from "@/types/frontend.types";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface EducationFormProps {
  education: Education[];
  onSave: (education: Education[]) => Promise<void>;
  isSaving: boolean;
}

function emptyEducation(): Education {
  return { institute: "", degree: "", startDate: "", endDate: "", resultType: "cgpa", resultValue: "" };
}

export function EducationForm({ education, onSave, isSaving }: EducationFormProps) {
  const [items, setItems] = useState<Education[]>(
    (education ?? []).map((e) => ({
      ...e,
      institute: e.institute ?? "",
      degree: e.degree ?? "",
      startDate: e.startDate ?? "",
      endDate: e.endDate ?? "",
      resultType: e.resultType ?? "cgpa",
      resultValue: e.resultValue ?? "",
    }))
  );
  const [expanded, setExpanded] = useState<Set<number>>(new Set([0]));

  useEffect(() => {
    if (education) {
      setItems(
        education.map((e) => ({
          ...e,
          institute: e.institute ?? "",
          degree: e.degree ?? "",
          startDate: e.startDate ?? "",
          endDate: e.endDate ?? "",
          resultType: e.resultType ?? "cgpa",
          resultValue: e.resultValue ?? "",
        }))
      );
    }
  }, [education]);

  function addItem() {
    setItems((prev) => [...prev, emptyEducation()]);
    setExpanded((prev) => new Set([...prev, items.length]));
  }

  function removeItem(index: number) {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }

  function updateItem(index: number, field: keyof Education, value: string) {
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

  return (
    <div className="space-y-4">
      {items.length === 0 && (
        <p className="text-sm text-[var(--text-secondary)] py-4">No education added yet.</p>
      )}

      {items.map((item, index) => (
        <div key={index} className="border border-[var(--border-default)] rounded-lg overflow-hidden">
          <div
            className="flex items-center gap-3 px-4 py-3 bg-[var(--bg-subtle)] cursor-pointer"
            onClick={() => toggleExpand(index)}
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                {item.degree || item.institute
                  ? `${item.degree}${item.degree && item.institute ? " — " : ""}${item.institute}`
                  : `Education ${index + 1}`}
              </p>
              {(item.startDate || item.endDate) && (
                <p className="text-xs text-[var(--text-tertiary)]">
                  {item.startDate} — {item.endDate}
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
              {expanded.has(index) ? (
                <ChevronUp size={14} className="text-[var(--text-tertiary)]" />
              ) : (
                <ChevronDown size={14} className="text-[var(--text-tertiary)]" />
              )}
            </div>
          </div>

          {expanded.has(index) && (
            <div className="p-4 space-y-4">
              <Input
                label="Institution"
                id={`edu-institute-${index}`}
                value={item.institute ?? ""}
                onChange={(e) => updateItem(index, "institute", e.target.value)}
                placeholder="University / College name"
              />
              <Input
                label="Degree"
                id={`edu-degree-${index}`}
                value={item.degree ?? ""}
                onChange={(e) => updateItem(index, "degree", e.target.value)}
                placeholder="e.g. B.Tech Computer Science"
              />
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Start Date"
                  id={`edu-start-${index}`}
                  type="month"
                  value={item.startDate ?? ""}
                  onChange={(e) => updateItem(index, "startDate", e.target.value)}
                />
                <Input
                  label="End Date"
                  id={`edu-end-${index}`}
                  type="month"
                  value={item.endDate ?? ""}
                  onChange={(e) => updateItem(index, "endDate", e.target.value)}
                />
              </div>

              {/* Result / Grade Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[var(--border-default)]/60">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">
                    Result Type (Optional)
                  </label>
                  <select
                    value={item.resultType ?? "cgpa"}
                    onChange={(e) => updateItem(index, "resultType", e.target.value as any)}
                    className="form-input"
                  >
                    <option value="cgpa">CGPA (0 - 10)</option>
                    <option value="percentage">Percentage (%)</option>
                    <option value="grade">Letter Grade (e.g. A+)</option>
                  </select>
                </div>

                <Input
                  label={
                    item.resultType === "percentage"
                      ? "Percentage (e.g. 87%)"
                      : item.resultType === "grade"
                      ? "Grade (e.g. A+ / Distinction)"
                      : "CGPA (e.g. 8.7)"
                  }
                  id={`edu-result-${index}`}
                  value={item.resultValue ?? ""}
                  onChange={(e) => updateItem(index, "resultValue", e.target.value)}
                  placeholder={
                    item.resultType === "percentage"
                      ? "87"
                      : item.resultType === "grade"
                      ? "A+"
                      : "8.7"
                  }
                />
              </div>
            </div>
          )}
        </div>
      ))}

      <div className="flex items-center justify-between pt-2">
        <Button variant="ghost" size="sm" onClick={addItem} leftIcon={<Plus size={14} />}>
          Add Education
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
    </div>
  );
}
