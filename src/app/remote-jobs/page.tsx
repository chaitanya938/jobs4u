import { AdSlotBottom } from "@/components/ad-slot";
import { SectionHeading } from "@/components/cards";
import { JobListing } from "@/components/job-listing";
import { ShellContainer } from "@/components/site-shell";
import { createPageMetadata } from "@/lib/seo";
import { fetchActiveJobs } from "@/lib/jobs-store";

export const metadata = createPageMetadata({
    title: "Remote Jobs",
    description: "Browse remote and work-from-home roles on Jobs4U.",
    path: "/remote-jobs",
});

export default async function RemoteJobsPage() {
    const jobs = (await fetchActiveJobs()).filter((job) => job.categories.includes("Remote"));

    return (
        <div className="pb-16 pt-8 lg:pt-10">
            <ShellContainer className="space-y-10">
                <section className="space-y-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-700">Remote Jobs</p>
                    <h1 className="jobs4u-heading max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">Work-from-home and distributed roles</h1>
                    <p className="max-w-3xl text-base leading-8 text-slate-600">Filter by fresher, experienced, internship or technology when data is connected to the admin panel.</p>
                </section>

                <section className="space-y-6">
                    <SectionHeading eyebrow="Remote Opportunities" title="Latest remote jobs" description="Only active remote jobs are shown here." />
                    <JobListing
                        jobs={jobs}
                        emptyTitle="No remote jobs found"
                        emptyDescription="Publish verified remote opportunities to surface them here."
                    />
                </section>

                {jobs.length ? <AdSlotBottom /> : null}
            </ShellContainer>
        </div>
    );
}
