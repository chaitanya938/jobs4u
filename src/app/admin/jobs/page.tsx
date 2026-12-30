import Link from "next/link";
import { revalidatePath } from "next/cache";
import { fetchPublishedJobs, deleteJob, isLiveJob, isRecentJob } from "@/lib/jobs-store";
import { CopyWhatsAppButton } from "@/components/copy-whatsapp-button";
import { jobWhatsAppMessage, jobsDigestWhatsAppMessage } from "@/lib/whatsapp-message";
import { ShellContainer } from "@/components/site-shell";
import { JobCard, EmptyState, SectionHeading } from "@/components/cards";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
    title: "Admin - All Jobs",
    description: "Manage all jobs.",
    path: "/admin/jobs",
});

export default async function AdminAllJobsPage() {
    const allJobs = await fetchPublishedJobs();
    const jobs = allJobs.filter(isLiveJob);
    const expiredJobs = allJobs.filter((job) => !isLiveJob(job));
    const todaysJobs = jobs.filter((job) => isRecentJob(job));

    async function deleteAction(formData: FormData) {
        "use server";
        const slug = formData.get("slug") as string;
        if (slug) {
            await deleteJob(slug);
            revalidatePath("/admin/jobs");
        }
    }

    return (
        <div className="pb-16 pt-8 lg:pt-10">
            <ShellContainer className="space-y-10">
                <section className="space-y-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-700">Admin</p>
                    <h1 className="jobs4u-heading text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl ">Manage All Jobs</h1>
                </section>

                <section className="space-y-6">
                    <SectionHeading
                        title={`All active jobs (${jobs.length})`}
                        description={`Added in the last 24 hours: ${todaysJobs.length}. Jobs leave the lists 7 days after they are added; their pages stay online marked as expired.`}
                        action={<div className="flex items-center gap-3">{todaysJobs.length ? <CopyWhatsAppButton message={jobsDigestWhatsAppMessage(todaysJobs)} label={`Copy today's ${todaysJobs.length} jobs for WhatsApp`} /> : null}<Link href="/admin/jobs/new" className="jobs4u-focus rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800">Add New</Link></div>}
                    />

                    {jobs.length ? (
                        <div className="grid gap-3 grid-cols-1">
                            {jobs.map((job) => (
                                <div key={job.slug} className="relative group">
                                    <JobCard job={job} />
                                    <div className="absolute top-4 right-4 sm:top-5 sm:right-5 flex flex-col sm:flex-row shadow-sm sm:shadow-none bg-white p-2 sm:p-0 rounded-xl border border-slate-200 sm:border-transparent gap-2 items-end sm:items-center">
                                        <CopyWhatsAppButton message={jobWhatsAppMessage(job)} />
                                        <Link href={`/admin/jobs/${job.slug}/edit`} className="rounded border border-blue-500 text-blue-500 px-3 py-1 text-xs font-semibold hover:bg-blue-50 transition">Edit</Link>
                                        <form action={deleteAction}>
                                            <input type="hidden" name="slug" value={job.slug} />
                                            <button type="submit" className="rounded border border-red-500 text-red-500 px-3 py-1 text-xs font-semibold hover:bg-red-50 transition">Delete</button>
                                        </form>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <EmptyState title="No active jobs found" description="Publish verified jobs from the admin dashboard to populate this section." />
                    )}
                </section>

                {expiredJobs.length ? (
                    <section className="space-y-4">
                        <SectionHeading title={`Expired jobs (${expiredJobs.length})`} description="Not shown in the job lists. Their pages stay online with an expired notice and are deleted automatically 90 days after they were added." />
                        <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
                            {expiredJobs.map((job) => (
                                <li key={job.slug} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm">
                                    <Link href={`/jobs/${job.slug}`} className="font-medium text-slate-800 underline">{job.title} – {job.companyName ?? job.companySlug}</Link>
                                    <form action={deleteAction}>
                                        <input type="hidden" name="slug" value={job.slug} />
                                        <button type="submit" className="rounded border border-red-500 text-red-500 px-3 py-1 text-xs font-semibold hover:bg-red-50 transition">Delete</button>
                                    </form>
                                </li>
                            ))}
                        </ul>
                    </section>
                ) : null}
            </ShellContainer>
        </div>
    );
}
