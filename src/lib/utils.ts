// Utility functions

/**
 * Merge class names, filtering out falsy values
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Format a date string to a readable format
 */
export function formatDate(dateString: string): string {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Get relative time from a date string
 */
export function getRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now.getTime() - date.getTime();

  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;

  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

/**
 * Generate a safe PDF filename from a name
 */
export function generatePdfFilename(fullname?: string): string {
  if (!fullname || !fullname.trim()) return "Resume.pdf";
  const parts = fullname.trim().split(/\s+/);
  const safeName = parts
    .map((p) => p.replace(/[^a-zA-Z0-9]/g, ""))
    .filter(Boolean)
    .join("_");
  return safeName ? `${safeName}_Resume.pdf` : "Resume.pdf";
}

/**
 * Convert resume to plain text for ATS analysis
 */
export function resumeToText(resume: {
  title?: string;
  summary?: string;
  personalInfo?: {
    fullname?: string;
    email?: string;
    mobile?: string;
    address?: string;
    github?: string;
    linkedin?: string;
    portfolio?: string;
  };
  skills?: string[];
  workExperience?: {
    company?: string;
    position?: string;
    startDate?: string;
    endDate?: string;
    description?: string;
  }[];
  projects?: {
    title?: string;
    description?: string;
    techStack?: string[];
    githubURL?: string;
    liveURL?: string;
  }[];
  education?: {
    institute?: string;
    degree?: string;
    startDate?: string;
    endDate?: string;
  }[];
  certifications?: string[];
}): string {
  const lines: string[] = [];

  // Personal info
  if (resume.personalInfo?.fullname) lines.push(resume.personalInfo.fullname);
  if (resume.personalInfo?.email) lines.push(resume.personalInfo.email);
  if (resume.personalInfo?.mobile) lines.push(resume.personalInfo.mobile);
  if (resume.personalInfo?.address) lines.push(resume.personalInfo.address);
  if (resume.personalInfo?.linkedin) lines.push(resume.personalInfo.linkedin);
  if (resume.personalInfo?.github) lines.push(resume.personalInfo.github);
  if (resume.personalInfo?.portfolio) lines.push(resume.personalInfo.portfolio);

  // Summary
  if (resume.summary) {
    lines.push("\nPROFESSIONAL SUMMARY");
    lines.push(resume.summary);
  }

  // Skills
  if (resume.skills?.length) {
    lines.push("\nSKILLS");
    lines.push(resume.skills.join(", "));
  }

  // Work experience
  if (resume.workExperience?.length) {
    lines.push("\nWORK EXPERIENCE");
    for (const exp of resume.workExperience) {
      lines.push(`${exp.position || ""} at ${exp.company || ""}`);
      if (exp.startDate || exp.endDate)
        lines.push(`${exp.startDate || ""} - ${exp.endDate || "Present"}`);
      if (exp.description) lines.push(exp.description);
    }
  }

  // Projects
  if (resume.projects?.length) {
    lines.push("\nPROJECTS");
    for (const proj of resume.projects) {
      lines.push(proj.title || "");
      if (proj.techStack?.length) lines.push(`Technologies: ${proj.techStack.join(", ")}`);
      if (proj.description) lines.push(proj.description);
    }
  }

  // Education
  if (resume.education?.length) {
    lines.push("\nEDUCATION");
    for (const edu of resume.education) {
      lines.push(`${edu.degree || ""} - ${edu.institute || ""}`);
      if (edu.startDate || edu.endDate)
        lines.push(`${edu.startDate || ""} - ${edu.endDate || ""}`);
    }
  }

  // Certifications
  if (resume.certifications?.length) {
    lines.push("\nCERTIFICATIONS");
    lines.push(resume.certifications.join("\n"));
  }

  return lines.filter(Boolean).join("\n").trim();
}

/**
 * Get ATS score color based on value
 */
export function getScoreColor(score: number): string {
  if (score >= 80) return "#16a34a";
  if (score >= 60) return "#d97706";
  return "#dc2626";
}

/**
 * Get ATS score label
 */
export function getScoreLabel(score: number): string {
  if (score >= 80) return "Excellent";
  if (score >= 60) return "Good";
  if (score >= 40) return "Fair";
  return "Needs Work";
}
