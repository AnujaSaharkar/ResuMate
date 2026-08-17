import {
  ApiResponse,
  GenerateSummaryParams,
  GenerateSkillsParams,
  GenerateExperienceParams,
  GenerateProjectParams,
} from "@/types/frontend.types";

interface SummaryResponse {
  summary: string;
}

interface SkillsResponse {
  skills: string[];
}

interface ExperienceResponse {
  workExperienceDescription: string[];
}

interface ProjectResponse {
  projectDescription: string;
}

interface ImproveResponse {
  improvedContent: string;
}

export const aiService = {
  async generateSummary(params: GenerateSummaryParams): Promise<string> {
    const res = await fetch("/api/ai/generate-summary", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });

    const data: ApiResponse<SummaryResponse> = await res.json();

    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to generate summary");
    }

    return (data.data as SummaryResponse)?.summary ?? "";
  },

  async generateSkills(params: GenerateSkillsParams): Promise<string[]> {
    const res = await fetch("/api/ai/generate-skills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });

    const data: ApiResponse<SkillsResponse> = await res.json();

    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to generate skills");
    }

    const skills = (data.data as SkillsResponse)?.skills;
    if (Array.isArray(skills)) return skills;
    return [];
  },

  async generateExperienceDescription(
    params: GenerateExperienceParams
  ): Promise<string[]> {
    const res = await fetch("/api/ai/generate-experience-description", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });

    const data: ApiResponse<ExperienceResponse> = await res.json();

    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to generate experience description");
    }

    const desc = (data.data as ExperienceResponse)?.workExperienceDescription;
    if (Array.isArray(desc)) return desc;
    return [];
  },

  async generateProjectDescription(
    params: GenerateProjectParams
  ): Promise<string> {
    const res = await fetch("/api/ai/generate_project_description", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });

    const data: ApiResponse<ProjectResponse> = await res.json();

    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to generate project description");
    }

    const desc = (data.data as ProjectResponse)?.projectDescription;
    // May be returned as string or array — handle both
    if (typeof desc === "string") return desc;
    if (Array.isArray(desc)) return (desc as string[]).join(" ");
    return "";
  },

  async improveContent(content: string): Promise<string> {
    const res = await fetch("/api/ai/improve-content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });

    const data: ApiResponse<ImproveResponse> = await res.json();

    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to improve content");
    }

    return (data.data as ImproveResponse)?.improvedContent ?? content;
  },
};
