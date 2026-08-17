import { ApiResponse, Resume, ResumeListItem } from "@/types/frontend.types";

interface ResumeListResponse {
  resumes: ResumeListItem[];
}

interface SingleResumeResponse {
  resume?: Resume;
  [key: string]: unknown;
}

export const resumeService = {
  async createResume(): Promise<Resume> {
    const res = await fetch("/api/resume/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });

    const data: ApiResponse<Resume> = await res.json();

    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to create resume");
    }

    // The API returns the resume directly in `data`
    return data.data as Resume;
  },

  async getResume(resumeId: string): Promise<Resume> {
    const res = await fetch(`/api/resume/${resumeId}`);

    const data: ApiResponse<SingleResumeResponse> = await res.json();

    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to fetch resume");
    }

    return (data.data as unknown as Resume);
  },

  async updateResume(resumeId: string, body: Partial<Resume>): Promise<Resume> {
    const res = await fetch(`/api/resume/${resumeId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data: ApiResponse<Resume> = await res.json();

    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to update resume");
    }

    return data.data as Resume;
  },

  async listResumes(): Promise<ResumeListItem[]> {
    const res = await fetch("/api/resume");

    const data: ApiResponse<ResumeListResponse> = await res.json();

    if (!res.ok || !data.success) {
      // If unauthorized, return empty array gracefully
      if (res.status === 401 || res.status === 403) {
        return [];
      }
      throw new Error(data.message || "Failed to fetch resumes");
    }

    return (data.data as ResumeListResponse)?.resumes ?? [];
  },

  async deleteResume(resumeId: string): Promise<void> {
    const res = await fetch(`/api/resume/${resumeId}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.message || "Failed to delete resume");
    }
  },
};
