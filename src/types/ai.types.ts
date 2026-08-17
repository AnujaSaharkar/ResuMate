export interface GenerateSummaryBody{
    experienceLevel: string;
    skills: string[];
    jobtitle: string
}


export interface GenerateSkillsBody{
     experienceLevel: string;
    skills: string[];
    jobtitle: string
}

export interface GenerateProjectDescriptionBody{
     experienceLevel: string;
    
    jobtitle: string,
    techStack:string[]
}


export interface GenerateExperienceDescriptionBody{
     experienceLevel: string;
    techStack:string[],
    yearsOfExperience: number,
    jobRole: string
}


export interface ImproveContentBody {
    content: string
}

export interface ATSScore{
    resumeText: string
}