import { generateAiContent } from "@/lib/gemini";
import { GenerateSummaryBody } from "@/types/ai.types";
import { ApiResponse } from "@/types/api.types";
import { NextRequest, NextResponse } from "next/server";




export async function POST(req: NextRequest){
    try{

        const body:GenerateSummaryBody=await req.json()

        const { experienceLevel, skills, jobtitle} = body

        if(!experienceLevel || !skills || !jobtitle) return NextResponse.json<ApiResponse>({
            success:false,
            message:"missing fields"
        },{status:400})


        const prompt = `
You are an expert professional resume writer and ATS optimization specialist.

Generate ONLY a professional ATS-friendly resume summary based on the candidate information below.

CANDIDATE INFORMATION:
- Job Title: ${jobtitle}
- Skills: ${skills}
- Experience Level: ${experienceLevel}

STRICT REQUIREMENTS:
1. The summary MUST contain between 60 and 80 words.
2. NEVER generate fewer than 60 words.
3. NEVER generate more than 80 words.
4. Before responding, silently count the words and revise the summary if necessary so it is within the 60-80 word range.
5. Write exactly ONE professional paragraph.
6. Return ONLY the resume summary. Do not include a heading, label, explanation, or any additional text.
7. Do not use bullet points, numbered lists, markdown, emojis, or hashtags.
8. Do not use first-person pronouns such as "I", "me", "my", or "we".
9. Naturally include the most relevant keywords from the provided job title and skills.
10. Prioritize relevant skills instead of forcing every skill into the summary.
11. Tailor the summary to the candidate's experience level.
12. Highlight relevant expertise, professional strengths, and the value the candidate can bring to an employer.
13. Use natural, professional, concise language suitable for an ATS-friendly resume.
14. Avoid keyword stuffing and repetitive phrases.
15. Do NOT invent skills, experience, achievements, qualifications, certifications, or technologies that were not provided.
16. Do not make unsupported claims.

FINAL OUTPUT RULE:
Return ONLY ONE resume summary paragraph containing 60-80 words.
`;
        
      const result =await generateAiContent(prompt)


        const summary= result;

        return NextResponse.json<ApiResponse>({
            success:true,
            message:"summary created",
            data:{summary}
        },{status:201})
        
        
        
        
        
        

    }catch(error){
        console.log('error in Generate summary api',error)
        return NextResponse.json<ApiResponse>({
            success:true,
            message:"something went wrong"
        },{status:500})
    }
}