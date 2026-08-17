"use client";

import React, { useState, useEffect, useRef, KeyboardEvent } from "react";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface CertificationsFormProps {
  certifications: string[];
  onSave: (certifications: string[]) => Promise<void>;
  isSaving: boolean;
}

export function CertificationsForm({ certifications, onSave, isSaving }: CertificationsFormProps) {
  const [items, setItems] = useState<string[]>(certifications ?? []);
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (certifications) {
      setItems(certifications);
    }
  }, [certifications]);

  function addItem() {
    const trimmed = inputValue.trim();
    if (!trimmed || (items ?? []).includes(trimmed)) return;
    setItems((prev) => [...(prev ?? []), trimmed]);
    setInputValue("");
  }

  function removeItem(cert: string) {
    setItems((prev) => (prev ?? []).filter((c) => c !== cert));
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      addItem();
    }
    if (e.key === "Backspace" && !inputValue && (items ?? []).length > 0) {
      removeItem(items[items.length - 1]);
    }
  }

  const safeItems = items ?? [];

  return (
    <div className="space-y-4">
      <p className="text-sm text-[var(--text-secondary)]">
        Add certifications such as AWS Certified Developer, Google Professional Cloud Architect, etc.
      </p>

      {/* List of certifications */}
      <div className="space-y-2">
        {safeItems.map((cert, index) => (
          <div
            key={index}
            className="flex items-center gap-2 px-3 py-2 rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)]"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] flex-shrink-0" />
            <p className="flex-1 text-sm text-[var(--text-primary)]">{cert}</p>
            <button
              type="button"
              onClick={() => removeItem(cert)}
              className="p-0.5 rounded text-[var(--text-tertiary)] hover:text-[var(--error)] transition-colors cursor-pointer"
            >
              <X size={13} />
            </button>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="e.g. AWS Certified Developer"
          className="form-input flex-1"
        />
        <Button
          variant="outline"
          size="md"
          onClick={addItem}
          disabled={!inputValue.trim()}
          leftIcon={<Plus size={14} />}
        >
          Add
        </Button>
      </div>

      {safeItems.length === 0 && (
        <p className="text-xs text-[var(--text-tertiary)]">No certifications added yet.</p>
      )}

      <div className="flex justify-end pt-2">
        <Button
          variant="primary"
          size="md"
          onClick={() => onSave(safeItems)}
          loading={isSaving}
        >
          {isSaving ? "Saving..." : "Save Certifications"}
        </Button>
      </div>
    </div>
  );
}
