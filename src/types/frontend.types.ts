// Frontend-only types (decoupled from Mongoose/backend types)

export interface User {
  _id: string;
  name: string;
  email: string;
}

export interface PersonalInfo {
  fullname: string;
  email: string;
  mobile: string;
  address: string;
  github: string;
  linkedin: string;
  portfolio: string;
}

export interface WorkExperience {
  _id?: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Project {
  _id?: string;
  title: string;
  description: string;
  githubURL: string;
  liveURL: string;
  techStack: string[];
}

export interface Education {
  _id?: string;
  institute: string;
  degree: string;
  startDate: string;
  endDate: string;
  resultType?: "cgpa" | "percentage" | "grade";
  resultValue?: string;
}

export interface Resume {
  _id: string;
  user_id: string;
  title: string;
  summary: string;
  personalInfo: PersonalInfo;
  workExperience: WorkExperience[];
  projects: Project[];
  skills: string[];
  education: Education[];
  certifications: string[];
  template?: string;
  font?: string;
  accentColor?: string;
  showPhoto?: boolean;
  photo?: string;
  photoStyle?: "circle" | "square";
  spacing?: "compact" | "comfortable" | "spacious";
  atsFriendly?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ResumeListItem {
  _id: string;
  title: string;
  summary: string;
  personalInfo: Partial<PersonalInfo>;
  template?: string;
  font?: string;
  accentColor?: string;
  createdAt: string;
  updatedAt: string;
}

// AI types
export interface GenerateSummaryParams {
  experienceLevel: string;
  skills: string[];
  jobtitle: string;
}

export interface GenerateSkillsParams {
  experienceLevel: string;
  jobtitle: string;
}

export interface GenerateExperienceParams {
  experienceLevel: string;
  techStack: string[];
  yearsOfExperience: number;
  jobRole: string;
}

export interface GenerateProjectParams {
  experienceLevel: string;
  jobtitle: string;
  techStack: string[];
}

// ATS types
export interface ATSCategoryScores {
  keywordOptimization: number;
  skills: number;
  workExperience: number;
  contentQuality: number;
  atsReadability: number;
  professionalSummary: number;
  educationAndCertifications: number;
}

export interface ATSResult {
  overallScore: number;
  categoryScores: ATSCategoryScores;
  strengths: string[];
  improvements: string[];
  missingKeywords: string[];
  summary: string;
}

// API response wrapper
export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  error?: unknown;
}

// UI state
export type Theme = "light" | "dark";

export type BuilderSection =
  | "personal"
  | "summary"
  | "skills"
  | "experience"
  | "projects"
  | "education"
  | "certifications"
  | "design";

export interface NotificationState {
  type: "success" | "error" | "info";
  message: string;
}
