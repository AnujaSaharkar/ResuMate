import { generateAiContent } from "@/lib/gemini";
import { GenerateSkillsBody } from "@/types/ai.types";
import { ApiResponse } from "@/types/api.types";
import { NextRequest, NextResponse } from "next/server";




export async function POST(req: NextRequest){
    try{

        const body:GenerateSkillsBody=await req.json()

        const { experienceLevel, jobtitle} = body

        if(!experienceLevel || !jobtitle) return NextResponse.json<ApiResponse>({
            success:false,
            message:"missing fields"
        },{status:400})


       const prompt = `
You are an expert technical recruiter and ATS resume optimization specialist.

Your task is to generate technical skills for the following job:

Job Title: ${jobtitle}
Experience Level: ${experienceLevel}

STRICT OUTPUT REQUIREMENTS:

- Return ONLY a JSON ARRAY.
- The response MUST start with [ and end with ].
- Do NOT return a JSON object.
- Do NOT wrap the array inside a "skills" property.
- Do NOT wrap the JSON array inside quotation marks.
- Do NOT return the JSON array as a string.
- Do NOT use markdown code fences.
- Do NOT include any explanation, introduction, conclusion, heading, or additional text.
- Every skill must be a JSON string.
- Generate 10-15 relevant technical skills.
- Include ONLY technical skills.
- Do NOT include soft skills such as communication, leadership, teamwork, problem-solving, adaptability, creativity, etc.
- Include relevant programming languages, frameworks, libraries, databases, tools, APIs, cloud technologies, platforms, development technologies, and technical concepts.
- Select skills that are relevant to the specified job title and experience level.
- Avoid duplicate or nearly identical skills.
- Do not invent technologies or include unrelated skills.

VALID RESPONSE EXAMPLE:
["JavaScript", "TypeScript", "React", "Next.js", "HTML5", "CSS3", "Git", "REST APIs"]

INVALID RESPONSE EXAMPLE:
{"skills": ["JavaScript", "React"]}

INVALID RESPONSE EXAMPLE:
"[\"JavaScript\", \"React\"]"

INVALID RESPONSE EXAMPLE:
\`\`\`json
["JavaScript", "React"]
\`\`\`

FINAL INSTRUCTION:
Return ONLY the raw JSON array. Nothing else.
`;

 
      const result =await generateAiContent(prompt)


        let skills= result;

        if( typeof skills === "string"){
            try{
                skills=JSON.parse(skills)
            }catch(error){
                console.log('failed to parse skills',error)
            }
        }

        return NextResponse.json<ApiResponse>({
            success:true,
            message:"skills generated",
            data:{skills}
        },{status:201})
        
        
        
        
        
        

    }catch(error){
        console.log('error in skills generation  api',error)
        return NextResponse.json<ApiResponse>({
            success:true,
            message:"something went wrong"
        },{status:500})
    }
}