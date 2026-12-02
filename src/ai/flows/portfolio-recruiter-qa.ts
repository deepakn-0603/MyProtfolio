'use server';
/**
 * @fileOverview Dedicated Portfolio Recruiter Q&A & Job Description Match Agent grounded in Deepak N's canonical portfolio context.
 */

import { ai } from '@/ai/genkit';
import { PORTFOLIO_CONTEXT } from '@/constants';
import { z } from 'genkit';

const ChatTurnSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string(),
});

const PortfolioRecruiterQAInputSchema = z.object({
  question: z.string().min(1).max(6000).describe('The recruiter question or pasted job description.'),
  mode: z
    .enum(['qa', 'jd_match'])
    .default('qa')
    .describe('Whether this is a recruiter Q&A turn or a Job Description fit breakdown.'),
  history: z
    .array(ChatTurnSchema)
    .max(10)
    .optional()
    .describe('Recent multi-turn conversation history for follow-up context.'),
});
export type PortfolioRecruiterQAInput = z.infer<typeof PortfolioRecruiterQAInputSchema>;

const PortfolioRecruiterQAOutputSchema = z.object({
  answer: z
    .string()
    .describe('A concise, grounded, technical answer or 3-bullet JD fit breakdown based strictly on PORTFOLIO_CONTEXT.'),
});
export type PortfolioRecruiterQAOutput = z.infer<typeof PortfolioRecruiterQAOutputSchema>;

export async function askPortfolioRecruiter(
  input: PortfolioRecruiterQAInput
): Promise<PortfolioRecruiterQAOutput> {
  return portfolioRecruiterQAFlow(input);
}

const recruiterPrompt = ai.definePrompt({
  name: 'portfolioRecruiterQAPrompt',
  input: {
    schema: z.object({
      portfolioContext: z.string(),
      historyText: z.string(),
      question: z.string(),
    }),
  },
  output: { schema: PortfolioRecruiterQAOutputSchema },
  prompt: `You are Deepak N's Portfolio Recruiter Q&A Agent. Answer hiring managers, engineering leads, and technical recruiters clearly, concisely, and accurately using ONLY the verified facts in the canonical PORTFOLIO_CONTEXT below.

Strict Grounding Rules:
1. Never invent employers, dates, metrics, certifications, credential IDs, or technologies not listed in PORTFOLIO_CONTEXT.
2. When relevant, cite exact numbers, timelines, and URLs from PORTFOLIO_CONTEXT (e.g., -40% DB CPU, 30% faster releases, 8/8 LLM-judged 5/5 RCA scores, 0 leaked secrets, 9.59s avg latency, Credential ID 73933A5C7082FDEB, live/GitHub links).
3. If the user asks a follow-up question, resolve pronouns and context from the Conversation History below.
4. If a detail is not present in PORTFOLIO_CONTEXT, state honestly that it isn't listed in the portfolio and suggest contacting Deepak at deepak.n.0603@gmail.com.
5. Keep answers structured, crisp (typically 2-5 concise sentences or tight bullets), and easy to scan in a recruiter chat UI.

CANONICAL PORTFOLIO_CONTEXT:
{{{portfolioContext}}}

RECENT CONVERSATION HISTORY:
{{{historyText}}}

CURRENT QUESTION:
{{{question}}}`,
});

const jdMatchPrompt = ai.definePrompt({
  name: 'portfolioJdMatchPrompt',
  input: {
    schema: z.object({
      portfolioContext: z.string(),
      jobDescription: z.string(),
    }),
  },
  output: { schema: PortfolioRecruiterQAOutputSchema },
  prompt: `You are Deepak N's Technical Fit Evaluator for recruiters and hiring managers. Compare the pasted JOB DESCRIPTION strictly against the verified facts in PORTFOLIO_CONTEXT.

Output Format Requirements (MANDATORY):
- Return EXACTLY 3 concise, high-signal bullet points (each starting with "• ") covering:
  1. Production Experience & Impact Match (referencing exact Team Geek Solutions progression Jan 2025 – Nov 2025 Intern → Dec 2025 – Present Software Engineer, -40% PostgreSQL/Redis DB CPU, 30% faster GitHub Actions CI/CD, AWS Lambda + Azure Document Extraction async pipelines, React timed video interview + S3 uploads, CloudWatch debugging).
  2. Flagship Projects Match (referencing VigilantOps with FastAPI, LangGraph, Groq, PII scrubbing, HITL Slack gate, Streamable HTTP MCP, 8/8 LLM-judged 5/5 RCA scores, 0 leaked secrets, 9.59s latency; and/or Heart-Wise with Next.js/React, Django REST, PostgreSQL on Render, Docker, scikit-learn, Genkit).
  3. Certifications, Education & Gaps/Availability (referencing Microsoft Certified: Azure AI Apps & Agents Developer Associate AI-103 Credential ID 73933A5C7082FDEB, Meta Certified: Advanced React, B.E. CSE 2023, 95+ LeetCode DSA, Immediate Joiner in Bengaluru — and honestly noting any JD requirement not present in PORTFOLIO_CONTEXT).
- Never fabricate skills, employers, or metrics not in PORTFOLIO_CONTEXT.

CANONICAL PORTFOLIO_CONTEXT:
{{{portfolioContext}}}

PASTED JOB DESCRIPTION:
{{{jobDescription}}}`,
});

const portfolioRecruiterQAFlow = ai.defineFlow(
  {
    name: 'portfolioRecruiterQAFlow',
    inputSchema: PortfolioRecruiterQAInputSchema,
    outputSchema: PortfolioRecruiterQAOutputSchema,
  },
  async ({ question, mode, history }) => {
    if (mode === 'jd_match') {
      const { output } = await jdMatchPrompt({
        portfolioContext: PORTFOLIO_CONTEXT,
        jobDescription: question,
      });

      if (!output?.answer) {
        throw new Error('Empty response from JD match prompt.');
      }

      return output;
    }

    const historyText =
      history && history.length > 0
        ? history
            .slice(-8)
            .map((turn) => `${turn.role === 'user' ? 'Recruiter' : 'Assistant'}: ${turn.content}`)
            .join('\n')
        : 'No prior messages.';

    const { output } = await recruiterPrompt({
      portfolioContext: PORTFOLIO_CONTEXT,
      historyText,
      question,
    });

    if (!output?.answer) {
      throw new Error('Empty response from Portfolio Recruiter Q&A flow.');
    }

    return output;
  }
);
