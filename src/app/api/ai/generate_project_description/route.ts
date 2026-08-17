import { generateAiContent } from "@/lib/gemini";
import { GenerateProjectDescriptionBody } from "@/types/ai.types";
import { ApiResponse } from "@/types/api.types";
import { NextRequest, NextResponse } from "next/server";




export async function POST(req: NextRequest){
    try{

        const body:GenerateProjectDescriptionBody=await req.json()

        const { experienceLevel, jobtitle, techStack } = body

        if(!experienceLevel || !jobtitle || !techStack) return NextResponse.json<ApiResponse>({
            success:false,
            message:"missing fields"
        },{status:400})

const prompt = `
You are an expert resume writer and ATS optimization specialist.

Generate a professional, ATS-friendly PROJECT DESCRIPTION for a resume based ONLY on the information provided below.

PROJECT INFORMATION:
- Job Title: ${jobtitle}
- Experience Level: ${experienceLevel}
- Technologies / Tech Stack Used: ${techStack}

STRICT REQUIREMENTS:

1. Generate ONLY the project description.
2. Do NOT include a project title, heading, label, introduction, explanation, or conclusion.
3. Write the description as ONE concise professional paragraph.
4. Keep the description between 50 and 80 words.
5. Naturally incorporate the most relevant technologies from the provided tech stack.
6. Explain what the project does, its technical purpose, and how the technologies were used.
7. Tailor the technical complexity and language to the provided experience level.
8. Make the description ATS-friendly by naturally using relevant technical keywords.
9. Use strong professional and technical language suitable for a resume.
10. Focus on implementation, functionality, architecture, technologies, and technical contributions.
11. Do NOT invent features, users, performance metrics, achievements, integrations, databases, APIs, or functionality that were not provided.
12. Do NOT claim specific results or percentages unless they are explicitly provided.
13. Do NOT add technologies that are not present in the provided tech stack.
14. Avoid generic filler phrases such as "This project was developed to..." unless necessary.
15. Avoid first-person pronouns such as "I", "me", "my", or "we".
16. Do NOT use bullet points, numbered lists, markdown, emojis, or special formatting.
17. Avoid repeating the same technology unnecessarily.
18. Make the description sound natural and human-written, not AI-generated or keyword-stuffed.

WORD COUNT:
- Minimum: 50 words
- Maximum: 80 words
- Silently count the words before returning the response and revise if necessary.

FINAL OUTPUT RULE:
Return ONLY ONE project description paragraph containing 50-80 words.
`;

 
      const result =await generateAiContent(prompt)


        let projectDescription= result;

        if( typeof projectDescription === "string"){
            try{
                projectDescription=JSON.parse(projectDescription)
            }catch(error){
                console.log('failed to parse projectDescription',error)
            }
        }

        return NextResponse.json<ApiResponse>({
            success:true,
            message:"projectDescription generated",
            data:{projectDescription}
        },{status:201})
        
        
        
        
        
        

    }catch(error){
        console.log('error in projectDescription generation  api',error)
        return NextResponse.json<ApiResponse>({
            success:true,
            message:"something went wrong"
        },{status:500})
    }
}