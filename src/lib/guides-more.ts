import type { Guide, HiringProcess } from "./site-data";

const UPDATED = "2026-12-30T00:00:00.000Z";

export const moreGuides: Guide[] = [
    {
        slug: "fresher-salary-guide",
        title: "Fresher Salary in India: CTC, In-Hand Pay and How to Read an Offer Letter",
        category: "Offer & Salary",
        updatedAt: UPDATED,
        summary: "What CTC really means, how to estimate your monthly in-hand salary, what bonds and variable pay are, and the questions to ask before you accept your first offer.",
        tags: ["Salary", "Freshers", "Offer Letter"],
        body: [
            "Almost every fresher is surprised by their first salary slip. An offer of 4 LPA does not mean you receive 33,000 rupees in your bank account every month. The number written on most Indian offer letters is the Cost to Company (CTC), which includes money you never receive monthly, such as the employer's provident fund contribution, gratuity, insurance and sometimes a joining bonus or variable pay.",
            "This guide explains each part of a typical fresher salary structure, shows how to estimate your in-hand pay, and lists the clauses you should read carefully before signing. Exact numbers differ by company, city and year, so treat the examples here as illustrations, not promises.",
        ],
        sections: [
            {
                title: "CTC, gross salary and in-hand salary are different numbers",
                body: [
                    "CTC is the total amount the company expects to spend on you in a year. Gross salary is the part of CTC that is paid to you as salary before deductions; it excludes items such as the employer's PF share and gratuity. In-hand (or net take-home) salary is what reaches your bank account after deductions such as your own PF contribution, professional tax and income tax (TDS).",
                    "When you compare two offers, compare the fixed gross salary and the in-hand amount, not only the CTC. An offer with a higher CTC can pay less every month if a large part of it is variable, deferred or one-time.",
                ],
            },
            {
                title: "Common components of a fresher salary",
                body: [
                    "Basic salary is usually the largest fixed part and is the base for PF and gratuity calculations. House Rent Allowance (HRA) can reduce your tax if you pay rent and claim it under the rules that apply to your tax regime. Special allowance or flexible benefits make up the rest of the fixed pay.",
                    "Provident Fund (PF): under the EPF scheme both you and the employer typically contribute 12% of basic salary (some companies cap this at a fixed wage limit). Your share is deducted from your salary; the employer's share is usually shown inside CTC. The money is yours and earns interest, but you cannot spend it monthly.",
                    "Gratuity is generally paid only if you complete five years of continuous service, so for most freshers it is part of CTC that they will not receive if they switch early. Variable pay or a performance bonus depends on your rating and the company's results and may be paid quarterly or yearly. A joining bonus is a one-time amount and often has to be returned if you leave within a set period.",
                ],
            },
            {
                title: "How to estimate your monthly in-hand salary",
                body: [
                    "Start with the fixed gross salary for the year and divide by 12. Subtract your PF contribution (12% of monthly basic, unless the company uses a capped wage), professional tax if your state charges it (for example, Karnataka and Maharashtra do), and the estimated monthly income tax. Under the new tax regime, many freshers with a modest salary pay little or no income tax after the standard deduction and rebate, but check the rules for the current financial year because limits change in each Budget.",
                    "Example (illustrative only): a CTC of 4,00,000 might contain about 3,60,000 of fixed gross pay, with the rest in employer PF and gratuity. If basic is 1,60,000 a year, your PF is about 1,600 a month. After PF and professional tax, a monthly in-hand of roughly 28,000 to 29,000 would be typical before any tax. Ask HR for a salary breakup; most companies share an annexure with the offer.",
                ],
            },
            {
                title: "Typical fresher ranges (and why they vary)",
                body: [
                    "For engineering graduates, large IT services companies have historically offered entry roles in the range of roughly 3 to 4.5 LPA, with higher tracks (often called digital, specialist or premium roles) offering more for candidates who do well in coding tests. Product companies, startups and global capability centres often pay more for strong coders, but they also hire fewer freshers and have harder interviews.",
                    "Non-engineering graduates in roles such as customer support, operations or sales may see different structures, often with shift allowances or incentives. These ranges move every year, so use recent official notifications and multiple sources such as offer discussions with seniors rather than a single number you saw online.",
                ],
            },
            {
                title: "Service agreements and bonds",
                body: [
                    "Some companies ask freshers to sign a service agreement that requires you to stay for a fixed period or pay an amount if you leave early. Read this clause carefully: note the duration, the amount, whether it reduces over time, and whether it applies during training. Ask HR to confirm the terms in writing if anything is unclear.",
                    "Never give original educational certificates to an employer as a security deposit. Genuine employers verify your documents and return them; holding originals is a common complaint in fraudulent and unfair job offers.",
                ],
            },
            {
                title: "Questions to ask before accepting an offer",
                body: [
                    "What is the fixed monthly in-hand salary? Which part of CTC is variable, and how was it paid last year? Is there a joining bonus, and when would it have to be repaid? Is there a bond or notice period during probation? What is the joining location and can it change? Is relocation support or accommodation provided during training?",
                    "Asking these questions politely is normal and does not make you look difficult. Recruiters answer them every day.",
                ],
            },
            {
                title: "Red flags in an offer",
                body: [
                    "Be careful if an offer arrives without any interview, comes from a personal email address (such as a free webmail account) instead of the company domain, asks you to pay a registration, training, laptop or 'refundable security' fee, or pressures you to accept within hours. Genuine companies do not charge candidates to join. Our guide on avoiding fake job offers explains how to verify an offer letter.",
                ],
            },
        ],
    },
    {
        slug: "off-campus-placement-guide",
        title: "How to Get a Job Off Campus as a Fresher: A Step-by-Step Plan",
        category: "Placement",
        updatedAt: UPDATED,
        summary: "A practical weekly plan for freshers without campus placement: where to find genuine openings, how to apply so recruiters respond, and how to track applications.",
        tags: ["Off Campus", "Freshers", "Job Search"],
        body: [
            "Many graduates in India do not get placed through their college. Some colleges have few recruiters, some students miss eligibility because of backlogs or a gap, and some simply want a different kind of role. Off-campus hiring is how a large share of freshers find their first job, but it needs a plan; sending the same resume to hundreds of links rarely works.",
            "This guide gives you a routine you can follow every week, based on what consistently works for freshers who get hired off campus.",
        ],
        sections: [
            {
                title: "Decide on one or two target roles",
                body: [
                    "Recruiters shortlist candidates whose resume matches the role. 'Any IT job' is not a target. Pick one or two roles you can prepare for properly, for example Java developer and software tester, or data analyst and business analyst. Your resume, projects, LinkedIn headline and interview preparation should all point to those roles.",
                    "If you are unsure, look at twenty current fresher job descriptions for a role and count which skills appear most often. That list becomes your learning plan.",
                ],
            },
            {
                title: "Where genuine off-campus openings are posted",
                body: [
                    "The most reliable source is the official careers page of each company. Large recruiters such as TCS, Infosys, Wipro, Accenture, Cognizant, Capgemini, HCLTech and Tech Mahindra announce off-campus drives on their own careers sites. Government portals such as the National Career Service also list openings. Job boards and aggregators, including Jobs4U, help you discover openings, but always apply through the official link.",
                    "Make a list of 30 to 50 companies that hire for your target role and check their careers pages once a week. Set job alerts on two or three portals rather than ten, so you actually read them.",
                ],
            },
            {
                title: "Apply early and apply properly",
                body: [
                    "Popular fresher openings receive thousands of applications in the first few days, and some close early. Applying within the first 48 hours improves your chance of being seen. Fill every field in the application form, upload a resume tailored to that role, and check that your phone number and email are correct.",
                    "Quality beats quantity. Ten well-matched applications a week, each with a resume adjusted to the job description, usually produce more interview calls than a hundred generic ones.",
                ],
            },
            {
                title: "Use referrals and LinkedIn the right way",
                body: [
                    "A referral from an employee moves your resume into a separate queue in many companies. Find alumni from your college who work at the company, send a short, polite message, mention the exact job ID, and attach or link your resume. Do not ask strangers for a job; ask whether they would be comfortable referring you for a specific opening that matches your profile.",
                    "Keep your LinkedIn profile complete and consistent with your resume. Recruiters often search LinkedIn for fresher candidates with specific skills, and a clear headline such as 'Java Developer | Spring Boot | SQL | 2026 Graduate' helps them find you.",
                ],
            },
            {
                title: "Prepare for the test before you get the test link",
                body: [
                    "Most off-campus drives start with an online assessment: aptitude, logical reasoning, verbal ability and often coding. Candidates who start preparing after receiving the test link usually run out of time. Spend 45 to 60 minutes every day on aptitude and coding practice so you are always ready.",
                    "Read the hiring process guides for the companies you are targeting. Each company's test has its own style, and knowing the pattern in advance is a real advantage.",
                ],
            },
            {
                title: "Track every application",
                body: [
                    "Keep a simple spreadsheet with the company, role, job ID, date applied, source, referral (if any) and current status. Review it every Sunday. This stops you from applying twice, helps you follow up after two or three weeks, and shows you which sources actually lead to interviews.",
                ],
            },
            {
                title: "A sample weekly routine",
                body: [
                    "Monday to Friday: one hour of aptitude and coding, 30 minutes of applying to new openings. Saturday: work on a project or improve an existing one, and update your GitHub. Sunday: review your tracker, send referral requests, and do one mock interview with a friend.",
                    "Stay away from anyone who promises a guaranteed job in exchange for money. Real off-campus hiring is free for candidates.",
                ],
            },
        ],
    },
    {
        slug: "linkedin-profile-for-freshers",
        title: "LinkedIn Profile Tips for Freshers: Get Found by Recruiters",
        category: "Profile",
        updatedAt: UPDATED,
        summary: "How to write a LinkedIn headline, About section, projects and skills as a fresher so recruiters can find you, plus how to message alumni for referrals.",
        tags: ["LinkedIn", "Freshers", "Personal Branding"],
        body: [
            "Recruiters in India use LinkedIn every day to search for candidates, verify resumes and check referrals. A fresher with a complete, focused profile is easier to find and easier to trust. You do not need thousands of connections or viral posts; you need a profile that clearly answers 'what can this person do?'",
            "Work through the sections below in order. Most freshers can finish a strong profile in one afternoon.",
        ],
        sections: [
            {
                title: "Photo and background",
                body: [
                    "Use a clear, recent photo of your face with a plain background and good light. It does not have to be a studio photo, but avoid group pictures, sunglasses and heavy filters. A simple background banner related to your field is optional.",
                ],
            },
            {
                title: "Headline: the most important line",
                body: [
                    "By default LinkedIn shows 'Student at XYZ College', which tells recruiters nothing. Recruiters search by skills and role names, so your headline should contain them. Examples: 'Aspiring Java Developer | Spring Boot, SQL, REST APIs | B.Tech CSE 2026' or 'Data Analyst Fresher | Excel, SQL, Power BI | Open to Work'.",
                    "Keep it honest. If you list a skill in the headline, be ready to answer interview questions on it.",
                ],
            },
            {
                title: "About section",
                body: [
                    "Write three to five short lines in the first person: what you studied, what you have built, what you are good at, and what role you are looking for. Mention one specific project or achievement. End with how to contact you or a line saying you are open to fresher roles in your target area.",
                    "Avoid long paragraphs of adjectives such as 'passionate, dedicated, hardworking'. Concrete facts are more convincing.",
                ],
            },
            {
                title: "Projects, experience and education",
                body: [
                    "Add internships under Experience with a two-line description of what you did. Use the Projects section (or Featured) for your best two or three projects, with a link to GitHub or a live demo. Describe the problem, the technologies and your result in plain language.",
                    "Education should show your degree, college, years and, if it is good, your CGPA. Add relevant coursework only if it supports your target role.",
                ],
            },
            {
                title: "Skills and certifications",
                body: [
                    "Add the skills that match your target role and put the most important ones at the top. Ask classmates or internship mentors to endorse the skills they have actually seen you use. Add certifications that are relevant and from recognised providers; a few strong ones are better than many minor ones.",
                ],
            },
            {
                title: "Turn on 'Open to Work' and set preferences",
                body: [
                    "Use the Open to Work feature and set your job titles, locations (including remote) and start date. You can choose to show it to recruiters only, if you prefer. This helps your profile appear in recruiter searches.",
                ],
            },
            {
                title: "How to ask alumni for a referral",
                body: [
                    "Send a connection request with a short note: who you are, why you are writing, and the exact job. For example: 'Hi Priya, I am a 2026 CSE graduate from your college. I saw the Associate Software Engineer opening (Job ID 12345) at your company and my profile matches the Java and SQL requirements. Would you be open to referring me? My resume is linked here. Thank you for your time.'",
                    "If they do not reply, do not send repeated messages. Thank anyone who helps, and update them if you get the job; people remember that.",
                ],
            },
            {
                title: "Post occasionally, and post genuinely",
                body: [
                    "You do not need to post daily. Sharing a project you finished, a certificate you earned or something you learned once or twice a month keeps your profile active. Be careful with job posts on LinkedIn that ask for payment or personal documents over chat; genuine recruiters do not ask freshers to pay.",
                ],
            },
        ],
    },
    {
        slug: "group-discussion-tips",
        title: "Group Discussion Tips for Freshers: How GD Rounds Are Evaluated",
        category: "Soft Skills",
        updatedAt: UPDATED,
        summary: "What evaluators look for in a group discussion round, how to start, contribute and conclude, common topic types, and mistakes that get candidates eliminated.",
        tags: ["Group Discussion", "Communication", "Placement"],
        body: [
            "Some companies and many management and banking recruiters still use a group discussion (GD) round to filter freshers. Eight to twelve candidates discuss a topic for 10 to 20 minutes while evaluators watch. Many candidates think the loudest person wins; in reality, evaluators are looking for people who can think clearly, communicate calmly and work with others.",
            "This guide explains what is evaluated and how to prepare without memorising scripts.",
        ],
        sections: [
            {
                title: "What evaluators observe",
                body: [
                    "Content: do your points make sense, and are they supported by facts or examples? Communication: are you clear, audible and easy to follow? Listening: do you build on or respond to what others said? Leadership: do you help move the group forward, for example by summarising or bringing the discussion back to the topic? Attitude: do you stay polite when you disagree?",
                    "You do not need to speak the most. Three or four strong, well-timed contributions are usually better than ten interruptions.",
                ],
            },
            {
                title: "Common types of GD topics",
                body: [
                    "Current affairs and economy (for example, the impact of digital payments or electric vehicles in India), technology and society (artificial intelligence and jobs, social media and privacy), abstract topics (for example, 'Zero' or 'Red vs Blue', where creativity matters), and case-based topics where the group must solve a business problem.",
                    "Prepare by reading one newspaper or reliable news summary every day and noting two or three facts about major topics. Facts with numbers make your points stronger.",
                ],
            },
            {
                title: "Starting the discussion",
                body: [
                    "Opening the GD can earn credit, but only if you open well. Define the topic, mention why it matters, and suggest two or three angles the group could discuss. If you are unsure about the topic, it is better to listen for a minute and enter with a strong point than to start with a weak one.",
                ],
            },
            {
                title: "Contributing during the discussion",
                body: [
                    "Use simple structures: make a point, give a reason, and add an example. Refer to others by name or idea: 'Building on what Rahul said about rural access...'. If you disagree, say so respectfully: 'I see it differently, because...'. If someone quiet has not spoken, inviting them in is a sign of leadership.",
                    "When the discussion becomes chaotic, a short summary of the points so far can bring order, and evaluators notice this.",
                ],
            },
            {
                title: "Concluding",
                body: [
                    "If the moderator asks for a conclusion, summarise the main views from both sides in a balanced way rather than repeating only your own opinion. A good conclusion is short, neutral and covers the key arguments raised by the group.",
                ],
            },
            {
                title: "Mistakes that get candidates eliminated",
                body: [
                    "Shouting or talking over others, staying completely silent, giving wrong facts confidently, using aggressive body language, going off-topic, and speaking in very long monologues. Also avoid sensitive personal remarks on religion, caste or politics; stay focused on facts and the topic.",
                ],
            },
            {
                title: "How to practise",
                body: [
                    "Form a group of five or six friends and run a 15-minute GD twice a week with a different topic each time. Rotate one person as the observer who gives feedback. Record a session on a phone if everyone agrees, and watch how often you interrupted or lost your point. Practising on video calls is also useful because many companies now conduct GDs online.",
                ],
            },
        ],
    },
    {
        slug: "python-interview-questions",
        title: "Python Interview Questions for Freshers with Clear Answers",
        category: "Python",
        updatedAt: UPDATED,
        summary: "Frequently asked Python interview questions for freshers: data types, mutability, lists vs tuples, dictionaries, functions, OOP, exceptions and simple coding problems.",
        tags: ["Python", "Interview", "Freshers"],
        body: [
            "Python is one of the most common languages in fresher interviews, for developer, data analyst, testing and automation roles. Interviewers rarely ask obscure features; they check whether you understand the basics well enough to write correct code and explain it. This guide covers questions that come up again and again, with short, accurate answers you should be able to explain in your own words.",
        ],
        sections: [
            {
                title: "What are Python's key features?",
                body: [
                    "Python is a high-level, interpreted (more precisely, compiled to bytecode and run by the interpreter), dynamically typed language with automatic memory management. It supports procedural, object-oriented and functional programming. Its large standard library and ecosystem (for example, NumPy, pandas, Django and Flask) make it popular for web development, data work and automation.",
                ],
            },
            {
                title: "Mutable vs immutable types",
                body: [
                    "Immutable objects cannot be changed after creation: int, float, str, tuple, frozenset and bool. Mutable objects can be changed in place: list, dict, set and most user-defined objects. This matters because when you pass a list to a function and modify it inside, the caller sees the change. When you 'modify' a string, Python creates a new string instead.",
                    "A classic follow-up is the mutable default argument trap: def add(item, items=[]) reuses the same list across calls. The fix is to use items=None and create a new list inside the function.",
                ],
            },
            {
                title: "List vs tuple vs set vs dictionary",
                body: [
                    "A list is an ordered, mutable sequence that allows duplicates. A tuple is ordered and immutable, so it can be used as a dictionary key if all its items are hashable. A set is an unordered collection of unique, hashable items with fast membership checks. A dictionary stores key-value pairs; keys must be hashable and unique, and since Python 3.7 dictionaries preserve insertion order.",
                    "Membership checks (x in collection) are on average O(1) for sets and dictionaries but O(n) for lists, which is why converting a list to a set can speed up repeated lookups.",
                ],
            },
            {
                title: "What is the difference between == and is?",
                body: [
                    "== checks whether two objects have equal values. is checks whether two names refer to the same object in memory. Use is for comparisons with None (if value is None) and == for comparing values. Do not rely on is for numbers or strings; small integer and string caching makes results look surprising.",
                ],
            },
            {
                title: "Explain *args and **kwargs",
                body: [
                    "*args collects extra positional arguments into a tuple, and **kwargs collects extra keyword arguments into a dictionary. They let a function accept a variable number of arguments, and they are often used in wrappers and decorators that pass arguments through to another function.",
                ],
            },
            {
                title: "List comprehensions and generators",
                body: [
                    "A list comprehension builds a list in one expression: squares = [n * n for n in range(10) if n % 2 == 0]. A generator expression uses parentheses and produces items lazily, one at a time, which saves memory for large data: total = sum(n * n for n in range(10_000_000)).",
                    "A generator function uses yield instead of return. Each call to next() resumes the function where it stopped. Generators are useful for reading large files line by line or producing long sequences.",
                ],
            },
            {
                title: "OOP in Python",
                body: [
                    "A class is defined with the class keyword, and __init__ initialises a new object. self refers to the current instance. Python supports inheritance (including multiple inheritance, resolved with the method resolution order), method overriding and polymorphism. There are no true private members; a leading underscore is a convention, and a double underscore triggers name mangling.",
                    "Know the difference between instance methods, @classmethod (receives the class as cls) and @staticmethod (receives neither). Also know what special methods such as __str__, __repr__, __len__ and __eq__ do.",
                ],
            },
            {
                title: "Exceptions",
                body: [
                    "Use try / except to handle errors, else for code that should run only if no exception occurred, and finally for clean-up that must always run. Catch specific exceptions (except ValueError) instead of a bare except, which hides bugs. The with statement uses context managers to close files and release resources automatically.",
                ],
            },
            {
                title: "What is a decorator?",
                body: [
                    "A decorator is a function that takes another function and returns a new function that adds behaviour, such as logging, timing or access checks, without changing the original code. @decorator above a function definition is shorthand for func = decorator(func). Use functools.wraps inside a decorator to keep the original function's name and docstring.",
                ],
            },
            {
                title: "Shallow copy vs deep copy",
                body: [
                    "A shallow copy (list.copy(), copy.copy(), or slicing) creates a new outer object but keeps references to the same inner objects. A deep copy (copy.deepcopy()) recursively copies everything. If you copy a list of lists shallowly and change an inner list, the change appears in both copies.",
                ],
            },
            {
                title: "Common coding questions to practise",
                body: [
                    "Reverse a string (s[::-1]) and check for a palindrome; count the frequency of characters using a dictionary or collections.Counter; find the second largest number in a list without sorting; remove duplicates while keeping order; check whether two strings are anagrams; find pairs in a list that add up to a target using a set; and read a file and count words.",
                    "For each problem, be ready to explain the time complexity and an alternative approach. Our coding preparation guide lists more problems in order of difficulty.",
                ],
            },
        ],
    },
];

