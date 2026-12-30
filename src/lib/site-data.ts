export type JobStatus = "ACTIVE" | "EXPIRED";

export type Company = {
    slug: string;
    name: string;
    logo: string;
    logoUrl?: string;
    website: string;
    sector: string;
    description: string;
};

export type Job = {
    slug: string;
    title: string;
    companySlug: string;
    companyName?: string;
    companyLogoUrl?: string;
    location: string;
    experience: string;
    salary: string;
    jobType: string;
    workMode: string;
    skills: string[];
    eligibility: string[];
    responsibilities: string[];
    requirements: string[];
    description: string;
    applicationUrl: string;
    sourceUrl: string;
    postedAt: string;
    expiresAt: string | null;
    status: JobStatus;
    categories: string[];
    tags: string[];
    createdAt?: string;
};

export type ContentItem = {
    slug: string;
    title: string;
    summary: string;
    body: string[];
    updatedAt: string;
    tags: string[];
};

export type Referral = {
    slug: string;
    companySlug: string;
    role: string;
    location: string;
    experience: string;
    eligibility: string;
    skills: string[];
    referralInfo: string;
    applicationUrl: string;
    postedAt: string;
    status: string;
};

export type InterviewExperience = {
    slug: string;
    companySlug: string;
    role: string;
    stage: string;
    summary: string;
    body: string[];
    postedAt: string;
    updatedAt: string;
    tags: string[];
};

export type ProgrammingQuestion = {
    slug: string;
    title: string;
    category: string;
    difficulty: string;
    question: string;
    explanation: string;
    answer: string;
    example: string;
    code: string;
    complexity: string;
    tags: string[];
};

export type Guide = {
    slug: string;
    title: string;
    category: string;
    summary: string;
    body: string[];
    sections: { title: string; body: string[] }[];
    updatedAt: string;
    tags: string[];
};

export type HiringProcess = {
    slug: string;
    companySlug: string;
    title: string;
    lastUpdated: string;
    overview: string;
    sections: { title: string; body: string[] }[];
    faq: { question: string; answer: string }[];
};

export const navLinks = [
    { href: "/fresher-jobs", label: "Fresher Jobs" },
    { href: "/remote-jobs", label: "Remote Jobs" },
    { href: "/experienced-jobs", label: "Experienced Jobs" },
    { href: "/resume", label: "Resume Preparation Guide" },
    { href: "/referrals", label: "Referrals" },
    { href: "/interview", label: "Interview & Questions" },
] as const;

export const adminNavLinks = [
    { href: "/admin/fresher-jobs", label: "Fresher Jobs" },
    { href: "/admin/remote-jobs", label: "Remote Jobs" },
    { href: "/admin/experienced-jobs", label: "Experienced Jobs" },
    { href: "/admin/referrals", label: "Referrals" },
    { href: "/admin/resume", label: "Resume Preparation Guide" },
    { href: "/admin/interview", label: "Interview & Questions" },
] as const;
export const mobileLinks = [
    ...navLinks,
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "/privacy-policy", label: "Privacy Policy" },
] as const;

export const footerSections = [
    {
        title: "Jobs",
        links: [
            { href: "/fresher-jobs", label: "Fresher Jobs" },
            { href: "/remote-jobs", label: "Remote Jobs" },
            { href: "/experienced-jobs", label: "Experienced Jobs" },
            { href: "/referrals", label: "Referrals" },
            { href: "/interview", label: "Interview & Questions" },
            { href: "/preparation", label: "Career Guides" },
            { href: "/hiring-process", label: "Hiring Process" },
        ],
    },
    {
        title: "Company",
        links: [
            { href: "/about", label: "About" },
            { href: "/contact", label: "Contact" },
            { href: "/report", label: "Report" },
            { href: "/editorial-policy", label: "Editorial Policy" },
        ],
    },
    {
        title: "Legal",
        links: [
            { href: "/privacy-policy", label: "Privacy Policy" },
            { href: "/terms", label: "Terms" },
            { href: "/disclaimer", label: "Disclaimer" },
        ],
    },
] as const;

export const popularSearches = [
    "Java Developer",
    "Python Developer",
    "Software Engineer",
    "Data Analyst",
    "Full Stack Developer",
    "Internship",
    "Freshers",
    "Remote Jobs",
];

