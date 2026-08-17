"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { resumeService } from "@/services/resume.service";
import { FullPageSpinner } from "@/components/ui/Spinner";

// This page handles the "Create Resume" nav link — creates a new resume and redirects to it
export default function CreateResumePage() {
  const router = useRouter();

  useEffect(() => {
    resumeService
      .createResume()
      .then((resume) => {
        router.replace(`/resumes/${resume._id}`);
      })
      .catch(() => {
        router.replace("/resumes");
      });
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center h-full gap-3">
      <FullPageSpinner />
      <p className="text-sm text-[var(--text-secondary)]">Creating your resume...</p>
    </div>
  );
}
