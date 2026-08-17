import { Types } from "mongoose";




export  interface IPersonalInfo {
    fullname: string;
    email: string;
    mobile: string;
    address: string;
    github: string;
    linkedin: string;
    portfolio: string

}

export interface IWorkExperience {
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string
}

 export interface IProject {
    title: string;
    description: string;
    githubURL: string;
    liveURL: string;
    techStack: string[];
}

export interface IEducation {
    institution?: string;
    institute?: string;
    degree: string;
    startDate: string;
    endDate: string;
    resultType?: "cgpa" | "percentage" | "grade";
    resultValue?: string;
}

export interface IResume{
    _id?:string;
    user_id: Types.ObjectId;
    title:string;
    summary:string;
    personalInfo:IPersonalInfo;
    workExperience?:IWorkExperience[];
    projects:IProject[];
    skills: string[];
    education?:IEducation[];
    certifications?:string[];
    template?:string;
    font?:string;
    accentColor?:string;
    showPhoto?:boolean;
    photo?:string;
    photoStyle?:"circle" | "square";
    spacing?:"compact" | "comfortable" | "spacious";
    atsFriendly?:boolean;
    createdAt?:Date;
    updatedAt?: Date
}


 