export const categories = [
    "Java",
    "Python",
    "JavaScript",
    "SQL",
    "DSA",
    "OOP",
    "DBMS",
    "Operating Systems",
    "Computer Networks",
    "System Design",
];

export const resumeTopics = [
    "Resume Templates",
    "Fresher Resume",
    "ATS Resume",
    "Developer Resume",
    "Data Analyst Resume",
    "Cover Letter",
    "Resume Tips",
];

export const preparationTopics = [
    "Aptitude Preparation",
    "Coding Preparation",
    "DSA Preparation",
    "Java Preparation",
    "Python Preparation",
    "SQL Preparation",
    "Technical Interview Preparation",
    "HR Interview Preparation",
];

export const companyNames = ["TCS", "Infosys", "Wipro", "Accenture", "Cognizant", "Capgemini", "Amazon", "Microsoft", "Google"] as const;

export const companies: Company[] = [
    { slug: "infosys", name: "Infosys", logo: "IN", website: "https://www.infosys.com", sector: "IT Services", description: "Digital services, consulting and next-generation technology delivery." },
    { slug: "tcs", name: "TCS", logo: "TC", website: "https://www.tcs.com", sector: "IT Services", description: "Enterprise technology, engineering and cloud transformation." },
    { slug: "accenture", name: "Accenture", logo: "AC", website: "https://www.accenture.com", sector: "Consulting", description: "Consulting, strategy, technology and operations services." },
    { slug: "amazon", name: "Amazon", logo: "AM", website: "https://www.amazon.jobs", sector: "Product & Cloud", description: "Large-scale product engineering, cloud, retail and logistics systems." },
    { slug: "wipro", name: "Wipro", logo: "WI", website: "https://careers.wipro.com", sector: "IT Services", description: "IT services, consulting and business process services." },
    { slug: "cognizant", name: "Cognizant", logo: "CO", website: "https://careers.cognizant.com", sector: "IT Services", description: "Digital engineering, technology and consulting services." },
    { slug: "capgemini", name: "Capgemini", logo: "CA", website: "https://www.capgemini.com/in-en/careers/", sector: "Consulting", description: "Consulting, technology and engineering services." },
    { slug: "hcltech", name: "HCLTech", logo: "HC", website: "https://www.hcltech.com/careers", sector: "IT Services", description: "IT services, engineering and digital transformation." },
    { slug: "tech-mahindra", name: "Tech Mahindra", logo: "TM", website: "https://careers.techmahindra.com", sector: "IT Services", description: "Technology consulting, telecom and enterprise IT services." },
    { slug: "deloitte", name: "Deloitte", logo: "DE", website: "https://www.deloitte.com", sector: "Consulting", description: "Audit, tax, consulting and risk advisory services." },
    { slug: "ibm", name: "IBM", logo: "IB", website: "https://www.ibm.com/careers", sector: "Technology", description: "Hybrid cloud, AI, software and consulting services." },
    { slug: "google", name: "Google", logo: "GO", website: "https://careers.google.com", sector: "Product & AI", description: "Search, cloud, AI and developer platforms with a strong engineering focus." },
];

export const jobs: Job[] = [];

export const referralOpportunities: Referral[] = [];

export const interviewExperiences: InterviewExperience[] = [];

