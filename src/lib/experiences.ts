import { z } from "zod";

export const courses = ["B.Tech", "M.Tech", "BCA", "MCA", "BBA", "MBA", "Journalism"] as const;
export type Course = (typeof courses)[number];

export const companiesByCourse: Record<Course, string[]> = {
  "B.Tech": ["Google", "Microsoft", "TCS", "Infosys"],
  "M.Tech": ["Amazon", "Qualcomm", "Intel"],
  BCA: ["Wipro", "HCLTech", "Cognizant"],
  MCA: ["Accenture", "Capgemini", "Tech Mahindra"],
  BBA: ["Deloitte", "EY", "HDFC Bank"],
  MBA: ["McKinsey", "Hindustan Unilever", "Goldman Sachs"],
  Journalism: ["The Hindu", "NDTV", "Times of India"],
};

export const difficulties = ["Easy", "Medium", "Hard"] as const;
export const outcomes = ["Offer", "Final round", "Rejected", "Waiting"] as const;

export type Experience = {
  id: string;
  company: string;
  course: Course;
  role: string;
  location: string;
  title: string;
  body: string;
  author_name: string;
  difficulty: (typeof difficulties)[number];
  outcome: (typeof outcomes)[number];
  helpful: number;
  featured: boolean;
  created_at: string;
};

export const submissionSchema = z.object({
  company: z.string().trim().min(1, "Add the company name").max(80),
  course: z.enum(courses),
  role: z.string().trim().min(1, "Add the role").max(100),
  location: z.string().trim().max(80).default(""),
  title: z.string().trim().min(5, "Give your story a short title").max(160),
  body: z.string().trim().min(30, "Write at least a few sentences (30+ characters)").max(5000),
  author_name: z.string().trim().max(60).default(""),
  difficulty: z.enum(difficulties),
  outcome: z.enum(outcomes),
});
export type Submission = z.infer<typeof submissionSchema>;

export function timeAgo(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
  if (days < 1) return "Today";
  if (days === 1) return "1 day ago";
  if (days < 7) return `${days} days ago`;
  const weeks = Math.floor(days / 7);
  if (weeks < 5) return weeks === 1 ? "1 week ago" : `${weeks} weeks ago`;
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
