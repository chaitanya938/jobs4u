import { AdSlotBottom } from "@/components/ad-slot";
import { JobListing } from "@/components/job-listing";
import { SectionHeading } from "@/components/cards";
import { ShellContainer } from "@/components/site-shell";
import { createPageMetadata } from "@/lib/seo";
import { fetchActiveJobs } from "@/lib/jobs-store";

export const metadata = createPageMetadata({
    title: "Java Jobs",
    description: "Browse active Java developer and software engineering opportunities on Jobs4U.",
    path: "/java-jobs",
});

export default async function JavaJobsPage() {
    const jobs = (await fetchActiveJobs()).filter((job) =>
        [
            job.title,
            job.description,
            ...job.skills,
            ...job.requirements,
            ...job.responsibilities,
            ...job.tags,
        ].some((value) => /\bjava\b/i.test(value)),
    );

    return (
        <div className="pb-16 pt-8 lg:pt-10">
            <ShellContainer className="space-y-10">
                <section className="space-y-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-700">Java Jobs</p>
                    <h1 className="jobs4u-heading max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                        Java developer opportunities
                    </h1>
                    <p className="max-w-3xl text-base leading-8 text-slate-600">
                        Active roles mentioning Java in their job details, skills or requirements. Review each employer&apos;s official application instructions before applying.
                    </p>
                </section>

                <section className="space-y-6">
                    <SectionHeading eyebrow="Java Opportunities" title="Latest Java jobs" />
                    <JobListing
                        jobs={jobs}
                        emptyTitle="No active Java jobs found"
                        emptyDescription="Check back for new verified opportunities or browse all fresher and experienced jobs."
                    />
                </section>

                {jobs.length ? <AdSlotBottom /> : null}
            </ShellContainer>
        </div>
    );
}
