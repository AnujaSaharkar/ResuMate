import { generateAiContent } from "@/lib/gemini";
import { ImproveContentBody } from "@/types/ai.types";
import { ApiResponse } from "@/types/api.types";
import { NextRequest, NextResponse } from "next/server";




export async function POST(req: NextRequest){
    try{

        const body:ImproveContentBody=await req.json()

        const { content} = body

        if(!content) return NextResponse.json<ApiResponse>({
            success:false,
            message:"missing fields"
        },{status:400})

        const prompt = `
You are an expert professional resume writer, ATS optimization specialist, and technical recruiter.

Your task is to improve the resume content provided below while preserving its original meaning and factual information.

RESUME CONTENT:
${content}

STRICT REQUIREMENTS:

1. Return ONLY the improved resume content.
2. Do NOT include explanations, introductions, conclusions, comments, or suggestions.
3. Do NOT include headings such as "Improved Content", "Revised Version", or "Here is the improved version".
4. Preserve the original meaning and intent of the content.
5. Do NOT invent or add information that is not present in the original content.
6. Do NOT invent job responsibilities, achievements, technologies, certifications, education, companies, projects, metrics, percentages, dates, or qualifications.
7. Do NOT create fake numbers or measurable achievements.
8. Improve grammar, spelling, sentence structure, clarity, readability, and professionalism.
9. Rewrite the content using concise, professional, and impactful resume language.
10. Make the content ATS-friendly by naturally using relevant technical and industry keywords already present in the original content.
11. Do NOT add irrelevant keywords simply to improve ATS compatibility.
12. Replace weak phrases with strong professional action-oriented language where appropriate.
13. Remove unnecessary words, repetition, filler phrases, and vague statements.
14. Keep the content factual and credible.
15. Use terminology commonly understood by recruiters and ATS systems.
16. Maintain the appropriate professional tone for a resume.
17. Do NOT use first-person pronouns such as "I", "me", "my", or "we" unless absolutely necessary to preserve the original meaning.
18. Do NOT use emojis, hashtags, or conversational language.
19. Preserve important technical terms, technologies, tools, company names, job titles, dates, and other factual details exactly as provided.
20. If the provided content is already strong, make only meaningful improvements instead of unnecessarily rewriting it.
21. Do not change the content type. If the input is a paragraph, return an improved paragraph. If the input contains bullet points, return improved bullet points.
22. Do not convert the content into a different format.
23. Keep the improved content concise and suitable for direct placement into a professional ATS-friendly resume.

FINAL OUTPUT RULE:
Return ONLY the improved resume content and nothing else.
`;


        
      const result =await generateAiContent(prompt)


        const improvedContent= result;

        return NextResponse.json<ApiResponse>({
            success:true,
            message:"content improved successfully",
            data:{improvedContent}
        },{status:201})
        
        
        
        
        
        

    }catch(error){
        console.log('error in improvedContent api',error)
        return NextResponse.json<ApiResponse>({
            success:true,
            message:"something went wrong"
        },{status:500})
    }
}