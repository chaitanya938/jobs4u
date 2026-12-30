import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlotBeforeRelated, AdSlotBottom, AdSlotInContent, AdSlotSidebar, AdSlotTop } from "@/components/ad-slot";
import { ApplyButton } from "@/components/apply-button";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JobCard, SectionHeading } from "@/components/cards";
import { ShellContainer } from "@/components/site-shell";
import { ViewTracker } from "@/components/view-tracker";
import { isAdPlacementConfigured } from "@/lib/adsense-config";
import { createPageMetadata } from "@/lib/seo";
import { formatDate, getCompany, hiringProcesses, preparationGuides, type Job } from "@/lib/site-data";
import { fetchJobBySlug, fetchActiveJobs, isLiveJob, isPublishedJob, JOB_LIFETIME_DAYS } from "@/lib/jobs-store";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const job = await fetchJobBySlug(slug);

    if (!job || !isPublishedJob(job)) {
        return createPageMetadata({
            title: "Job Not Found",
            description: "The requested job is not available on Jobs4U.",
            path: "/jobs",
        });
    }

    return createPageMetadata({
        title: `${isLiveJob(job) ? "" : "(Expired) "}${job.title} at ${getCompany(job.companySlug)?.name ?? job.companyName ?? job.companySlug}`,
        description: job.description,
        path: `/jobs/${job.slug}`,
    });
}

