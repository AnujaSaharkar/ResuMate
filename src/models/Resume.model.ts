import { IResume } from "@/types/resume.types";
import mongoose from "mongoose";


const resumeSchema = new mongoose.Schema<IResume>({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    title: {
        type: String,
        default: ''
    },
    summary: {
        type: String,
        default: ''
    },
    personalInfo: {
        type: {
            fullname: String,
            email: String,
            mobile: String,
            address: String,
            github: String,
            linkedin: String,
            portfolio: String
        }
    },
    education: {
        type: [
                {
                    institute: String,
                    degree: String,
                    startDate: String,
                    endDate: String,
                    resultType: String,
                    resultValue: String
                }
        ],
        default:[]
    },

    workExperience: {
        type: [
            {
                company: String,
                position: String,
                startDate: String,
                endDate: String,
                description: String
            }
        ],
        default: []
    },
    projects: {
        type: [
            {
                title: String,
                description: String,
                techStack: [String],
                githubURL: String,
                liveURL: String
            }
        ],
        default: []
    },
   
    skills: {
        type: [String],
        default: []
    },
    certifications: {
        type: [String],
        default: []
    },
    template: {
        type: String,
        default: 'classic'
    },
    font: {
        type: String,
        default: 'Inter'
    },
    accentColor: {
        type: String,
        default: 'orange'
    },
    showPhoto: {
        type: Boolean,
        default: false
    },
    photo: {
        type: String,
        default: ''
    },
    photoStyle: {
        type: String,
        default: 'circle'
    },
    spacing: {
        type: String,
        default: 'comfortable'
    },
    atsFriendly: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

const ResumeModel = mongoose.models.Resume || mongoose.model('Resume', resumeSchema);
export default ResumeModel;