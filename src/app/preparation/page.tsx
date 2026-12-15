import { AdSlotBottom, AdSlotTop } from "@/components/ad-slot";
import { ContentCard } from "@/components/cards";
import { ShellContainer } from "@/components/site-shell";
import { createPageMetadata } from "@/lib/seo";
import { preparationGuides } from "@/lib/site-data";

export const metadata = createPageMetadata({
    title: "Career Preparation Guides",
    description: "Free career guides for freshers: resume writing, aptitude, coding interviews, Java and SQL questions, HR interview answers and avoiding job scams.",
    path: "/preparation",
});

export default function PreparationPage() {
    return (
        <div className="pb-16 pt-8 lg:pt-10">
            <ShellContainer className="space-y-10">
                <section className="space-y-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-700">Career Guides</p>
                    <h1 className="jobs4u-heading max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                        Prepare for your next opportunity
                    </h1>
                    <p className="max-w-3xl text-base leading-8 text-slate-600">
                        Free, practical guides written by the Jobs4U team for students and freshers in India: resume writing, aptitude tests, coding interviews, Java and SQL questions, HR rounds and how to stay safe from fake job offers. Each guide is updated when hiring patterns change.
                    </p>
                </section>

                <AdSlotTop />

                <section className="grid gap-5 md:grid-cols-2">
                    {preparationGuides.map((guide) => (
                        <ContentCard
                            key={guide.slug}
                            href={`/preparation/${guide.slug}`}
                            title={guide.title}
                            summary={guide.summary}
                            eyebrow={guide.category}
                        />
                    ))}
                </section>

                <AdSlotBottom />
            </ShellContainer>
        </div>
    );
}
