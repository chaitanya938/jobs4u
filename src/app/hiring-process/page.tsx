import { AdSlotBottom, AdSlotTop } from "@/components/ad-slot";
import { ContentCard } from "@/components/cards";
import { ShellContainer } from "@/components/site-shell";
import { createPageMetadata } from "@/lib/seo";
import { hiringProcesses } from "@/lib/site-data";

export const metadata = createPageMetadata({
    title: "Company Hiring Processes",
    description: "Review Jobs4U's company hiring process guides, eligibility notes and interview stages.",
    path: "/hiring-process",
});

export default function HiringProcessIndexPage() {
    return (
        <div className="pb-16 pt-8 lg:pt-10">
            <ShellContainer className="space-y-10">
                <section className="space-y-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-700">Company Guides</p>
                    <h1 className="jobs4u-heading max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                        Hiring processes and interview stages
                    </h1>
                    <p className="max-w-3xl text-base leading-8 text-slate-600">
                        These guides are general preparation notes, not a guarantee of a particular employer&apos;s current process. Verify role-specific details on the official careers site.
                    </p>
                </section>

                <AdSlotTop />

                <section className="grid gap-5 md:grid-cols-2">
                    {hiringProcesses.map((process) => (
                        <ContentCard
                            key={process.slug}
                            href={`/hiring-process/${process.slug}`}
                            title={process.title}
                            summary={process.overview}
                            eyebrow="Hiring Guide"
                        />
                    ))}
                </section>

                <AdSlotBottom />
            </ShellContainer>
        </div>
    );
}