export default async function JobDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const job = await fetchJobBySlug(slug);

    if (!job || !isPublishedJob(job)) {
        notFound();
    }

    const company = getCompany(job.companySlug);
    const status = job.status;
    const latestJobs = await fetchActiveJobs();
    const isExpired = status === "EXPIRED" || !isLiveJob(job);
    const candidateJobs = latestJobs.filter((item) => item.slug !== job.slug);
    const matchingJobs = candidateJobs.filter((item) =>
        item.categories.some((category) => job.categories.includes(category)),
    );
    const relatedJobs = (matchingJobs.length ? matchingJobs : candidateJobs).slice(0, 3);
    const hasDesktopSidebarAd = !isExpired && isAdPlacementConfigured("sidebar", "desktop");
    const canonicalUrl = `https://jobs4uu.in/jobs/${job.slug}`;
    const topSkills = job.skills.flatMap((skill) => skill.split(",")).map((skill) => skill.trim().replace(/[.]$/, "")).filter(Boolean).slice(0, 3);
    const showFullDescription = !job.responsibilities.length && !job.requirements.length;
    const companyName = company?.name ?? job.companyName ?? job.companySlug;
    const prepGuides = getPreparationLinks(job);
    const hiringGuide = hiringProcesses.find((process) => process.companySlug === job.companySlug);

    const schema = isExpired
        ? null
        : {
            "@context": "https://schema.org",
            "@type": "JobPosting",
            title: job.title,
            description: job.description,
            datePosted: job.postedAt,
            employmentType: job.jobType,
            hiringOrganization: {
                "@type": "Organization",
                name: company?.name ?? job.companySlug,
                sameAs: company?.website,
            },
            jobLocation: {
                "@type": "Place",
                address: {
                    "@type": "PostalAddress",
                    addressLocality: job.location,
                    addressCountry: "IN",
                },
            },
            applicantLocationRequirements: {
                "@type": "Country",
                name: "IN",
            },
        };

    return (
        <div className="pb-16 pt-8 lg:pt-10">
            <ShellContainer className="space-y-8">
                <ViewTracker type="job_view" title={job.title} url={canonicalUrl} company={company?.name} jobId={job.slug} />
                {schema ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /> : null}

                <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Fresher Jobs", href: "/fresher-jobs" }, { label: job.title }]} />

                <section className="py-6 border-b border-black">
                    <div className="flex flex-col sm:flex-row gap-6">
                        <div className="shrink-0 flex items-start justify-start self-start">
                            {(job.companyLogoUrl || company?.logoUrl) ? (
                                <img
                                    src={job.companyLogoUrl || company?.logoUrl}
                                    alt={`${company?.name ?? job.companySlug} logo`}
                                    className="w-24 h-24 sm:w-32 sm:h-32 object-contain rounded-2xl border border-slate-200 bg-white p-2 shadow-sm"
                                />
                            ) : (
                                <div className="flex w-24 h-24 sm:w-32 sm:h-32 items-center justify-center rounded-2xl border-2 border-black bg-white text-3xl font-bold text-black shadow-sm">
                                    {company?.logo ?? job.companySlug.slice(0, 2).toUpperCase()}
                                </div>
                            )}
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">{company?.name ?? job.companySlug}</p>
                            <h1 className="jobs4u-heading mt-2 text-4xl font-bold text-black sm:text-5xl break-words">{job.title}</h1>
                            {showFullDescription ? <p className="mt-4 whitespace-pre-line text-base leading-8 text-black break-words">{job.description}</p> : null}
                        </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3 text-sm text-black">
                        <InfoChip label="Location" value={job.location} />
                        <InfoChip label="Experience" value={job.experience} />
                        <InfoChip label="Salary" value={job.salary} />
                        <InfoChip label="Job Type" value={job.jobType} />
                        <InfoChip label="Work Mode" value={job.workMode} />
                        <InfoChip label="Posted" value={formatDate(job.postedAt)} />
                    </div>
                </section>

                {!isExpired ? <AdSlotTop /> : null}

                {isExpired ? (
                    <section className="jobs4u-card rounded-[2rem] p-6 sm:p-8">
                        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-rose-700">Expired Job</p>
                        <h2 className="jobs4u-heading mt-2 text-2xl font-semibold text-slate-950">This job listing has expired.</h2>
                        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
                            We list each job for {JOB_LIFETIME_DAYS} days after we add it, because most companies close applications quickly. {companyName} may no longer be accepting applications for this role, so the apply link has been removed. The details below are kept for reference, so you can see what the company asked for and prepare for similar roles. See the <Link href="/fresher-jobs" className="font-semibold underline">latest fresher jobs</Link> for current openings.
                        </p>
                    </section>
                ) : null}

                {(
                    <section className={hasDesktopSidebarAd ? "grid gap-8 lg:grid-cols-[1.35fr,0.65fr]" : "space-y-6"}>
                        <div className="space-y-6 min-w-0">
                            <ContentBlock title="Responsibilities" items={job.responsibilities} />
                            <ContentBlock title="Requirements" items={job.requirements} />
                            {!isExpired ? <AdSlotInContent /> : null}
                            <ContentBlock title="Skills" items={job.skills.flatMap((skill) => skill.split(",").map((item) => item.trim()).filter(Boolean))} pills />
                            {!isExpired ? <AdSlotInContent /> : null}
                            <ContentBlock title="Eligibility" items={job.eligibility} />
                            <section className="py-6 border-b border-black">
                                <h2 className="text-2xl font-bold text-black mb-4">Jobs4U Tips for This Role</h2>
                                <div className="space-y-3 text-base leading-8 text-black">
                                    <p>{getFitNote(job, companyName)}</p>
                                    <p>
                                        Tailor your resume before applying: mention the skills from this listing that you have actually used
                                        {topSkills.length ? ` (for example ${topSkills.join(", ")})` : ""} inside your project or internship points, not only in the skills list.
                                    </p>
                                    <p>
                                        {isExpired ? "When a similar role opens, apply" : "Apply"} only through the official company link. {companyName} or any genuine employer will not ask you to pay for applications, interviews or training.
                                    </p>
                                </div>
                                <ul className="mt-4 list-disc space-y-2 pl-6 text-base">
                                    {hiringGuide ? (
                                        <li><Link href={`/hiring-process/${hiringGuide.slug}`} className="font-semibold underline">{hiringGuide.title}</Link></li>
                                    ) : null}
                                    {prepGuides.map((guide) => (
                                        <li key={guide.slug}><Link href={`/preparation/${guide.slug}`} className="font-semibold underline">{guide.title}</Link></li>
                                    ))}
                                </ul>
                            </section>
                            {!isExpired ? <section className="py-6 border-b border-black">
                                <h2 className="text-2xl font-bold text-black mb-4">How to Apply</h2>
                                <div className="mt-6 flex flex-col gap-6">
                                    <div>
                                        <ApplyButton href={job.applicationUrl} title={job.title} company={company?.name ?? job.companySlug} jobId={job.slug} />
                                    </div>
                                    <div className="flex flex-col gap-4">
                                        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                                            <span className="text-slate-800 font-semibold">Need referral for this job click 👉</span>
                                            <Link href="/referrals" className="jobs4u-focus inline-flex w-fit items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold transition hover:opacity-90 shadow-sm hover:scale-105" style={{ background: "linear-gradient(135deg, #fdba74 0%, #f9a8d4 100%)", color: "#0f172a" }}>
                                                Referrals
                                            </Link>
                                        </div>
                                        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                                            <span className="text-slate-800 font-semibold">Need resume for this job click 👉</span>
                                            <Link href="/resume" className="jobs4u-focus inline-flex w-fit items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold transition hover:opacity-90 shadow-sm hover:scale-105" style={{ background: "linear-gradient(135deg, #fdba74 0%, #f9a8d4 100%)", color: "#0f172a" }}>
                                                Resume Prep
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </section> : null}
                        </div>

                        {hasDesktopSidebarAd ? (
                            <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start min-w-0">
                                <AdSlotSidebar />
                            </aside>
                        ) : null}
                    </section>
                )}

                {!isExpired && relatedJobs.length ? <AdSlotBeforeRelated /> : null}

                <section className="space-y-6 min-w-0">
                    <SectionHeading
                        eyebrow="Continue browsing"
                        title={isExpired ? "Latest active jobs" : "Related job opportunities"}
                        description={isExpired ? "This posting has expired. Explore current opportunities instead." : "Explore more roles in the same category."}
                    />
                    {relatedJobs.length ? (
                        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                            {relatedJobs.map((item) => <JobCard key={item.slug} job={item} />)}
                        </div>
                    ) : (
                        <EmptyFallback />
                    )}
                </section>

                {!isExpired ? <AdSlotBottom /> : null}
            </ShellContainer>
        </div>
    );
}

