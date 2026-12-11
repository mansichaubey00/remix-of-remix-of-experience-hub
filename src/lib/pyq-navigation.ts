// The PYQ archive owns its papers and validates access independently.
// Never attach Student Sphere sessions, credentials, or return URLs.
const pyqOrigin = "https://graphic-era-question-bank.vercel.app";

export const pyqCourses = [
  { number: "01", slug: "btech", name: "B.Tech", description: "Bachelor of Technology", semesters: 8 },
  { number: "02", slug: "bca", name: "BCA", description: "Bachelor of Computer Applications", semesters: 6 },
  { number: "03", slug: "bba", name: "BBA", description: "Bachelor of Business Administration", semesters: 6 },
  { number: "04", slug: "bcom h", name: "B.Com (H)", description: "Bachelor of Commerce Honours", semesters: 6 },
  { number: "05", slug: "b pharma", name: "B.Pharma", description: "Bachelor of Pharmacy", semesters: 8 },
  { number: "06", slug: "bsc nursing", name: "B.Sc Nursing", description: "Bachelor of Science in Nursing", semesters: 8 },
  { number: "07", slug: "bsc animation", name: "B.Sc Animation", description: "Animation & VFX", semesters: 6 },
  { number: "08", slug: "ba eng", name: "BA English", description: "Bachelor of Arts, English", semesters: 6 },
  { number: "09", slug: "ba jmc", name: "BA JMC", description: "Journalism & Mass Communication", semesters: 6 },
  { number: "10", slug: "bhm", name: "BHM", description: "Bachelor of Hotel Management", semesters: 8 },
  { number: "11", slug: "diploma", name: "Diploma", description: "Polytechnic Diploma", semesters: 6 },
  { number: "12", slug: "mca", name: "MCA", description: "Master of Computer Applications", semesters: 4 },
  { number: "13", slug: "mba", name: "MBA", description: "Master of Business Administration", semesters: 4 },
  { number: "14", slug: "mtech", name: "M.Tech", description: "Master of Technology", semesters: 4 },
] as const;

export type PyqCourseSlug = (typeof pyqCourses)[number]["slug"];

export function isPyqCourseSlug(value: unknown): value is PyqCourseSlug {
  return typeof value === "string" && pyqCourses.some((course) => course.slug === value);
}

export function pyqCourseDestination(slug: PyqCourseSlug) {
  return new URL(`/course/${encodeURIComponent(slug)}`, pyqOrigin).href;
}
