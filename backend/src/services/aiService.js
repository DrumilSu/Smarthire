const OpenAI = require('openai')

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

/**
 * Parse resume text and extract structured information using GPT-4
 */
async function parseResumeWithAI(resumeText) {
  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: `You are an expert HR AI assistant specializing in resume parsing and candidate analysis. 
        Extract structured information from resumes accurately.
        Always respond with valid JSON only.`,
      },
      {
        role: 'user',
        content: `Parse this resume and extract the following information in JSON format:
{
  "name": "candidate full name",
  "email": "email address",
  "phone": "phone number",
  "location": "city, state/country",
  "skills": ["array", "of", "technical", "skills"],
  "experience_years": number,
  "education": "highest degree and institution",
  "summary": "2-3 sentence professional summary",
  "experience": [
    {"company": "company name", "role": "job title", "duration": "time period", "highlights": ["key achievement"]}
  ]
}

Resume text:
${resumeText.slice(0, 4000)}`,
      },
    ],
    temperature: 0.1,
    max_tokens: 1000,
    response_format: { type: 'json_object' },
  })

  return JSON.parse(response.choices[0].message.content)
}

/**
 * Score a candidate against a job description
 */
async function scoreCandidate(parsedResume, jobDescription) {
  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: `You are an AI recruiting expert. Score candidates objectively based on job fit.
        Scoring criteria:
        - Skills match: 40% weight (both semantic and exact match)
        - Experience: 35% weight (relevance and years)
        - Education: 25% weight (degree level and relevance)
        Return JSON only.`,
      },
      {
        role: 'user',
        content: `Score this candidate for the job position.

Candidate Skills: ${JSON.stringify(parsedResume.skills || [])}
Candidate Experience: ${parsedResume.experience_years} years
Candidate Education: ${parsedResume.education}
Candidate Summary: ${parsedResume.summary}

Job Required Skills: ${JSON.stringify(jobDescription.requiredSkills || [])}
Job Description: ${jobDescription.description || jobDescription.title}
Min Experience Required: ${jobDescription.experienceMin || 0} years

Respond with:
{
  "overallScore": 0-100,
  "skillsScore": 0-40,
  "experienceScore": 0-35,
  "educationScore": 0-25,
  "matchPercentage": 0-100,
  "matchedSkills": ["skills that match"],
  "missingSkills": ["skills the candidate lacks"],
  "aiSummary": "2-3 sentence analysis of candidate fit and recommendation",
  "recommendation": "strong_hire|hire|consider|pass"
}`,
      },
    ],
    temperature: 0.1,
    max_tokens: 800,
    response_format: { type: 'json_object' },
  })

  return JSON.parse(response.choices[0].message.content)
}

/**
 * Generate AI recruiter recommendations
 */
async function generateRecommendations(candidates, jobTitle) {
  const topCandidates = candidates.slice(0, 5).map(c => ({
    name: c.name,
    score: c.aiScore,
    skills: c.skills?.slice(0, 5),
    experience: c.experience,
  }))

  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: 'You are a recruiting AI advisor. Provide actionable hiring recommendations.',
      },
      {
        role: 'user',
        content: `For the ${jobTitle} role, here are the top candidates:
${JSON.stringify(topCandidates, null, 2)}

Provide hiring recommendations in JSON:
{
  "topPick": "name of best candidate and why (1 sentence)",
  "actions": ["3 specific next steps for the recruiter"],
  "insights": "1-2 sentence insight about the candidate pool"
}`,
      },
    ],
    temperature: 0.3,
    max_tokens: 400,
    response_format: { type: 'json_object' },
  })

  return JSON.parse(response.choices[0].message.content)
}

/**
 * Calculate match percentage without AI (keyword-based fallback)
 */
function calculateKeywordMatch(candidateSkills, requiredSkills) {
  if (!requiredSkills?.length || !candidateSkills?.length) return 0

  const normalizeSkill = s => s.toLowerCase().trim()
  const candidateNorm = candidateSkills.map(normalizeSkill)
  const requiredNorm = requiredSkills.map(normalizeSkill)

  let matches = 0
  for (const required of requiredNorm) {
    if (candidateNorm.some(cs => cs.includes(required) || required.includes(cs))) {
      matches++
    }
  }

  return Math.round((matches / requiredNorm.length) * 100)
}

/**
 * Composite scoring without OpenAI (fallback)
 */
function calculateFallbackScore(parsedData, job) {
  const skillMatch = calculateKeywordMatch(parsedData.skills, job.requiredSkills)
  const expScore = Math.min(35, Math.round((parsedData.experience_years / (job.experienceMin || 3)) * 35))
  const eduScore = parsedData.education?.includes('Master') || parsedData.education?.includes('PhD') ? 25 :
                   parsedData.education?.includes('Bachelor') ? 20 : 15

  const overall = Math.round(skillMatch * 0.4 + expScore + eduScore)

  return {
    overallScore: Math.min(100, overall),
    skillsScore: Math.round(skillMatch * 0.4),
    experienceScore: expScore,
    educationScore: eduScore,
    matchPercentage: skillMatch,
    matchedSkills: parsedData.skills?.filter(s =>
      job.requiredSkills?.some(r => r.toLowerCase().includes(s.toLowerCase()))
    ) || [],
    missingSkills: job.requiredSkills?.filter(r =>
      !parsedData.skills?.some(s => s.toLowerCase().includes(r.toLowerCase()))
    ) || [],
    aiSummary: `Candidate has ${parsedData.experience_years} years of experience with ${skillMatch}% skill match.`,
    recommendation: overall >= 80 ? 'strong_hire' : overall >= 65 ? 'hire' : overall >= 50 ? 'consider' : 'pass',
  }
}

module.exports = { parseResumeWithAI, scoreCandidate, generateRecommendations, calculateFallbackScore, calculateKeywordMatch }
