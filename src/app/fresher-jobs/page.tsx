import { AdSlotBottom, AdSlotTop } from "@/components/ad-slot";
import Link from "next/link";
import { ContentCard, SectionHeading } from "@/components/cards";
import { JobListing } from "@/components/job-listing";
import { ShellContainer } from "@/components/site-shell";
import { createPageMetadata } from "@/lib/seo";
import { fetchActiveJobs } from "@/lib/jobs-store";
import { hiringProcesses, preparationGuides } from "@/lib/site-data";

export const metadata = createPageMetadata({
    title: "Fresher Jobs",
    description: "Latest fresher jobs in India for 2025 and 2026 graduates, with direct links to official application pages, plus free resume, aptitude and interview preparation guides.",
    path: "/fresher-jobs",
});

export default async function FresherJobsPage() {
    const jobs = (await fetchActiveJobs()).filter((job) =>
        job.categories.includes("Fresher")
    );

    return (
        <div className="pb-16 pt-8 lg:pt-10">
            <ShellContainer className="space-y-10">
                <section className="space-y-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-700">Fresher Jobs</p>
                    <h1 className="jobs4u-heading text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl ">Entry-level roles for students and fresh graduates</h1>
                    <p className="max-w-3xl text-base leading-8 text-slate-600">
                        Jobs4U lists entry-level openings for students and recent graduates across India, from IT services and product companies to startups.
                        Every listing links to the employer&apos;s official careers page or the original job post, so you always apply at the source. The newest jobs appear first.
                    </p>
                    <p className="max-w-3xl text-sm leading-7 text-slate-600">
                        Before applying, check the eligibility (batch, degree and percentage) in each listing. Genuine employers never ask for money to apply, interview or join;
                        read our guide on <Link href="/preparation/avoid-fake-job-offers" className="font-semibold underline">how to avoid fake job offers</Link>.
                        New to job hunting? Start with our <Link href="/preparation/fresher-resume-guide" className="font-semibold underline">fresher resume guide</Link> and{" "}
                        <Link href="/hiring-process" className="font-semibold underline">company hiring process guides</Link>.
                    </p>
                </section>

                {jobs.length ? <AdSlotTop /> : null}

                <section className="space-y-6">
                    <SectionHeading
                        eyebrow="Jobs"
                        title="All fresher jobs"
                    />
                    <JobListing
                        jobs={jobs}
                        emptyTitle="No fresher jobs found"
                        emptyDescription="Publish verified fresher jobs from the admin dashboard to populate this section."
                    />
                </section>

                <section className="space-y-6">
                    <SectionHeading eyebrow="Prepare" title="Free career guides for freshers" description="Practical guides written by the Jobs4U team." />
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {preparationGuides.slice(0, 4).map((guide) => (
                            <ContentCard key={guide.slug} href={`/preparation/${guide.slug}`} title={guide.title} summary={guide.summary} eyebrow={guide.category} />
                        ))}
                        {hiringProcesses.slice(0, 2).map((process) => (
                            <ContentCard key={process.slug} href={`/hiring-process/${process.slug}`} title={process.title} summary={process.overview} eyebrow="Hiring Process" />
                        ))}
                    </div>
                </section>

                {jobs.length ? <AdSlotBottom /> : null}
            </ShellContainer>
        </div>
    );
}
