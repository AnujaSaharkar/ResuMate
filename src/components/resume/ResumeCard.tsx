"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MoreVertical, Edit3, Edit, Trash2, Clock, FileText } from "lucide-react";
import { ResumeListItem } from "@/types/frontend.types";
import { resumeService } from "@/services/resume.service";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { getRelativeTime } from "@/lib/utils";

interface ResumeCardProps {
  resume: ResumeListItem;
  onRefresh?: () => void;
}

export function ResumeCard({ resume, onRefresh }: ResumeCardProps) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [renameModalOpen, setRenameModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const [newTitle, setNewTitle] = useState(resume.title || "");
  const [isRenaming, setIsRenaming] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  const menuRef = useRef<HTMLDivElement>(null);

  const displayName = resume.title || resume.personalInfo?.fullname || "Untitled Resume";
  const initials = displayName
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  // Close dropdown menu on outside click
  useEffect(() => {
    if (!menuOpen) return;
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  async function handleRenameSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!newTitle.trim()) return;

    setIsRenaming(true);
    setError("");

    try {
      await resumeService.updateResume(resume._id, { title: newTitle.trim() });
      setRenameModalOpen(false);
      if (onRefresh) onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to rename resume");
    } finally {
      setIsRenaming(false);
    }
  }

  async function handleDeleteConfirm() {
    setIsDeleting(true);
    setError("");

    try {
      await resumeService.deleteResume(resume._id);
      setDeleteModalOpen(false);
      if (onRefresh) onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete resume");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <>
      <Card hover padding="none" className="overflow-hidden group relative flex flex-col justify-between h-full min-h-[140px]">
        {/* Color accent bar */}
        <div className="h-1 bg-[var(--accent)] opacity-70 group-hover:opacity-100 transition-opacity" />

        <div className="p-4 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <Link href={`/resumes/${resume._id}`} className="flex items-start gap-3 flex-1 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[var(--accent-subtle)] flex items-center justify-center text-[var(--accent-text)] text-sm font-semibold flex-shrink-0">
                  {initials || "R"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[var(--text-primary)] truncate group-hover:text-[var(--accent)] transition-colors">
                    {displayName}
                  </p>
                  {resume.personalInfo?.fullname && resume.title && (
                    <p className="text-xs text-[var(--text-secondary)] truncate">
                      {resume.personalInfo.fullname}
                    </p>
                  )}
                  {resume.personalInfo?.email && (
                    <p className="text-xs text-[var(--text-tertiary)] truncate">
                      {resume.personalInfo.email}
                    </p>
                  )}
                </div>
              </Link>

              {/* 3-dots Menu Button */}
              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setMenuOpen((prev) => !prev);
                  }}
                  className="p-1.5 rounded-md text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
                  aria-label="Resume options"
                >
                  <MoreVertical size={16} />
                </button>

                {/* Dropdown Menu (Scrollable) */}
                {menuOpen && (
                  <div className="absolute right-0 top-8 z-30 w-44 max-h-52 overflow-y-auto bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl shadow-xl py-1 text-xs animate-in fade-in zoom-in-95">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setMenuOpen(false);
                        router.push(`/resumes/${resume._id}`);
                      }}
                      className="w-full text-left px-3 py-2 text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      <Edit size={13} className="text-[var(--text-tertiary)]" />
                      <span>Edit Resume</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setMenuOpen(false);
                        setNewTitle(resume.title || resume.personalInfo?.fullname || "");
                        setError("");
                        setRenameModalOpen(true);
                      }}
                      className="w-full text-left px-3 py-2 text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      <Edit3 size={13} className="text-[var(--text-tertiary)]" />
                      <span>Rename Header</span>
                    </button>
                    <div className="my-1 border-t border-[var(--border-default)]" />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setMenuOpen(false);
                        setError("");
                        setDeleteModalOpen(true);
                      }}
                      className="w-full text-left px-3 py-2 text-[var(--error)] hover:bg-[var(--error-subtle)] flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      <Trash2 size={13} />
                      <span>Delete</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {resume.summary && (
              <p className="text-xs text-[var(--text-secondary)] line-clamp-2 mb-3">
                {resume.summary}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[var(--border-default)]/50 mt-2">
            <div className="flex items-center gap-1 text-[11px] text-[var(--text-tertiary)]">
              <Clock size={11} />
              <span>{getRelativeTime(resume.updatedAt)}</span>
            </div>
            <Link
              href={`/resumes/${resume._id}`}
              className="text-xs font-medium text-[var(--accent-text)] hover:text-[var(--accent)] transition-colors"
            >
              Open →
            </Link>
          </div>
        </div>
      </Card>

      {/* Rename Modal */}
      <Modal
        open={renameModalOpen}
        onClose={() => setRenameModalOpen(false)}
        title="Rename Resume Header"
        description="Enter a new title for this resume as displayed on your dashboard."
        size="sm"
      >
        <form onSubmit={handleRenameSubmit} className="space-y-4">
          <Input
            label="Resume Title"
            id={`rename-${resume._id}`}
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="e.g. Full Stack Developer Resume"
            autoFocus
          />

          {error && (
            <p className="text-xs text-[var(--error)]">{error}</p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setRenameModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              loading={isRenaming}
            >
              Save Title
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Resume"
        description="Are you sure you want to delete this resume? This action cannot be undone."
        size="sm"
      >
        <div className="space-y-4">
          <div className="p-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-default)] flex items-center gap-2">
            <FileText size={16} className="text-[var(--text-tertiary)]" />
            <span className="text-sm font-medium text-[var(--text-primary)] truncate">
              {displayName}
            </span>
          </div>

          {error && (
            <p className="text-xs text-[var(--error)]">{error}</p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setDeleteModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="danger"
              size="sm"
              loading={isDeleting}
              onClick={handleDeleteConfirm}
            >
              Delete Resume
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
