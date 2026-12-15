import { AdSlotBetweenJobs, AdSlotSidebar } from "@/components/ad-slot";
import { EmptyState, JobCard } from "@/components/cards";
import { isAdPlacementConfigured } from "@/lib/adsense-config";
import type { Job } from "@/lib/site-data";

export function JobListing({
    jobs,
    emptyTitle,
    emptyDescription,
}: {
    jobs: Job[];
    emptyTitle: string;
    emptyDescription: string;
}) {
    if (!jobs.length) {
        return <EmptyState title={emptyTitle} description={emptyDescription} />;
    }

    const hasSidebar = jobs.length >= 6 && isAdPlacementConfigured("sidebar", "desktop");

    return (
        <div className={hasSidebar ? "grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]" : ""}>
            <div className="space-y-4">
                {jobs.map((job, index) => (
                    <div key={job.slug}>
                        <JobCard job={job} />
                        {(index + 1) % 6 === 0 && index < jobs.length - 1 ? (
                            <AdSlotBetweenJobs className="mt-4" />
                        ) : null}
                    </div>
                ))}
            </div>
            {hasSidebar ? <AdSlotSidebar /> : null}
        </div>
    );
}
