import { generateAiContent } from "@/lib/gemini";
import { GenerateExperienceDescriptionBody } from "@/types/ai.types";
import { ApiResponse } from "@/types/api.types";
import { NextRequest, NextResponse } from "next/server";




export async function POST(req: NextRequest){
    try{

        const body:GenerateExperienceDescriptionBody=await req.json()

        const { experienceLevel, yearsOfExperience, jobRole, techStack } = body

        if(!experienceLevel || !yearsOfExperience || !jobRole || !techStack) return NextResponse.json<ApiResponse>({
            success:false,
            message:"missing fields"
        },{status:400})


        const prompt = `
You are an expert professional resume writer, ATS optimization specialist, and technical recruiter.

Generate professional, ATS-friendly work experience bullet points based ONLY on the candidate information provided below.

CANDIDATE INFORMATION:
- Job Role: ${jobRole}
- Experience Level: ${experienceLevel}
- Years of Experience: ${yearsOfExperience}
- Technologies / Tech Stack: ${techStack}

STRICT OUTPUT REQUIREMENTS:

1. Return ONLY a valid JSON array of strings.
2. Generate exactly 3-5 work experience bullet points.
3. Each bullet point must contain 15-30 words.
4. Do NOT return a JSON object.
5. Do NOT wrap the JSON array inside quotation marks.
6. Do NOT use markdown or code fences.
7. Do NOT include headings, explanations, introductions, or any text outside the JSON array.
8. The response MUST start with [ and end with ].

CONTENT REQUIREMENTS:

9. Make every bullet point directly relevant to the provided job role.
10. Generate realistic responsibilities appropriate for the job role, experience level, and years of experience.
11. Naturally incorporate the provided technologies and technical skills.
12. Focus on technical responsibilities such as development, implementation, integration, debugging, testing, optimization, maintenance, deployment, and system improvements where relevant to the job role.
13. Use strong resume action verbs such as Developed, Designed, Implemented, Built, Integrated, Optimized, Automated, Maintained, Tested, Deployed, Configured, and Improved.
14. Adjust the complexity and ownership level according to the candidate's experience:
    - 0-1 years: Focus on foundational development, implementing assigned features, debugging, testing, and contributing under guidance.
    - 2-4 years: Focus on independent feature development, API integrations, optimization, troubleshooting, and technical contributions.
    - 5+ years: Focus on technical ownership, architecture, scalability, optimization, system design, mentoring, and leading implementations.
15. Use only technologies provided in the tech stack.
16. Do NOT invent specific companies, clients, products, projects, certifications, or achievements.
17. Do NOT create fake metrics, percentages, revenue figures, user counts, or performance improvements.
18. Do NOT claim unsupported business outcomes.
19. Avoid generic statements such as "Worked on various projects" or "Responsible for multiple tasks."
20. Avoid repeating the same action verbs or technologies unnecessarily.
21. Do not use first-person pronouns such as "I", "me", "my", or "we".
22. Do not include soft skills as standalone skills.
23. Keep the language concise, professional, natural, and ATS-friendly.
24. Avoid keyword stuffing.
25. Make the bullet points sound like genuine professional work experience rather than project descriptions.

VALID OUTPUT EXAMPLE:
[
  "Developed responsive web applications using React and TypeScript, implementing reusable components and user-focused features aligned with modern frontend development practices.",
  "Built and integrated RESTful APIs using Node.js and Express.js to support application functionality and reliable communication between frontend and backend services.",
  "Implemented MongoDB data models and queries while troubleshooting application issues and improving code maintainability through structured development practices."
]

FINAL OUTPUT RULE:
Return ONLY the raw JSON array containing 3-5 work experience bullet points.
`;

 
      const result =await generateAiContent(prompt)


        let workExperienceDescription= result;

        if( typeof workExperienceDescription === "string"){
            try{
                workExperienceDescription=JSON.parse(workExperienceDescription)
            }catch(error){
                console.log('failed to parse workExperienceDescription',error)
            }
        }

        return NextResponse.json<ApiResponse>({
            success:true,
            message:"workExperienceDescription generated",
            data:{workExperienceDescription}
        },{status:201})
        
        
        
        
        
        

    }catch(error){
        console.log('error in workExperienceDescription generation  api',error)
        return NextResponse.json<ApiResponse>({
            success:true,
            message:"something went wrong"
        },{status:500})
    }
}