function InfoChip({ label, value }: { label: string; value: string }) {
    return (
        <div className="border border-black bg-white px-4 py-2 min-w-0 max-w-full">
            <span className="text-xs uppercase tracking-[0.25em] text-black">{label}</span>
            <p className="mt-1 text-sm font-medium text-black truncate">{value}</p>
        </div>
    );
}

function ContentBlock({ title, items, pills = false }: { title: string; items: string[]; pills?: boolean }) {
    if (!items.length) return null;
    return (
        <section className="py-6 border-b border-black min-w-0">
            <h2 className="text-2xl font-bold text-black mb-4">{title}</h2>
            {pills ? (
                <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                        <span key={item} className="border border-black px-3 py-1 text-sm break-all max-w-full">
                            {item}
                        </span>
                    ))}
                </div>
            ) : (
                <ul className="grid gap-2 text-base leading-7 min-w-0">
                    {items.map((item) => (
                        <li key={item} className="break-all max-w-full">
                            {item}
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

function EmptyFallback() {
    return (
        <div className="jobs4u-card rounded-3xl px-6 py-12 text-center text-sm text-slate-600">
            No related jobs are available right now.
        </div>
    );
}

function getFitNote(job: Job, companyName: string) {
    const remote = /remote|work from home|wfh/i.test(`${job.workMode} ${job.location}`);
    const fresher = job.categories.includes("Fresher") || /fresher|0\s*-\s*1|^0/i.test(job.experience);
    const parts = [
        fresher
            ? `This ${job.title} role at ${companyName} is open to freshers or candidates with little experience (${job.experience}), so your projects, internships and fundamentals will matter more than work history.`
            : `This ${job.title} role at ${companyName} asks for ${job.experience} of experience, so expect interview questions about real work you have delivered.`,
        remote
            ? "As the role is remote or flexible, show that you can work independently and communicate clearly in writing."
            : `The role is based in ${job.location}${job.workMode ? ` (${job.workMode})` : ""}, so confirm you can relocate or commute before applying.`,
    ];
    return parts.join(" ");
}

function getPreparationLinks(job: Job) {
    const text = [job.title, ...job.skills, ...job.requirements].join(" ").toLowerCase();
    const picks: string[] = [];
    if (/\bjava\b|spring/.test(text)) picks.push("java-interview-questions");
    if (/\bpython\b|django|flask|pandas/.test(text)) picks.push("python-interview-questions");
    if (/\bsql\b|database|mysql|postgres|data analyst|power bi|excel/.test(text)) picks.push("sql-interview-questions");
    if (/developer|engineer|programm|coding|software|sde|python|javascript|react|node/.test(text)) picks.push("coding-preparation");
    picks.push("fresher-resume-guide", "hr-interview-questions");
    return picks
        .filter((slug, index) => picks.indexOf(slug) === index)
        .slice(0, 3)
        .map((slug) => preparationGuides.find((guide) => guide.slug === slug))
        .filter((guide): guide is (typeof preparationGuides)[number] => Boolean(guide));
}
