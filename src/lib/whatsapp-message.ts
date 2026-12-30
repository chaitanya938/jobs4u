import { getCompany, type Job } from "./site-data";

const siteUrl = "https://jobs4uu.in";

function companyNameOf(job: Job) {
    return getCompany(job.companySlug)?.name ?? job.companyName ?? job.companySlug;
}

/** One job as a WhatsApp message. Links to the Jobs4U page so visits count on the site. */
export function jobWhatsAppMessage(job: Job) {
    const lines = [
        `🔔 *${job.title}* – ${companyNameOf(job)}`,
        `📍 Location: ${job.location}`,
        `🎓 Experience: ${job.experience}`,
        job.salary ? `💰 Salary: ${job.salary}` : "",
        `💼 ${[job.jobType, job.workMode].filter(Boolean).join(" · ")}`,
        "",
        `👉 Details & apply: ${siteUrl}/jobs/${job.slug}`,
    ];
    return lines.filter((line, index) => line !== "" || index === 5).join("\n");
}

/** Several jobs as one WhatsApp message, for a daily post. */
export function jobsDigestWhatsAppMessage(jobs: Job[]) {
    const items = jobs.map((job, index) =>
        `${index + 1}. *${job.title}* – ${companyNameOf(job)} (${job.location})\n👉 ${siteUrl}/jobs/${job.slug}`,
    );
    return [
        `🔥 *Today's latest jobs on Jobs4U* 🔥`,
        "",
        items.join("\n\n"),
        "",
        `More fresher jobs: ${siteUrl}/fresher-jobs`,
        "Never pay anyone for a job. Apply only via official links.",
    ].join("\n");
}
