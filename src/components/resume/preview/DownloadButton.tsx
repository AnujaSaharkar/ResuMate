"use client";

import React, { useState, useRef } from "react";
import { Download, Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Resume } from "@/types/frontend.types";
import { exportResumeToPdf } from "@/lib/pdfExporter";

interface DownloadButtonProps {
  resume: Resume;
}

type DownloadStatus = "idle" | "preparing" | "success" | "error";

export function DownloadButton({ resume }: DownloadButtonProps) {
  const [status, setStatus] = useState<DownloadStatus>("idle");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function handleDownload() {
    if (status === "preparing") return;
    setStatus("preparing");

    try {
      await exportResumeToPdf(resume);
      setStatus("success");
    } catch (err) {
      console.error("PDF generation failed:", err);
      setStatus("error");
    } finally {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setStatus("idle"), 3500);
    }
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <Button
        variant={status === "error" ? "danger" : status === "success" ? "secondary" : "primary"}
        size="sm"
        onClick={handleDownload}
        loading={status === "preparing"}
        leftIcon={
          status === "success" ? (
            <Check size={14} />
          ) : status === "error" ? (
            <AlertCircle size={14} />
          ) : (
            <Download size={14} />
          )
        }
        disabled={status === "preparing"}
      >
        {status === "preparing"
          ? "Preparing..."
          : status === "success"
          ? "Downloaded!"
          : status === "error"
          ? "Failed — Retry"
          : "Download PDF"}
      </Button>
      {status === "success" && (
        <p className="text-[11px] text-[var(--success)]">Resume downloaded successfully</p>
      )}
      {status === "error" && (
        <p className="text-[11px] text-[var(--error)]">Unable to generate PDF. Try again.</p>
      )}
    </div>
  );
}
