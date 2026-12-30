import type { Guide, HiringProcess } from "./site-data";
import { moreGuides, moreHiringProcesses } from "./guides-more";

const UPDATED = "2026-12-15T00:00:00.000Z";

const baseGuides: Guide[] = [
    {
        slug: "fresher-resume-guide",
        title: "How to Write a Fresher Resume That Gets Shortlisted",
        category: "Resume",
        updatedAt: UPDATED,
        summary: "A section-by-section guide to writing a one-page fresher resume for Indian IT and non-IT jobs, with examples of strong and weak bullet points.",
        tags: ["Resume", "Freshers", "Placement"],
        body: [
            "Most freshers lose interviews before anyone reads their resume properly. A recruiter at a service company or a startup usually spends less than a minute on the first screen, and many applications are filtered by an applicant tracking system (ATS) before a human sees them. The good news is that a fresher resume does not need years of experience to stand out. It needs to be clear, honest and specific about what you have actually built and learned.",
            "This guide walks through each section in the order a recruiter reads it, explains what to write, and shows common mistakes we see in resumes shared by readers of Jobs4U.",
        ],
        sections: [
            {
                title: "Keep it to one page and use a simple layout",
                body: [
                    "A fresher resume should fit on a single A4 page. Use one column, a standard font such as Calibri, Arial or Times New Roman at 10 to 12 points, and clear headings. Two-column templates with skill bars, icons and photos look attractive but they often break when an ATS tries to read them, and skill bars such as 'Java 80%' tell the reader nothing.",
                    "Save the final file as a PDF unless the job portal specifically asks for a Word document. Name the file properly, for example 'Rahul_Sharma_Java_Developer_Resume.pdf', instead of 'resume_final_new2.pdf'.",
                ],
            },
            {
                title: "Header and contact details",
                body: [
                    "At the top, write your full name, phone number, a professional email address, your city, and links to your LinkedIn and GitHub (or portfolio) profiles. You do not need your date of birth, father's name, religion, marital status or a full postal address. These take space and are not used to shortlist you.",
                    "Check that every link opens. A GitHub link that leads to an empty profile hurts more than having no link at all.",
                ],
            },
            {
                title: "Write a short, specific summary (optional)",
                body: [
                    "A two-line summary is useful only if it is specific. 'Hardworking and passionate individual seeking a challenging role' is ignored by every recruiter because every fresher writes it. Instead write something like: 'Computer Science graduate (2026) with hands-on experience building REST APIs in Java and Spring Boot, and a strong base in data structures and SQL.'",
                    "If you cannot write something specific, skip the summary and let your projects speak.",
                ],
            },
            {
                title: "Education",
                body: [
                    "List your degree, college, graduation year and CGPA or percentage. Add class 12 and class 10 scores only if the companies you are applying to ask for them; most mass recruiters in India (TCS, Infosys, Wipro, Accenture, Cognizant) do check these for eligibility, so freshers applying to them should include them.",
                    "If you have an education gap, be ready to explain it in the interview. You do not need to hide it on the resume.",
                ],
            },
            {
                title: "Skills: only what you can defend in an interview",
                body: [
                    "Group skills into categories such as Languages (Java, Python), Web (HTML, CSS, JavaScript, React), Databases (MySQL, MongoDB) and Tools (Git, Postman, VS Code). Interviewers often pick any skill from this list and ask questions about it. If you listed Docker after watching one video, you will be caught.",
                    "A smaller, honest list is better than a long list of buzzwords. Five skills you know well beat fifteen you have only heard of.",
                ],
            },
            {
                title: "Projects: the most important section for freshers",
                body: [
                    "For a fresher, projects replace work experience. Add two or three projects. For each one write the project name, the technologies used, a link to the code or live demo, and two or three bullet points describing what you built and what the result was.",
                    "Weak bullet: 'Made a library management system using Java.' Strong bullet: 'Built a library management system in Java and MySQL that handles book issue, return and fine calculation for 500+ records, with role-based login for admin and students.' The strong version tells the reader the scope, the features and your role.",
                    "Use action verbs such as built, designed, implemented, reduced, automated and tested. Add numbers wherever honestly possible: number of users, records, response time, or accuracy.",
                ],
            },
            {
                title: "Internships, certifications and achievements",
                body: [
                    "If you did an internship, write it like a job: company, duration, and what you did with measurable results. Certifications are useful only when they are relevant to the job and from recognised platforms. A long list of free one-hour certificates does not add value.",
                    "Achievements such as hackathon results, coding contest ratings (for example a CodeChef or LeetCode rating), or leading a college technical event are worth one line each.",
                ],
            },
            {
                title: "Tailor the resume for each job",
                body: [
                    "Read the job description and make sure the important keywords appear naturally in your skills and project bullets. If the job asks for SQL and you have used it in a project, mention SQL in that project's bullet point. Do not copy the whole job description into your resume, and never add skills you do not have just to match keywords.",
                    "Keep one master resume and create a slightly adjusted copy for each type of role, for example Java developer, data analyst and testing roles.",
                ],
            },
            {
                title: "Final checklist before you apply",
                body: [
                    "Check spelling and grammar, especially in company and technology names (JavaScript, not Javascript; MySQL, not Mysql). Make sure dates are consistent, links work, and the file opens correctly on a phone. Ask a friend to read it for 30 seconds and tell you what they remember; if they cannot name your best project, move it higher.",
                    "Once your resume is ready, browse the latest openings on our fresher jobs page and apply only to roles where you meet the eligibility criteria.",
                ],
            },
        ],
    },
    {
        slug: "ats-resume-tips",
        title: "ATS-Friendly Resume: How Applicant Tracking Systems Read Your Resume",
        category: "Resume",
        updatedAt: UPDATED,
        summary: "What an applicant tracking system is, why good candidates get rejected by it, and practical formatting and keyword rules to make your resume ATS-friendly.",
        tags: ["Resume", "ATS", "Job Search"],
        body: [
            "An applicant tracking system (ATS) is software that companies use to collect, store and filter job applications. Popular ones include Workday, Taleo, SuccessFactors, Greenhouse and Lever. When you apply on a company careers page, your resume is usually parsed by the ATS, converted to plain text, and matched against the job requirements before a recruiter looks at it.",
            "An ATS does not 'reject' you on its own in most companies, but it decides how easily a recruiter can find you. If the system cannot read your resume, your profile may appear empty or rank low in searches. These tips help make sure your resume is read correctly.",
        ],
        sections: [
            {
                title: "Formatting rules that help parsing",
                body: [
                    "Use a single-column layout. Tables, text boxes and multiple columns are often read in the wrong order, mixing your skills with your education. Avoid putting important details such as your name or email in the header or footer area of a Word document, because some systems skip those areas.",
                    "Use standard section headings: Summary, Education, Skills, Projects, Experience, Certifications. Creative headings such as 'My Journey' or 'What I Bring' may not be recognised.",
                    "Do not use images, charts, skill bars or icons to show information. An ATS reads text, so anything inside an image is invisible to it.",
                ],
            },
            {
                title: "File type",
                body: [
                    "A text-based PDF created from Word or Google Docs works in almost all modern systems. A scanned PDF or a photo of your resume does not, because there is no text for the system to read. If a portal specifically asks for .doc or .docx, follow the instruction.",
                    "A quick test: open your PDF, select all text and paste it into Notepad. If the text comes out in the right order and nothing is missing, an ATS can most likely read it too.",
                ],
            },
            {
                title: "Using keywords correctly",
                body: [
                    "Recruiters search the ATS using keywords from the job description, such as 'Java', 'Spring Boot', 'SQL', 'manual testing' or 'Power BI'. Read each job description and note the skills that appear more than once or are marked as mandatory. If you genuinely have those skills, make sure they appear in your skills section and inside project or internship bullet points.",
                    "Write both the full form and the abbreviation the first time, for example 'Object-Oriented Programming (OOP)' or 'Continuous Integration (CI)'. Recruiters may search either form.",
                    "Do not hide keywords in white text or paste the whole job description into your resume. Recruiters see the parsed text, and keyword stuffing is an easy reason to reject an application.",
                ],
            },
            {
                title: "Filling application forms",
                body: [
                    "Many ATS portals ask you to re-enter your details after uploading the resume. Fill these fields carefully even if it feels repetitive. Recruiters frequently filter on these fields, for example graduation year, percentage or notice period, and an empty or wrong field can remove you from a search.",
                    "Answer screening questions honestly. If a role requires a 2025 or 2026 graduate and you are from a different batch, applying anyway usually wastes your effort.",
                ],
            },
            {
                title: "Common myths",
                body: [
                    "Myth: you need a 90% 'ATS score' from an online checker. These checkers use their own rules and are not the same as the employer's system. Use them only to catch formatting problems.",
                    "Myth: an ATS rejects resumes longer than one page. For freshers one page is recommended for readability, but length is not an automatic filter. Relevance matters more.",
                ],
            },
            {
                title: "Quick ATS checklist",
                body: [
                    "Single column, standard headings, text-based PDF, no images or tables for important information, contact details in the main body, relevant keywords used naturally, consistent date format, and every application form field filled correctly.",
                    "For a complete walkthrough of what to write in each section, read our fresher resume guide.",
                ],
            },
        ],
    },
    {
        slug: "aptitude-preparation",
        title: "Aptitude Test Preparation for Placement and Off-Campus Drives",
        category: "Aptitude",
        updatedAt: UPDATED,
        summary: "The quantitative, logical and verbal topics most often asked in company aptitude tests, with a four-week study plan and time management tips.",
        tags: ["Aptitude", "Placement", "Freshers"],
        body: [
            "Almost every mass hiring drive in India starts with an online aptitude test. TCS NQT, Infosys, Wipro, Accenture, Cognizant and Capgemini all use some combination of quantitative aptitude, logical reasoning and verbal ability. Many candidates who are good at coding are eliminated in this first round simply because they did not practise speed.",
            "The topics are predictable and the difficulty is usually around class 10 level mathematics. What makes the test hard is the time limit. This guide lists the important topics and a practical plan to prepare.",
        ],
        sections: [
            {
                title: "Quantitative aptitude topics",
                body: [
                    "The most frequently asked topics are: percentages, profit and loss, simple and compound interest, ratio and proportion, averages, time and work, pipes and cisterns, time speed and distance (including trains and boats), number system (divisibility, remainders, HCF and LCM), permutations and combinations, probability, and data interpretation (tables, bar graphs and pie charts).",
                    "Percentages are the foundation for profit and loss, interest and data interpretation. If you master percentage to fraction conversion (for example 12.5% = 1/8, 16.66% = 1/6), many calculations become mental math.",
                ],
            },
            {
                title: "Logical reasoning topics",
                body: [
                    "Common topics are number and letter series, coding-decoding, blood relations, direction sense, seating arrangement (linear and circular), puzzles, syllogisms, statement and conclusion, and data sufficiency.",
                    "For seating arrangements and puzzles, always draw a diagram before solving. Most mistakes come from holding too much information in your head.",
                ],
            },
            {
                title: "Verbal ability topics",
                body: [
                    "Expect reading comprehension, sentence correction, fill in the blanks, synonyms and antonyms, para jumbles and sometimes an email or essay writing task. Reading English newspapers or articles for 20 minutes a day improves comprehension speed more than memorising word lists.",
                    "For sentence correction, revise subject-verb agreement, tenses, articles, prepositions and parallel structure. These five rules cover most questions.",
                ],
            },
            {
                title: "A four-week preparation plan",
                body: [
                    "Week 1: Learn the basics of percentages, ratios, averages, number system and simple series questions. Solve 20 to 30 questions per topic without a timer to understand methods.",
                    "Week 2: Cover time and work, time speed and distance, interest, profit and loss, and logical topics such as blood relations, direction and coding-decoding.",
                    "Week 3: Cover permutations, probability, data interpretation, seating arrangements, puzzles and syllogisms. Start doing timed sets of 20 questions in 25 minutes.",
                    "Week 4: Take at least four full-length mock tests that match the pattern of the company you are targeting. After each test, spend as much time analysing mistakes as you spent on the test.",
                ],
            },
            {
                title: "Time management during the test",
                body: [
                    "Do not spend more than one and a half minutes on a single question in the first pass. Mark it and move on. Easy questions carry the same marks as hard ones.",
                    "Check whether the test has negative marking. Most recent fresher tests do not, but if it does, avoid random guessing. Also note whether you can move back to previous questions; some section-wise tests do not allow it.",
                    "Use the rough sheet or on-screen calculator only if allowed, and practise in the same way at home so the real test feels familiar.",
                ],
            },
            {
                title: "Free resources",
                body: [
                    "Standard books such as R.S. Aggarwal's Quantitative Aptitude and A Modern Approach to Verbal and Non-Verbal Reasoning are enough for most fresher tests. Official sample tests on company websites, such as the TCS iON practice tests, are the most reliable guide to the current pattern.",
                    "After clearing the aptitude round you will usually face a coding or technical round. Read our coding preparation guide next.",
                ],
            },
        ],
    },
    {
        slug: "coding-preparation",
        title: "Coding Interview Preparation for Freshers: A Practical Roadmap",
        category: "Coding",
        updatedAt: UPDATED,
        summary: "Which data structures and problem patterns to learn, in what order, and how to practise so you can solve coding rounds in service and product company interviews.",
        tags: ["Coding", "DSA", "Interview"],
        body: [
            "Coding rounds are now part of almost every software hiring process, from TCS Digital and Infosys Specialist Programmer roles to product companies. The good news is that most fresher coding questions are built from a limited set of patterns. You do not need to solve a thousand problems; you need to understand around fifteen patterns deeply and practise them until you can write clean code under time pressure.",
        ],
        sections: [
            {
                title: "Step 1: Pick one language and learn it properly",
                body: [
                    "Choose one of Java, C++ or Python and stay with it. Learn input and output, loops, functions, strings, arrays, and the built-in collections: ArrayList, HashMap, HashSet and PriorityQueue in Java; vector, map and set in C++; list, dict, set and heapq in Python.",
                    "Many candidates fail easy problems because they struggle with reading input or with string handling, not with the algorithm itself. Spend your first week only on language fluency.",
                ],
            },
            {
                title: "Step 2: Learn the core data structures",
                body: [
                    "Arrays and strings, hash maps and sets, stacks and queues, linked lists, trees (especially binary trees and binary search trees), heaps, and graphs. For each one, you should know how it works internally, the time complexity of common operations, and two or three classic problems.",
                    "Big-O notation is asked in almost every interview. Be able to explain why a nested loop over an array is O(n²) and why a hash map lookup is O(1) on average.",
                ],
            },
            {
                title: "Step 3: Practise patterns, not random problems",
                body: [
                    "The most useful patterns for fresher interviews are: two pointers, sliding window, prefix sums, hashing for counting and lookups, sorting plus greedy choices, binary search (including on the answer), recursion and backtracking, stack-based problems (valid parentheses, next greater element), linked list manipulation (reverse, detect cycle, merge), tree traversals (inorder, preorder, level order), basic graph traversal (BFS and DFS), and simple dynamic programming (climbing stairs, coin change, longest common subsequence).",
                    "For each pattern, solve 5 to 8 problems from easy to medium. When you finish a problem, write one line in a notebook: 'What was the key idea?' Reviewing these notes before an interview is more useful than solving new problems.",
                ],
            },
            {
                title: "Step 4: How to approach a problem in the interview",
                body: [
                    "First, repeat the problem in your own words and ask about input size, edge cases (empty input, negative numbers, duplicates) and expected output format. Second, explain a brute force approach and its complexity. Third, improve it and explain why your optimised approach works. Only then start writing code.",
                    "After coding, dry-run your solution on a small example out loud. Interviewers care about how you think as much as the final answer. A candidate who explains clearly and fixes their own bug often scores better than one who writes silent, perfect code.",
                ],
            },
            {
                title: "Step 5: Online test specifics",
                body: [
                    "In online coding tests for mass recruiters, the problems are usually one easy and one medium question with hidden test cases. Read constraints carefully: if n can be 10^5, an O(n²) solution will likely time out. Handle edge cases such as empty strings and large values (use long in Java and C++ when sums can overflow).",
                    "Submit a working brute force solution first if you are short of time. Partial test cases often carry marks.",
                ],
            },
            {
                title: "A simple 8-week schedule",
                body: [
                    "Weeks 1 and 2: language basics, arrays, strings and hashing. Weeks 3 and 4: two pointers, sliding window, stacks, queues and linked lists. Weeks 5 and 6: recursion, trees, binary search and sorting. Weeks 7 and 8: graphs, basic dynamic programming and timed mock tests.",
                    "Practise one to two hours daily rather than ten hours on weekends. Consistency builds pattern recognition. Example solutions to common questions are available on our questions pages, such as reversing a linked list.",
                ],
            },
        ],
    },
    {
        slug: "java-interview-questions",
        title: "Java Interview Questions for Freshers with Clear Answers",
        category: "Java",
        updatedAt: UPDATED,
        summary: "Frequently asked core Java interview questions on OOP, strings, collections, exceptions and multithreading, answered in simple language with examples.",
        tags: ["Java", "Interview", "OOP"],
        body: [
            "Java remains one of the most common languages in Indian IT hiring, especially for service companies and enterprise product teams. Technical interviews for Java roles usually start with core concepts before moving to projects. Below are questions that come up repeatedly, with answers you should be able to explain in your own words.",
        ],
        sections: [
            {
                title: "1. What is the difference between JDK, JRE and JVM?",
                body: [
                    "The JVM (Java Virtual Machine) runs Java bytecode and makes Java platform independent. The JRE (Java Runtime Environment) contains the JVM plus the standard libraries needed to run Java programs. The JDK (Java Development Kit) contains the JRE plus development tools such as the compiler (javac) and debugger. You need the JDK to write and compile programs and only the JRE to run them.",
                ],
            },
            {
                title: "2. What are the four pillars of OOP?",
                body: [
                    "Encapsulation: keeping data private and exposing it through methods (getters and setters). Inheritance: a class acquiring properties of another class using extends. Polymorphism: one interface, many forms, achieved through method overloading (compile time) and method overriding (runtime). Abstraction: hiding implementation details and showing only essential behaviour, using abstract classes and interfaces.",
                    "Always give a real example. For instance, a Payment interface with a pay() method implemented differently by UpiPayment and CardPayment demonstrates abstraction and runtime polymorphism together.",
                ],
            },
            {
                title: "3. Difference between an abstract class and an interface",
                body: [
                    "An abstract class can have constructors, instance variables, and both abstract and concrete methods; a class can extend only one abstract class. An interface defines a contract; since Java 8 it can have default and static methods, and since Java 9 private methods, but it cannot hold instance state. A class can implement multiple interfaces. Use an abstract class when classes share common state and code; use an interface to define a capability that unrelated classes can have.",
                ],
            },
            {
                title: "4. Why are Strings immutable in Java?",
                body: [
                    "Once a String object is created, its value cannot change. This allows the String pool to safely share the same object between many references, makes Strings thread-safe, and makes them safe to use as HashMap keys and in security-sensitive places like file paths and database URLs. When you need to modify text repeatedly, use StringBuilder, which is mutable and faster for concatenation inside loops.",
                ],
            },
            {
                title: "5. Difference between == and equals()",
                body: [
                    "The == operator compares references for objects, meaning it checks whether both variables point to the same object in memory. The equals() method compares logical content when it is overridden, as in String. So new String(\"java\") == new String(\"java\") is false, but .equals() returns true. If you override equals() in your own class, you must also override hashCode() so that hash-based collections work correctly.",
                ],
            },
            {
                title: "6. ArrayList vs LinkedList, and HashMap vs HashSet",
                body: [
                    "ArrayList is backed by a dynamic array, so access by index is O(1) but inserting in the middle requires shifting elements. LinkedList is a doubly linked list, so inserting at known positions is cheap but access by index is O(n). In practice ArrayList is used far more often.",
                    "HashMap stores key-value pairs; HashSet stores only unique values and is internally implemented using a HashMap. Neither maintains insertion order; use LinkedHashMap or LinkedHashSet for that and TreeMap or TreeSet for sorted order.",
                ],
            },
            {
                title: "7. How does HashMap work internally?",
                body: [
                    "HashMap stores entries in an array of buckets. When you put a key, its hashCode() is used to find a bucket index. If two keys land in the same bucket (a collision), entries are stored in a linked list, and since Java 8 the list becomes a balanced tree when it grows beyond a threshold, improving worst-case lookup. When the number of entries exceeds capacity × load factor (0.75 by default), the map resizes and rehashes. This question is very common for 0 to 2 years experience roles.",
                ],
            },
            {
                title: "8. Checked vs unchecked exceptions",
                body: [
                    "Checked exceptions (such as IOException and SQLException) are checked at compile time; you must handle them with try-catch or declare them with throws. Unchecked exceptions extend RuntimeException (such as NullPointerException and ArrayIndexOutOfBoundsException) and usually indicate programming errors. The finally block runs whether or not an exception occurs and is used to release resources, although try-with-resources is the preferred modern approach.",
                ],
            },
            {
                title: "9. What is the difference between final, finally and finalize?",
                body: [
                    "final is a keyword: a final variable cannot be reassigned, a final method cannot be overridden and a final class cannot be extended. finally is a block that always executes after try-catch. finalize() was a method called by the garbage collector before reclaiming an object; it is deprecated and should not be used in new code.",
                ],
            },
            {
                title: "10. What is multithreading and how do you create a thread?",
                body: [
                    "Multithreading lets a program perform multiple tasks concurrently. You can create a thread by extending Thread or, preferably, by implementing Runnable (or Callable when you need a result) and passing it to an ExecutorService. The synchronized keyword prevents multiple threads from modifying shared data at the same time. Be ready to explain what a race condition and a deadlock are with a simple example.",
                ],
            },
            {
                title: "How to prepare",
                body: [
                    "Do not memorise answers word by word. Write small programs for each concept, because interviewers often ask you to write code on the spot, such as reversing a string, finding duplicates using a HashMap, or creating a custom exception. Also be ready to explain how you used Java in your own projects. You can find current openings on our Java jobs page.",
                ],
            },
        ],
    },
    {
        slug: "sql-interview-questions",
        title: "SQL Interview Questions for Freshers and Data Analysts",
        category: "SQL",
        updatedAt: UPDATED,
        summary: "Important SQL interview questions on joins, grouping, subqueries, keys and window functions, with example queries you can practise.",
        tags: ["SQL", "Database", "Data Analyst"],
        body: [
            "SQL is tested in interviews for software developers, testers, data analysts and business analysts. Interviewers usually give you a small table and ask you to write a query, so practising on a real database such as MySQL or PostgreSQL matters more than reading theory. The examples below use a simple employees table with columns id, name, department, salary and manager_id.",
        ],
        sections: [
            {
                title: "1. What is the difference between WHERE and HAVING?",
                body: [
                    "WHERE filters individual rows before grouping. HAVING filters groups after GROUP BY has been applied, and it can use aggregate functions. For example, to find departments with more than five employees: SELECT department, COUNT(*) FROM employees GROUP BY department HAVING COUNT(*) > 5;",
                ],
            },
            {
                title: "2. Explain the types of JOIN",
                body: [
                    "INNER JOIN returns only rows that have matching values in both tables. LEFT JOIN returns all rows from the left table and matching rows from the right table, with NULLs where there is no match. RIGHT JOIN is the reverse. FULL OUTER JOIN returns all rows from both tables. A SELF JOIN joins a table to itself, for example to list each employee with their manager's name: SELECT e.name, m.name AS manager FROM employees e LEFT JOIN employees m ON e.manager_id = m.id;",
                ],
            },
            {
                title: "3. Find the second highest salary",
                body: [
                    "This is one of the most common SQL questions. One approach: SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees); Another approach using window functions handles the Nth highest salary: SELECT salary FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk FROM employees) t WHERE rnk = 2; Explain why you used DENSE_RANK: it handles duplicate salaries correctly.",
                ],
            },
            {
                title: "4. Difference between DELETE, TRUNCATE and DROP",
                body: [
                    "DELETE removes selected rows using a WHERE clause and can be rolled back inside a transaction. TRUNCATE removes all rows quickly, resets identity counters in many databases, and cannot use a WHERE clause. DROP removes the entire table structure along with its data.",
                ],
            },
            {
                title: "5. Primary key, foreign key and unique key",
                body: [
                    "A primary key uniquely identifies each row and cannot be NULL; a table has only one primary key (which can span multiple columns). A unique key also enforces uniqueness but usually allows a NULL value, and a table can have several. A foreign key is a column that references the primary key of another table and enforces referential integrity, for example orders.customer_id referencing customers.id.",
                ],
            },
            {
                title: "6. What is normalization?",
                body: [
                    "Normalization organises data to reduce duplication and update anomalies. First normal form (1NF) requires atomic values with no repeating groups. Second normal form (2NF) removes partial dependency on part of a composite key. Third normal form (3NF) removes transitive dependency, where a non-key column depends on another non-key column. In practice, analytics databases sometimes denormalise for faster reads, and mentioning this trade-off shows good understanding.",
                ],
            },
            {
                title: "7. Find duplicate records",
                body: [
                    "To find names that appear more than once: SELECT name, COUNT(*) FROM employees GROUP BY name HAVING COUNT(*) > 1; Interviewers may follow up by asking you to delete duplicates while keeping one row, which can be done using ROW_NUMBER() partitioned by the duplicate columns.",
                ],
            },
            {
                title: "8. What are window functions?",
                body: [
                    "Window functions perform calculations across a set of rows related to the current row without collapsing them into one row like GROUP BY does. Common ones are ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD and running totals with SUM() OVER (ORDER BY ...). For example, the highest paid employee in each department: SELECT * FROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rn FROM employees) t WHERE rn = 1;",
                ],
            },
            {
                title: "9. What is an index and when should you use one?",
                body: [
                    "An index is a data structure (usually a B-tree) that speeds up searches on a column, similar to the index of a book. It makes reads faster but writes slightly slower and uses extra storage. Index columns that are frequently used in WHERE, JOIN and ORDER BY clauses, but avoid indexing every column.",
                ],
            },
            {
                title: "Practice tip",
                body: [
                    "Install MySQL or use a free online SQL editor, create two small tables (employees and departments), insert 15 to 20 rows and write each query above yourself. Then try variations: highest salary per department, employees without a manager, departments with no employees. Hands-on practice is what interviewers can detect immediately.",
                ],
            },
        ],
    },
    {
        slug: "hr-interview-questions",
        title: "HR Interview Questions for Freshers and How to Answer Them",
        category: "HR Interview",
        updatedAt: UPDATED,
        summary: "Sample answers and answer structures for common HR round questions such as 'Tell me about yourself', strengths and weaknesses, relocation and salary expectations.",
        tags: ["HR Interview", "Freshers", "Communication"],
        body: [
            "Many freshers clear the technical round and then lose the offer in the HR round because they treat it as a formality. The HR interview checks communication, attitude, honesty and whether you are likely to accept and stay in the role. Preparing structured answers for common questions removes most of the nervousness.",
        ],
        sections: [
            {
                title: "Tell me about yourself",
                body: [
                    "Use a simple present, past, future structure in about one minute. Present: who you are now (for example, a 2026 B.Tech graduate in Electronics). Past: one or two things you did that are relevant to the role, such as a project or internship. Future: why you are interested in this role and company.",
                    "Example: 'I am Priya, a 2026 B.Tech graduate in Computer Science from Pune. During my final year I built an expense tracking web app using React and Node.js, which taught me how to work with APIs and databases. I also completed a two-month internship where I wrote test cases for a billing module. I enjoy solving problems for real users, which is why I am excited about this software engineer role.' Avoid repeating your resume line by line or talking about family details unless asked.",
                ],
            },
            {
                title: "What are your strengths and weaknesses?",
                body: [
                    "For strengths, pick two that are relevant to the job and support each with a short example. 'I learn quickly: I learned Spring Boot in three weeks to finish my final year project' is far stronger than a list of adjectives.",
                    "For weakness, choose a real but non-critical weakness and explain what you are doing to improve it. For example: 'I used to hesitate to speak in group discussions, so I joined my college debate club and now volunteer to present in team meetings.' Avoid fake weaknesses like 'I work too hard'.",
                ],
            },
            {
                title: "Why should we hire you?",
                body: [
                    "Connect three things: the skills the role needs, evidence that you have them, and your attitude. Keep it short and specific to the job description instead of saying 'I am hardworking and dedicated'.",
                ],
            },
            {
                title: "Are you willing to relocate or work in shifts?",
                body: [
                    "Large IT service companies usually decide location and shift based on project needs. Answer honestly. If you have a genuine constraint, mention it politely; if you are flexible, say so clearly. Saying yes and later refusing the joining location can lead to the offer being withdrawn.",
                ],
            },
            {
                title: "Questions about service agreements and bonds",
                body: [
                    "Some companies have a service agreement or training bond. Ask HR to explain the terms instead of guessing, and read the offer letter carefully before signing. Asking a polite clarifying question is professional and is not counted against you.",
                ],
            },
            {
                title: "What are your salary expectations?",
                body: [
                    "For mass fresher hiring, the package is usually fixed for the role, so you can say you are comfortable with the company's standard package for the position. For startups or off-campus roles, research the typical range for the role and city and give a reasonable range rather than a single number.",
                ],
            },
            {
                title: "Do you have any questions for us?",
                body: [
                    "Always ask one or two questions. Good examples: 'What does the training programme for freshers look like?' or 'What technologies would someone in this role work with in the first six months?' Avoid asking about leave or salary hikes in a first interview.",
                ],
            },
            {
                title: "General tips",
                body: [
                    "Be on time (or log in five minutes early for virtual interviews), dress neatly, keep your documents ready, maintain eye contact and listen fully before answering. If you do not know something, say so honestly and explain how you would find out. Honesty is valued more than a confident wrong answer.",
                ],
            },
        ],
    },
    {
        slug: "placement-preparation",
        title: "Placement Preparation Plan for Final-Year Students",
        category: "Placement",
        updatedAt: UPDATED,
        summary: "A month-by-month plan for final-year students to prepare aptitude, coding, core subjects, resume and communication before campus and off-campus drives.",
        tags: ["Placement", "Freshers", "Career"],
        body: [
            "Placement season can feel overwhelming because there are many things to prepare at once: aptitude, coding, core computer science subjects, projects, communication and the resume. The students who do well are usually not the smartest in the class but the ones who start early and follow a consistent plan. This guide gives you a realistic three-month plan you can adapt.",
        ],
        sections: [
            {
                title: "Before you start: understand the hiring pattern",
                body: [
                    "Most hiring for freshers in India follows a similar sequence: an online test (aptitude, reasoning, verbal and often coding), a technical interview, and an HR interview. Some companies merge the technical and HR rounds. Product companies give more weight to coding and problem solving; service companies give more weight to aptitude, fundamentals and communication.",
                    "Read our company hiring process guides to understand the specific stages for TCS, Infosys, Wipro, Accenture, Cognizant and Capgemini.",
                ],
            },
            {
                title: "Month 1: Foundations",
                body: [
                    "Spend one hour a day on aptitude basics (percentages, ratios, time and work, series) and one hour on your programming language and basic data structures. Start building or improving one project you can explain fully. Create a LinkedIn profile and a GitHub account and push your project code.",
                ],
            },
            {
                title: "Month 2: Depth and core subjects",
                body: [
                    "Continue aptitude with harder topics and timed practice. In coding, move to patterns such as two pointers, sliding window, recursion and trees. Revise core subjects that interviewers ask freshers: OOP, DBMS (keys, normalization, SQL queries), operating systems (process vs thread, deadlock, scheduling, paging) and computer networks (OSI model, TCP vs UDP, HTTP vs HTTPS, DNS).",
                    "Finish the first version of your resume using our fresher resume guide and get feedback from a senior or a faculty member.",
                ],
            },
            {
                title: "Month 3: Mock tests and interviews",
                body: [
                    "Take full-length mock tests twice a week in the pattern of your target companies. Practise mock interviews with friends: one person asks technical and HR questions, the other answers out loud. Recording yourself on your phone is uncomfortable but very effective for improving communication.",
                    "Prepare your answers for 'Tell me about yourself', your project explanation, and the reasons you want to join each company. Keep all documents (mark sheets, ID proof, photographs) ready in both digital and physical form.",
                ],
            },
            {
                title: "Do not ignore off-campus opportunities",
                body: [
                    "If your college has limited placements, off-campus hiring is a strong option. Large companies run national hiring programmes open to eligible graduates from any college, and many startups hire through job portals and referrals. Apply only through official company career pages or trusted listings, and never pay anyone money for a job offer.",
                    "You can browse verified fresher openings on our fresher jobs page, which links directly to the official application pages.",
                ],
            },
            {
                title: "Handling rejection",
                body: [
                    "Almost everyone faces rejections during placements. After each test or interview, write down the questions you found hard and what you would do differently. Treat each rejection as feedback on what to practise next. Consistent preparation over three months usually matters more than any single drive.",
                ],
            },
        ],
    },
    {
        slug: "avoid-fake-job-offers",
        title: "How to Identify and Avoid Fake Job Offers and Recruitment Scams",
        category: "Job Safety",
        updatedAt: UPDATED,
        summary: "Warning signs of fake job offers, common scams targeting freshers in India, and how to verify a job before applying or sharing personal documents.",
        tags: ["Job Safety", "Freshers", "Scams"],
        body: [
            "Job scams are increasing, and freshers are the most common targets because they are eager to get their first job. Scammers copy the names and logos of well-known companies, create fake offer letters and ask for money for 'registration', 'training', 'laptop deposits' or 'background verification'. Knowing the warning signs can save you money and protect your personal data.",
        ],
        sections: [
            {
                title: "Rule number one: genuine companies do not charge you",
                body: [
                    "Legitimate employers do not ask candidates to pay for applications, interviews, training, offer letters, equipment or verification. If anyone asks you to pay to get or keep a job, treat it as a scam, even if they use a famous company's name and logo.",
                ],
            },
            {
                title: "Common warning signs",
                body: [
                    "An offer without any interview or after a very short chat on WhatsApp or Telegram. Emails from free addresses such as gmail.com or yahoo.com claiming to be from a large company's HR team. Unrealistically high salary for simple work, such as ₹50,000 per month for data entry from home. Pressure to decide or pay quickly. Spelling mistakes and poor formatting in the offer letter. Requests for your bank OTP, card details or UPI PIN.",
                    "Task-based scams are also common: you are asked to like videos or rate products for small payments, and later asked to 'invest' larger amounts to unlock earnings. These are not jobs.",
                ],
            },
            {
                title: "How to verify a job",
                body: [
                    "Search for the role on the company's official careers website. Large companies list their openings and hiring programmes there. Check that the email domain matches the official company domain, and be careful with look-alike domains that add extra words or letters. Look up the recruiter on LinkedIn and check whether they actually work at the company.",
                    "When in doubt, contact the company through the contact details listed on its official website, not through the numbers given in the suspicious message.",
                ],
            },
            {
                title: "Protect your documents",
                body: [
                    "Share copies of your Aadhaar, PAN and bank details only after you have verified the employer, and preferably only through the company's official onboarding portal. Mask parts of documents where possible and never share OTPs.",
                ],
            },
            {
                title: "If you have been targeted",
                body: [
                    "Stop all communication and do not send more money. Report cyber fraud on the National Cyber Crime Reporting Portal (cybercrime.gov.in) or call the helpline 1930 as early as possible. Inform your bank immediately if you made a payment.",
                    "At Jobs4U we link to official application pages wherever possible. If you find a listing on our site that looks suspicious, please use our report page so we can review it.",
                ],
            },
        ],
    },
    {
        slug: "technical-interview-core-subjects",
        title: "Core CS Subjects for Technical Interviews: OS, DBMS and Networks",
        category: "Technical Interview",
        updatedAt: UPDATED,
        summary: "The operating system, DBMS and computer network concepts most frequently asked in fresher technical interviews, explained in short and simple terms.",
        tags: ["Operating Systems", "DBMS", "Computer Networks", "Interview"],
        body: [
            "After your project and coding questions, technical interviewers often test computer science fundamentals. You are not expected to know everything, but you should be able to explain the basic ideas clearly with an example. Here are the concepts asked most often for fresher roles.",
        ],
        sections: [
            {
                title: "Operating systems",
                body: [
                    "Process vs thread: a process is an independent program in execution with its own memory space; a thread is a lightweight unit of execution inside a process that shares the process memory. Threads are faster to create and switch but need synchronization when sharing data.",
                    "Deadlock: a situation where two or more processes wait forever for resources held by each other. The four necessary conditions are mutual exclusion, hold and wait, no preemption and circular wait. Breaking any one prevents deadlock.",
                    "CPU scheduling algorithms: FCFS, Shortest Job First, Round Robin and Priority scheduling. Be able to explain one advantage and one disadvantage of each. Paging and virtual memory: memory is divided into fixed-size pages so that a program does not need to be stored contiguously, and pages not in use can be kept on disk.",
                ],
            },
            {
                title: "Database management systems",
                body: [
                    "ACID properties: Atomicity (all or nothing), Consistency (data stays valid), Isolation (concurrent transactions do not interfere) and Durability (committed data survives failures). Use a bank transfer as an example: money should not be debited from one account without being credited to the other.",
                    "Also revise keys, normalization up to 3NF, joins and indexes. Our SQL interview questions guide covers these with example queries. SQL vs NoSQL: relational databases use fixed schemas and tables; NoSQL databases such as MongoDB use flexible document, key-value or graph models and are often chosen for scale or flexible data.",
                ],
            },
            {
                title: "Computer networks",
                body: [
                    "OSI model: seven layers – Physical, Data Link, Network, Transport, Session, Presentation and Application. TCP/IP is the practical four-layer model used on the internet. TCP vs UDP: TCP is connection-oriented and reliable with ordered delivery and retransmission; UDP is connectionless and faster but does not guarantee delivery, which is acceptable for video calls and online games.",
                    "What happens when you type a URL in the browser: DNS resolves the domain to an IP address, the browser opens a TCP connection (and a TLS handshake for HTTPS), sends an HTTP request, the server returns a response, and the browser renders the HTML, CSS and JavaScript. This question is very popular because it touches many layers.",
                    "HTTP vs HTTPS: HTTPS encrypts data using TLS so that it cannot be read or modified in transit. Common HTTP status codes: 200 OK, 301 redirect, 404 not found, 500 server error.",
                ],
            },
            {
                title: "How to revise efficiently",
                body: [
                    "Make a one-page summary sheet for each subject with definitions and one example per concept. Revise these sheets the day before each interview. When answering, start with a one-line definition, give an example, and stop; let the interviewer ask follow-up questions rather than speaking for five minutes.",
                ],
            },
        ],
    },
];

