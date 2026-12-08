const {GoogleGenAI} = require ("@google/genai")
const {z, json} = require("zod")

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY
});

const interviewReportSchema = z.object({
matchScore: z.number().describe ("The match score between the candidate's self-description and the job description, ranging from 0 to 100"),

  technicalQuestions: z.array(z.object({
    question: z.string().describe ("The technical question can be asked during the interview"),
    intention: z.string().describe ("The intention of the interviewer behind asking this technical question"),
    answer: z.string().describe ("How to answer this question, what point to cover, what approach to take, what to avoid, etc.")
  })).describe (" The technical questions that can be asked during the interview, along with their intention and how to answer them"),

  behavioralQuestions: z.array(z.object({
     question: z.string().describe ("The technical question can be asked during the interview"),
    intention: z.string().describe ("The intention of the interviewer behind asking this technical question"),
    answer: z.string().describe ("How to answer this question, what point to cover, what approach to take, what to avoid, etc.")
  })).describe (" The behavioral questions that can be asked during the interview, along with their intention and how to answer them"),

  skillGaps: z.array(z.object({
    skill: z.string().describe ("The skill that the candidate is lacking or needs improvement"),
    severity: z.enum(['low', 'medium', 'high']).describe ("The severity of the skill gap, whether it is low, medium or high")
  })).describe (" The list of skills that the candidate is lacking or needs improvement, along with their severity"),

  preparationPlan: z.array(z.object({
    day: z.number().describe ("The day number in the preparation plan, starting from 1"),
    focus: z.string().describe ("The main focus of this day in the preparation plan for that day e.g. data structures, algorithms, system design, etc."),
    task: z.array(z.string()).describe ("List of The task to be completed for that day, to follow the preparation plan and improve the skills of the candidate for the interview")
  })).describe ("A day-wise preparation plan for the candidate to follow and improve their skills for the interview, along with the focus and tasks for each day")
})

async function generateInterviewReport({resume, selfDescription, jobDescription}) {

  const prompt = `Generate an interview report for a candidate based on the following information:
  Resume: ${resume}
  Self Description: ${selfDescription}
  Job Description: ${jobDescription}`

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseJsonSchema: z.toJSONSchema(interviewReportSchema),
    }
  });
  return JSON.parse(response.text)
}

  module.exports = generateInterviewReport; 