export const programmingQuestions: ProgrammingQuestion[] = [
    { slug: "reverse-a-linked-list", title: "Reverse a Linked List", category: "DSA", difficulty: "Easy", question: "Reverse a singly linked list and return the new head.", explanation: "In a singly linked list every node points to the next node, and the last node points to null. To reverse the list we walk through it once and make every node point to the node before it instead. The difficulty is that as soon as we change current.next, we lose the link to the rest of the list, so we must save the next node first. We keep three references: prev (the already reversed part, initially null), current (the node we are processing) and next (the rest of the list). In each step we save next, point current back to prev, then move prev and current one step forward. When current becomes null, prev points to the old last node, which is the new head. Interviewers often ask for the recursive version as a follow-up: reverse the rest of the list from head.next, then set head.next.next = head and head.next = null. The recursive version is shorter but uses O(n) stack space, which can overflow for very long lists. Common mistakes are forgetting to return prev instead of head, and not handling an empty list or a list with one node, both of which the iterative code handles naturally.", answer: "Use three pointers: previous, current and next. Save next, reverse the link, then move both pointers forward until current is null; return previous.", example: "1 -> 2 -> 3 becomes 3 -> 2 -> 1", code: `function reverseList(head) {\n  let prev = null;\n  let current = head;\n  while (current) {\n    const next = current.next;\n    current.next = prev;\n    prev = current;\n    current = next;\n  }\n  return prev;\n}`, complexity: "Time: O(n), Space: O(1)", tags: ["linked-list", "dsa", "interview"] },
    { slug: "sql-inner-join-explained", title: "What is an INNER JOIN?", category: "SQL", difficulty: "Easy", question: "Explain how INNER JOIN works in SQL.", explanation: "An INNER JOIN combines rows from two tables and returns only the rows where the join condition is true in both tables. Suppose an employees table has a department_id column and a departments table has id and name. Joining them ON e.department_id = d.id returns each employee together with their department name. Employees whose department_id is NULL or does not exist in departments are not returned, and departments with no employees are not returned either. This is the key difference from a LEFT JOIN, which keeps all rows from the left table and fills missing right-side values with NULL. In interviews you may be asked to find employees without a department; INNER JOIN cannot do that, but a LEFT JOIN with WHERE d.id IS NULL can. If the join column contains duplicate matches, INNER JOIN returns one row for every matching pair, so the result can have more rows than either table. For good performance, the columns used in the join condition should be indexed, especially on large tables. INNER JOIN and plain JOIN mean the same thing in standard SQL.", answer: "INNER JOIN returns only the rows that have matching values in both tables based on the join condition; unmatched rows from either table are excluded.", example: "SELECT * FROM employees e INNER JOIN departments d ON e.department_id = d.id;", code: "", complexity: "Depends on table size and indexes", tags: ["sql", "joins", "database"] },
];

export const resumeResources: ContentItem[] = [];

export { preparationGuides, hiringProcesses } from "./guides-content";

export const legalPages = [
    { slug: "about", title: "About Jobs4U" },
    { slug: "contact", title: "Contact Jobs4U" },
    { slug: "privacy-policy", title: "Privacy Policy" },
    { slug: "terms", title: "Terms of Use" },
    { slug: "disclaimer", title: "Disclaimer" },
    { slug: "editorial-policy", title: "Editorial Policy" },
    { slug: "report", title: "Report an Error" },
] as const;

export const analyticsEventTypes = ["page_view", "job_view", "apply_click", "referral_view", "referral_click", "resume_view", "interview_view", "question_view", "search", "share_click"] as const;

export function getCompany(slug: string) {
    return companies.find((company) => company.slug === slug);
}

export function formatDate(value: string) {
    return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(new Date(value));
}

export function isJobActive(job: Job, now = new Date()) {
    void now;
    return job.status === "ACTIVE";
}

export function getJobStatus(job: Job, now = new Date()): JobStatus {
    return isJobActive(job, now) ? "ACTIVE" : "EXPIRED";
}

export function getActiveJobs() {
    return jobs.filter((job) => isJobActive(job)).sort((left, right) => new Date(right.postedAt).getTime() - new Date(left.postedAt).getTime());
}

export function getJobsByType(type: "fresher" | "remote" | "experienced") {
    const matcher: Record<typeof type, (job: Job) => boolean> = {
        fresher: (job) => job.categories.includes("Fresher") || /fresher/i.test(job.experience),
        remote: (job) => job.workMode.toLowerCase().includes("remote"),
        experienced: (job) => job.categories.includes("Experienced") || /\d/.test(job.experience),
    };

    return getActiveJobs().filter(matcher[type]);
}

export function getJobBySlug(slug: string) {
    return jobs.find((job) => job.slug === slug);
}

export function getRelatedJobs(job: Job) {
    return getActiveJobs().filter((candidate) => candidate.slug !== job.slug).filter((candidate) => candidate.companySlug === job.companySlug || candidate.categories.some((category) => job.categories.includes(category))).slice(0, 4);
}

export function getLatestItems<T extends { updatedAt?: string; postedAt?: string }>(items: T[], limit = 3) {
    return [...items].sort((left, right) => new Date(right.updatedAt ?? right.postedAt ?? 0).getTime() - new Date(left.updatedAt ?? left.postedAt ?? 0).getTime()).slice(0, limit);
}