const baseHiringProcesses: HiringProcess[] = [
    {
        slug: "tcs",
        companySlug: "tcs",
        title: "TCS Hiring Process for Freshers (TCS NQT)",
        lastUpdated: UPDATED,
        overview: "How Tata Consultancy Services hires freshers through the National Qualifier Test, the Ninja, Digital and Prime role tracks, and the interview rounds that follow.",
        sections: [
            {
                title: "Overview",
                body: [
                    "Tata Consultancy Services (TCS) is one of the largest recruiters of engineering and science graduates in India. Most fresher hiring happens through the TCS National Qualifier Test (NQT), which is conducted on the TCS iON platform. Candidates are offered roles in different tracks based on their test performance and interview, commonly referred to as Ninja, Digital and Prime, with higher tracks offering higher packages and more technically demanding work.",
                    "Patterns and eligibility can change between hiring cycles, so always confirm details in the official notification on the TCS careers website before applying.",
                ],
            },
            {
                title: "Eligibility (typical)",
                body: [
                    "Graduates from B.E., B.Tech, M.E., M.Tech, MCA and M.Sc programmes are usually eligible for IT roles, with separate drives for B.Sc, BCA and B.Com graduates. Candidates are generally expected to have consistent academic scores (commonly around 60% or 6 CGPA in class 10, class 12 and graduation), limited or no pending backlogs at the time of joining, and a limited education gap. Check the exact criteria in each notification.",
                ],
            },
            {
                title: "TCS NQT test pattern",
                body: [
                    "The NQT has a foundation section and an advanced section. The foundation section covers numerical ability, verbal ability and reasoning ability. The advanced section includes advanced quantitative and reasoning questions and coding problems. Performance in the foundation section is the main factor for Ninja roles, while strong performance in the advanced section and coding can qualify candidates for Digital and Prime interviews.",
                    "Coding questions can usually be solved in languages such as C, C++, Java and Python. Practise reading input from standard input, because many candidates lose marks on input format rather than logic. Our aptitude preparation and coding preparation guides cover the topics in detail.",
                ],
            },
            {
                title: "Interview rounds",
                body: [
                    "Shortlisted candidates face a technical interview, a managerial interview and an HR interview; these may happen in a single sitting with a panel. The technical round focuses on your project, programming fundamentals (OOP, data structures), DBMS and SQL, and sometimes writing a small program. For Digital and Prime roles, expect deeper questions on problem solving and your chosen technology.",
                    "The managerial round checks how you handle situations, teamwork and pressure. The HR round covers relocation, shifts, documents and your interest in TCS.",
                ],
            },
            {
                title: "After selection",
                body: [
                    "Selected candidates receive an offer letter and are later given joining details. New joiners go through the TCS initial learning programme before being assigned to projects. Keep your documents ready, respond to background verification requests promptly and check your email (including spam folder) regularly.",
                ],
            },
        ],
        faq: [
            { question: "Can I apply for TCS NQT after graduation?", answer: "Yes. TCS conducts off-campus NQT drives that recent graduates can apply for through the TCS careers portal, subject to batch and eligibility criteria." },
            { question: "Is there negative marking in TCS NQT?", answer: "Recent NQT patterns have generally not had negative marking, but always read the instructions on the test day." },
            { question: "Do I need to pay to register?", answer: "Check the official notification. Do not pay anyone claiming to guarantee a TCS job; such offers are scams." },
        ],
    },
    {
        slug: "infosys",
        companySlug: "infosys",
        title: "Infosys Hiring Process for Freshers",
        lastUpdated: UPDATED,
        overview: "The online assessment, interview rounds and role levels (System Engineer, Digital Specialist Engineer and Specialist Programmer) in Infosys fresher hiring.",
        sections: [
            {
                title: "Overview",
                body: [
                    "Infosys hires freshers through campus drives, off-campus drives announced on its careers website, and competitions such as HackWithInfy. Fresher roles commonly include System Engineer (SE), Digital Specialist Engineer (DSE) and Specialist Programmer (SP), with SP and DSE roles requiring stronger coding performance.",
                ],
            },
            {
                title: "Eligibility (typical)",
                body: [
                    "B.E., B.Tech, M.E., M.Tech, MCA and M.Sc graduates from eligible batches can usually apply. Infosys commonly expects a minimum aggregate in class 10, class 12 and graduation and no active backlogs at joining. The exact batch, branch and percentage criteria are listed in each hiring notification.",
                ],
            },
            {
                title: "Online assessment",
                body: [
                    "For the System Engineer role, the online test typically includes reasoning ability, mathematical ability, verbal ability and pseudo-code or puzzle-based sections. Pseudo-code questions test whether you can trace the output of a short program, so practise dry-running loops and recursion by hand.",
                    "For Specialist Programmer and Digital Specialist Engineer roles, the assessment focuses on coding problems of medium to hard difficulty, often involving data structures, greedy algorithms and dynamic programming.",
                ],
            },
            {
                title: "Interview",
                body: [
                    "The technical interview covers your final-year project, OOP concepts, a programming language of your choice, DBMS and SQL basics, and sometimes simple coding questions. For SP and DSE roles, expect problem-solving discussions similar to product company interviews. The HR discussion is often part of the same interview and covers relocation, communication and your motivation.",
                ],
            },
            {
                title: "Training",
                body: [
                    "New hires usually undergo foundation training at an Infosys training campus or online before being assigned to a unit. The training includes assessments, so continue practising programming fundamentals after receiving the offer.",
                ],
            },
        ],
        faq: [
            { question: "What is the difference between SE and SP roles?", answer: "Specialist Programmer and Digital Specialist Engineer roles require stronger coding skills and offer higher packages than the System Engineer role." },
            { question: "How can I prepare for pseudo-code questions?", answer: "Practise tracing small programs with loops, recursion and bitwise operators by hand and predicting the output without running them." },
        ],
    },
    {
        slug: "wipro",
        companySlug: "wipro",
        title: "Wipro Hiring Process for Freshers (Elite NTH)",
        lastUpdated: UPDATED,
        overview: "How Wipro's National Talent Hunt works for freshers, including the online assessment sections, essay writing, coding and interview rounds.",
        sections: [
            {
                title: "Overview",
                body: [
                    "Wipro hires engineering graduates mainly through the Elite National Talent Hunt (NTH) programme, along with other programmes for B.Sc and BCA graduates. Higher-performing candidates may be considered for advanced roles with better packages, depending on the programme being run in that cycle.",
                ],
            },
            {
                title: "Eligibility (typical)",
                body: [
                    "Eligible degrees usually include B.E. and B.Tech in most branches and integrated M.Tech. Wipro typically sets minimum percentage criteria in class 10, class 12 and graduation and limits on education gaps and backlogs. Confirm the exact criteria in the official notification.",
                ],
            },
            {
                title: "Online assessment",
                body: [
                    "The online test generally includes aptitude (quantitative, logical reasoning and verbal), a written communication task such as essay writing, and an online programming test with coding questions. The essay section is often underestimated: write clear, well-structured paragraphs with an introduction, two or three points and a conclusion, and avoid spelling mistakes.",
                ],
            },
            {
                title: "Interview rounds",
                body: [
                    "Candidates who clear the assessment attend a technical interview and an HR interview. Expect questions about your project, programming basics, OOP, DBMS and simple coding tasks. The HR round focuses on communication, flexibility for location and shifts, and willingness to sign the service agreement if one applies.",
                ],
            },
        ],
        faq: [
            { question: "Is essay writing important in the Wipro test?", answer: "Yes. Written communication is assessed, and a poorly written essay can affect selection even with good aptitude scores." },
            { question: "Does Wipro have a service agreement?", answer: "Some programmes include a service agreement. Read the offer terms carefully and ask HR to clarify anything you do not understand." },
        ],
    },
    {
        slug: "accenture",
        companySlug: "accenture",
        title: "Accenture Hiring Process for Freshers",
        lastUpdated: UPDATED,
        overview: "The cognitive and technical assessment, coding round, communication assessment and interview in Accenture's fresher hiring for Associate Software Engineer and similar roles.",
        sections: [
            {
                title: "Overview",
                body: [
                    "Accenture hires a large number of freshers in India, commonly for roles such as Associate Software Engineer (ASE) and Packaged App Development Associate. Applications are made through Accenture's careers website or campus drives.",
                ],
            },
            {
                title: "Cognitive and technical assessment",
                body: [
                    "The first round usually combines cognitive ability (English, critical reasoning, abstract reasoning) and technical topics such as common applications and MS Office, pseudo-code, networking, security and cloud fundamentals. Questions are multiple choice and time-bound. This round is often an elimination round, so practise all sections rather than only aptitude.",
                ],
            },
            {
                title: "Coding assessment",
                body: [
                    "Candidates who clear the first round take a coding test, typically with two problems. Problems are usually easy to medium and involve arrays, strings and basic logic. Solving at least one problem fully and passing most test cases of the second improves your chances significantly.",
                ],
            },
            {
                title: "Communication assessment",
                body: [
                    "Accenture also uses an automated communication assessment that checks spoken English through tasks such as reading sentences aloud, repeating sentences, listening comprehension and speaking on a topic. Use a quiet room and a good microphone, speak at a steady pace, and practise reading English passages aloud beforehand.",
                ],
            },
            {
                title: "Interview",
                body: [
                    "The final round is an interview that usually covers both technical and HR aspects: your projects, basic programming and OOP, and questions about teamwork, relocation and shift flexibility. Be ready to explain any technology mentioned on your resume.",
                ],
            },
        ],
        faq: [
            { question: "Is the communication test an elimination round?", answer: "It is often used as a deciding factor along with other rounds, so prepare for it seriously." },
            { question: "Which languages can I use in the coding round?", answer: "Common languages such as C, C++, Java and Python are generally supported. Use the one you are most comfortable with." },
        ],
    },
    {
        slug: "cognizant",
        companySlug: "cognizant",
        title: "Cognizant Hiring Process for Freshers (GenC)",
        lastUpdated: UPDATED,
        overview: "The GenC, GenC Next, GenC Pro and GenC Elevate fresher tracks at Cognizant, with the assessment pattern and interview rounds for each.",
        sections: [
            {
                title: "Overview",
                body: [
                    "Cognizant's fresher hiring is organised into GenC tracks. GenC is the standard programmer analyst trainee role. GenC Next and GenC Elevate are for candidates with stronger coding skills and offer higher packages. GenC Pro has been used for higher-skilled roles in some cycles. Track names and structure can change, so check the current notification.",
                ],
            },
            {
                title: "Assessment",
                body: [
                    "For GenC, the online test typically includes quantitative aptitude, logical reasoning and English comprehension, and may include a coding section. For GenC Next and Elevate, the coding and technical sections are more important, with problems involving data structures and SQL. Practise both aptitude and coding, because the track you are offered depends on your performance.",
                ],
            },
            {
                title: "Interview",
                body: [
                    "Shortlisted candidates attend a technical interview covering projects, a programming language, OOP, DBMS and SQL, followed by an HR interview. For higher tracks, interviewers may ask you to write and explain code during the discussion.",
                ],
            },
        ],
        faq: [
            { question: "Can I move from GenC to GenC Next?", answer: "Your track is decided by your assessment and interview performance in that hiring cycle. Strong coding performance gives you the best chance of a higher track." },
        ],
    },
    {
        slug: "capgemini",
        companySlug: "capgemini",
        title: "Capgemini Hiring Process for Freshers",
        lastUpdated: UPDATED,
        overview: "Capgemini's fresher assessment stages, including pseudo-code, English, game-based aptitude, behavioural assessment and the technical and HR interviews.",
        sections: [
            {
                title: "Overview",
                body: [
                    "Capgemini hires freshers for roles such as Analyst and Senior Analyst through campus and off-campus drives. The Senior Analyst role usually requires clearing an additional coding round.",
                ],
            },
            {
                title: "Online assessment",
                body: [
                    "The assessment commonly includes a pseudo-code section (predicting output of code snippets), an English communication section, a game-based aptitude section that measures cognitive skills through short puzzles, and a behavioural competency profiling section. The game-based section feels unusual the first time, so try sample games beforehand to understand the format.",
                    "The behavioural section has no right or wrong answers, but answer consistently and honestly. Contradictory answers can affect your profile.",
                ],
            },
            {
                title: "Coding round (for higher roles)",
                body: [
                    "Candidates targeting higher roles take a coding test with problems on arrays, strings and basic algorithms. Practise the patterns in our coding preparation guide.",
                ],
            },
            {
                title: "Interviews",
                body: [
                    "The technical interview covers projects, programming fundamentals and core subjects. The HR interview covers communication, relocation, and your understanding of Capgemini as a company. Read about the company's services and recent work before the interview.",
                ],
            },
        ],
        faq: [
            { question: "How do I prepare for game-based aptitude?", answer: "Try official or sample game-based assessments to get used to the format, stay calm, and focus on accuracy before speed." },
        ],
    },
];

export const preparationGuides: Guide[] = [...baseGuides, ...moreGuides];
export const hiringProcesses: HiringProcess[] = [...baseHiringProcesses, ...moreHiringProcesses];
