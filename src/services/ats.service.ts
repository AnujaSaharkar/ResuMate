import { ApiResponse, ATSResult } from "@/types/frontend.types";

interface ATSResponse {
  atsScore: string | ATSResult;
}

export const atsService = {
  async analyzeResume(resumeText: string): Promise<ATSResult> {
    const res = await fetch("/api/ai/ats-score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resumeText }),
    });

    const data: ApiResponse<ATSResponse> = await res.json();

    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to analyze resume");
    }

    const rawScore = (data.data as ATSResponse)?.atsScore;

    // The backend may return the ATS result as a JSON string — parse it
    if (typeof rawScore === "string") {
      try {
        // Strip markdown code fences if present
        const cleaned = rawScore
          .replace(/^```json\s*/i, "")
          .replace(/^```\s*/i, "")
          .replace(/```\s*$/i, "")
          .trim();
        return JSON.parse(cleaned) as ATSResult;
      } catch {
        throw new Error("Unable to parse ATS analysis result. Please try again.");
      }
    }

    if (typeof rawScore === "object" && rawScore !== null) {
      return rawScore as ATSResult;
    }

    throw new Error("Invalid ATS analysis response");
  },
};
