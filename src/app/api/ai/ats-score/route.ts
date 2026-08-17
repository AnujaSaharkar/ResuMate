import { generateAiContent } from "@/lib/gemini";
import { ATSScore } from "@/types/ai.types";
import { ApiResponse } from "@/types/api.types";
import { NextRequest, NextResponse } from "next/server";




export async function POST(req: NextRequest){
    try{

        const body: ATSScore=await req.json()

        const { resumeText} = body

        if(!resumeText) return NextResponse.json<ApiResponse>({
            success:false,
            message:"missing fields"
        },{status:400})

        
const prompt = `
You are an expert ATS (Applicant Tracking System) analyzer, professional resume reviewer, and technical recruiter.

Analyze the following resume text and calculate an ATS compatibility score.

RESUME TEXT:
${resumeText}

YOUR TASK:
Evaluate the resume based ONLY on the information provided in the resume text.

SCORING:
Give an overall ATS score from 0 to 100.

Evaluate these categories:

1. Keyword Optimization
- Presence of relevant industry and technical keywords.
- Appropriate use of technologies, tools, skills, and professional terminology.
- Avoid keyword stuffing.

2. Skills
- Technical skills are clearly mentioned.
- Skills are relevant and specific.
- Important technical competencies are represented.

3. Work Experience
- Experience descriptions are clear and relevant.
- Uses strong action verbs.
- Responsibilities and contributions are understandable.
- Experience is presented professionally.

4. Resume Content Quality
- Clear, concise, professional language.
- Strong and relevant content.
- Good grammar and readability.
- Avoids unnecessary filler.

5. ATS Readability
- Clear section structure.
- Standard resume terminology.
- Easy for an ATS to parse.
- No confusing formatting indicators in the provided text.

6. Professional Summary
- Clearly communicates professional profile.
- Includes relevant skills and expertise.
- Concise and targeted.

7. Education & Certifications
- Education and certifications are clearly presented when available.
- Relevant qualifications are identifiable.

SCORING RULES:
- Score from 0-100.
- Do not automatically give a high score.
- Score based strictly on the quality of the provided resume text.
- Do not penalize the resume for information that is simply not applicable.
- Do not invent missing information.
- Do not assume technologies, experience, education, or achievements that are not present.
- A resume with excellent content and ATS-friendly terminology should receive a high score.
- A resume with weak, vague, repetitive, or poorly structured content should receive a lower score.

IMPORTANT:
- Do NOT rewrite the resume.
- Do NOT generate a new resume.
- Do NOT invent job descriptions or missing information.
- Do NOT provide generic advice unrelated to the resume.
- Identify the actual strengths and weaknesses found in the provided resume.

OUTPUT FORMAT:
Return ONLY valid JSON.
Do NOT use markdown code fences.
Do NOT add any text before or after the JSON.

The JSON must follow EXACTLY this structure:

{
  "overallScore": 0,
  "categoryScores": {
    "keywordOptimization": 0,
    "skills": 0,
    "workExperience": 0,
    "contentQuality": 0,
    "atsReadability": 0,
    "professionalSummary": 0,
    "educationAndCertifications": 0
  },
  "strengths": [
    "strength 1",
    "strength 2",
    "strength 3"
  ],
  "improvements": [
    "specific improvement 1",
    "specific improvement 2",
    "specific improvement 3"
  ],
  "missingKeywords": [
    "keyword 1",
    "keyword 2"
  ],
  "summary": "A concise explanation of the resume's ATS performance."
}

ADDITIONAL RULES:
- All scores must be numbers between 0 and 100.
- strengths must contain 2-5 specific points.
- improvements must contain 2-5 specific and actionable points.
- missingKeywords should contain only keywords that can reasonably be inferred as relevant from the resume's existing context. If no missing keywords can be confidently identified, return [].
- Keep the summary concise and professional.
- Ensure the JSON is valid and parseable.
`;


        
      const result =await generateAiContent(prompt)


        const atsScore= result;

        return NextResponse.json<ApiResponse>({
            success:true,
            message:"ATS Score fetched successfully",
            data:{atsScore}
        },{status:201})
        

    }catch(error){
        console.log('error in atsScore api',error)
        return NextResponse.json<ApiResponse>({
            success: false,
            message: error instanceof Error ? error.message : "something went wrong"
        },{status:500})
    }
}