export const moreHiringProcesses: HiringProcess[] = [
    {
        slug: "hcltech",
        companySlug: "hcltech",
        title: "HCLTech Hiring Process for Freshers",
        lastUpdated: UPDATED,
        overview: "How HCLTech hires engineering and science graduates: application routes, the online assessment, technical and HR interviews, and how to prepare.",
        sections: [
            {
                title: "Overview",
                body: [
                    "HCLTech (HCL Technologies) is one of India's largest IT services companies and hires freshers through campus drives, off-campus drives posted on its careers website, and early-career programmes. Fresher roles for graduates are commonly titled Graduate Engineer Trainee or similar, and are offered in software development, testing, infrastructure and support streams.",
                    "HCLTech also runs TechBee, an early-career programme for students who have completed class 12, which combines training and work. That programme has its own eligibility rules and is separate from graduate hiring.",
                    "Hiring patterns change between cycles, so always read the official notification for the drive you are applying to.",
                ],
            },
            {
                title: "Eligibility (typical)",
                body: [
                    "Graduate drives are usually open to B.E., B.Tech, MCA and M.Sc (Computer Science or IT) candidates from specified batches, with a minimum score in class 10, class 12 and graduation and no active backlogs at the time of joining. Some streams accept B.Sc and BCA graduates. Check the batch years, branches and percentage criteria in each notification before applying.",
                ],
            },
            {
                title: "Online assessment",
                body: [
                    "The first round is usually an online test covering quantitative aptitude, logical reasoning and verbal ability. Developer roles often include a technical section with programming, data structures, DBMS and operating system multiple-choice questions, and one or two coding problems.",
                    "Aptitude questions are mostly of moderate difficulty, so speed and accuracy matter more than advanced tricks. Practise percentages, ratios, time and work, time and distance, number series and seating arrangements under a timer.",
                ],
            },
            {
                title: "Technical interview",
                body: [
                    "Expect questions on your final-year project, the programming language on your resume, OOP concepts, basic data structures, SQL queries and joins, and for infrastructure roles, networking and operating system basics. You may be asked to write a short program, such as reversing a string or finding duplicates in an array.",
                    "Be ready to explain exactly what you did in your project and why you made your technology choices. Interviewers often go deep into one project rather than asking about many topics.",
                ],
            },
            {
                title: "HR interview and joining",
                body: [
                    "The HR round covers your background, willingness to relocate and work in shifts if required, career goals and any education gap. After selection, candidates receive an offer and later joining instructions, followed by training. Read the offer letter carefully for location, training period and any service agreement.",
                ],
            },
        ],
        faq: [
            { question: "Is HCLTech TechBee the same as fresher hiring for graduates?", answer: "No. TechBee is an early-career programme for students after class 12. Graduates apply through campus or off-campus graduate drives." },
            { question: "Does HCLTech charge a registration fee?", answer: "Genuine HCLTech hiring does not ask candidates to pay. Treat any request for payment as a scam and verify through the official careers website." },
        ],
    },
    {
        slug: "tech-mahindra",
        companySlug: "tech-mahindra",
        title: "Tech Mahindra Hiring Process for Freshers",
        lastUpdated: UPDATED,
        overview: "The Tech Mahindra fresher selection process: online assessment sections including essay writing, technical and HR interviews, and preparation tips.",
        sections: [
            {
                title: "Overview",
                body: [
                    "Tech Mahindra hires freshers for software engineering, testing, network and business process roles through campus drives and off-campus registrations on its careers portal. A common fresher designation for engineering graduates is Associate Software Engineer, though titles vary by stream.",
                    "The process and test sections can change between drives, so treat this as a general guide and follow the official instructions sent to you.",
                ],
            },
            {
                title: "Eligibility (typical)",
                body: [
                    "Engineering, MCA and M.Sc graduates from eligible batches can usually apply for technical roles, with minimum marks in class 10, class 12 and graduation and no active backlogs. Business process roles may accept graduates from any stream. Read the batch and branch criteria in the notification.",
                ],
            },
            {
                title: "Online assessment",
                body: [
                    "Candidates commonly report an online test with aptitude (quantitative and logical reasoning), verbal ability, and technical questions on programming and computer fundamentals, sometimes followed by a coding section. Tech Mahindra assessments have often included an essay or email writing task, which checks grammar, structure and clarity, and a personality or psychometric questionnaire.",
                    "For the essay, practise writing 150 to 250 words on general topics in 10 to 15 minutes: an introduction, two or three clear points, and a short conclusion. Avoid spelling mistakes and very long sentences. For the psychometric questionnaire, answer honestly and consistently; there is no point trying to guess the 'right' answer.",
                ],
            },
            {
                title: "Technical interview",
                body: [
                    "Interviewers usually ask about your project, OOP principles, a programming language such as C, Java or Python, basic data structures, DBMS and SQL, and sometimes networking or operating system concepts depending on the role. Writing a small program on paper or in a shared editor is common.",
                ],
            },
            {
                title: "HR interview",
                body: [
                    "The HR interview covers communication, relocation, shifts, your interest in the company and documents. Research Tech Mahindra's business areas, such as its telecom and enterprise technology services, so you can answer 'Why Tech Mahindra?' with something specific.",
                ],
            },
        ],
        faq: [
            { question: "Is the essay section important?", answer: "Yes. Poor writing can lead to rejection even with good aptitude scores, so practise timed writing on general topics." },
            { question: "How do I prepare for the psychometric test?", answer: "There is little to prepare. Read each statement carefully and answer honestly; inconsistent answers are easier to spot than honest ones." },
        ],
    },
    {
        slug: "deloitte",
        companySlug: "deloitte",
        title: "Deloitte Hiring Process for Freshers (Deloitte USI)",
        lastUpdated: UPDATED,
        overview: "How Deloitte's India offices (Deloitte USI) hire freshers as analysts: application, online assessment, group or JAM rounds, and technical and HR interviews.",
        sections: [
            {
                title: "Overview",
                body: [
                    "Deloitte hires freshers in India mainly through Deloitte USI (the US-India offices) for roles such as Analyst in technology consulting, risk advisory, audit and tax, and business services. Campus hiring is common, and the firm also posts off-campus openings on its careers site. Technology analyst roles often involve software development, testing, data, cloud or enterprise application work for clients.",
                    "Each business has its own selection steps, so check the job description for the specific role you apply to.",
                ],
            },
            {
                title: "Eligibility (typical)",
                body: [
                    "Technology roles usually accept B.E., B.Tech, MCA and M.Sc graduates from eligible batches with consistent academic scores and no active backlogs. Audit, tax and business roles accept commerce and other graduates, and some prefer professional qualifications. Exact cut-offs are listed in each drive notice.",
                ],
            },
            {
                title: "Online assessment",
                body: [
                    "The online assessment commonly includes quantitative aptitude, logical reasoning and verbal ability, and for technology roles, technical multiple-choice questions and coding. Some campus drives have used a national-level assessment format with similar sections. Verbal ability carries real weight for consulting roles, because analysts write emails and documents for clients from the first month.",
                ],
            },
            {
                title: "Group discussion or JAM round",
                body: [
                    "Some Deloitte drives include a group discussion or a JAM (Just A Minute) round, where you speak on a topic for about a minute without hesitation or repetition. These rounds test communication and confidence. Our group discussion guide explains how GD rounds are evaluated.",
                ],
            },
            {
                title: "Technical and HR interviews",
                body: [
                    "For technology analyst roles, the technical interview covers your projects, a programming language, OOP, DBMS and SQL, and sometimes basics of cloud or web development. Interviewers often ask how you would explain a technical idea to a non-technical client, so practise explaining your project simply.",
                    "The HR or partner discussion checks your motivation for consulting, teamwork, handling pressure and flexibility. Be prepared to discuss situations from college where you worked in a team or handled a deadline.",
                ],
            },
        ],
        faq: [
            { question: "Is Deloitte USI the same as Deloitte India?", answer: "They are different parts of the Deloitte network. USI supports US clients from India, while Deloitte India serves clients in India. Check which entity is hiring in the job description." },
            { question: "Do I need coding skills for a Deloitte analyst role?", answer: "For technology analyst roles, yes; basic programming and SQL are expected. Audit, tax and business roles focus more on domain knowledge and communication." },
        ],
    },
    {
        slug: "amazon",
        companySlug: "amazon",
        title: "Amazon Hiring Process for Freshers (SDE-1 and Other Entry Roles)",
        lastUpdated: UPDATED,
        overview: "How Amazon hires new graduates in India: the online assessment, technical interviews on data structures and algorithms, and Leadership Principles questions.",
        sections: [
            {
                title: "Overview",
                body: [
                    "Amazon hires freshers in India for Software Development Engineer (SDE-1) roles through campus hiring and university or new-graduate openings on amazon.jobs. It also hires graduates for non-coding roles such as operations, customer service, support and business analyst positions, each with its own process.",
                    "Amazon interviews are known for two parts: strong data structures and algorithms questions, and behavioural questions based on Amazon's Leadership Principles. Preparing only one of them is a common reason candidates are rejected.",
                ],
            },
            {
                title: "Online assessment (SDE-1)",
                body: [
                    "The online assessment usually includes coding problems of medium difficulty to be solved in a fixed time, and may include a work-style survey or work-simulation section that asks how you would act in workplace situations. Coding problems often involve arrays, strings, hash maps, trees, graphs, sorting, greedy approaches and dynamic programming.",
                    "Write clean code that handles edge cases, because hidden test cases check empty inputs, large inputs and duplicates. Practise in the language you are most comfortable with.",
                ],
            },
            {
                title: "Technical interviews",
                body: [
                    "Candidates who clear the assessment usually have several interviews, each mixing one or two coding problems with behavioural questions. Interviewers expect you to talk through your approach before coding, discuss time and space complexity, and improve a brute-force solution. You may also face a 'Bar Raiser', an experienced interviewer from another team who helps keep the hiring bar consistent.",
                    "Practise explaining your thinking out loud. A correct answer with no explanation scores lower than a clear thought process with a small bug that you find and fix.",
                ],
            },
            {
                title: "Leadership Principles",
                body: [
                    "Amazon publishes its Leadership Principles, such as Customer Obsession, Ownership, Dive Deep, Bias for Action and Learn and Be Curious. Behavioural questions ask for real examples: 'Tell me about a time you took ownership of a problem' or 'Tell me about a time you failed'.",
                    "Prepare six to eight stories from projects, internships, college events or part-time work, and structure each with the STAR method: Situation, Task, Action (what you did, not the team) and Result (with a number if possible). Freshers can use college projects; what matters is a genuine story and what you learned.",
                ],
            },
            {
                title: "How to prepare",
                body: [
                    "Solve problems by topic rather than randomly: arrays and strings, hashing, two pointers, sliding window, stacks and queues, linked lists, trees, graphs (BFS and DFS), heaps, and dynamic programming. Do mock interviews with friends, and read the Leadership Principles on Amazon's website until you can connect each one to one of your stories.",
                    "Apply only through amazon.jobs or official campus channels. Amazon does not charge candidates for interviews or offers.",
                ],
            },
        ],
        faq: [
            { question: "How many interview rounds does Amazon have for SDE-1?", answer: "It varies, but after the online assessment there are commonly several technical and behavioural interviews, sometimes held on the same day." },
            { question: "Which language should I use?", answer: "Any mainstream language you know well, such as Java, C++ or Python. Fluency matters more than the language itself." },
        ],
    },
    {
        slug: "ibm",
        companySlug: "ibm",
        title: "IBM Hiring Process for Freshers in India",
        lastUpdated: UPDATED,
        overview: "IBM India's fresher hiring steps: online application, cognitive ability games, English and coding assessments, and technical and HR interviews.",
        sections: [
            {
                title: "Overview",
                body: [
                    "IBM hires freshers in India for roles such as Associate System Engineer, Associate Developer, Application Developer and Data or Cloud associate positions, through campus drives and entry-level openings on its careers site. Roles span IBM Consulting, IBM Software and other units, and each has its own skill requirements.",
                    "The steps described below are common in recent cycles but may differ by role and year.",
                ],
            },
            {
                title: "Eligibility (typical)",
                body: [
                    "Most technical entry roles accept B.E., B.Tech, MCA and M.Sc graduates from eligible batches. IBM may also hire BCA and B.Sc graduates for certain roles. Look for consistent academics and no pending backlogs. Check each job posting for batch years and required skills.",
                ],
            },
            {
                title: "Cognitive ability assessment",
                body: [
                    "IBM is known for using a game-based cognitive ability assessment instead of a traditional aptitude paper. The short games test numerical reasoning, pattern recognition, memory and decision-making under time pressure. You cannot memorise answers, but trying a few practice versions of such games helps you understand the format and stay calm.",
                    "Find a quiet place, use a stable internet connection and a laptop rather than a phone, and read every instruction screen fully, because each game has different rules.",
                ],
            },
            {
                title: "English and coding assessments",
                body: [
                    "Many technical roles include an English language test (reading, grammar and sometimes speaking or listening) and a coding assessment on an online platform with one or two problems. Coding questions are usually of easy to medium difficulty: strings, arrays, sorting and basic data structures.",
                ],
            },
            {
                title: "Technical and HR interviews",
                body: [
                    "The technical interview focuses on your resume, projects, a programming language, OOP, DBMS and SQL, and sometimes cloud or operating system basics. The HR discussion covers your interest in IBM, relocation and flexibility. Learn a little about IBM's current focus areas, such as hybrid cloud and AI, so you can show genuine interest.",
                ],
            },
        ],
        faq: [
            { question: "Can I practise IBM's cognitive games?", answer: "Practice versions of similar cognitive games are available online. They will not give you the exact questions but help you get used to the format and timing." },
            { question: "Is the IBM coding test difficult?", answer: "For most entry roles it is easy to medium. Regular practice of basic array and string problems is usually enough to clear it." },
        ],
    },
];
