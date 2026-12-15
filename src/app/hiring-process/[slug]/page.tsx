import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdSlotBeforeRelated, AdSlotBottom, AdSlotInContent, AdSlotTop } from "@/components/ad-slot";
import { ArticlePage, ArticleSection } from "@/components/article-page";
import { ContentCard } from "@/components/cards";
import { createPageMetadata } from "@/lib/seo";
import { getCompany, hiringProcesses } from "@/lib/site-data";

export function generateStaticParams() {
    return hiringProcesses.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const process = hiringProcesses.find((item) => item.slug === slug);

    if (!process) {
        return createPageMetadata({
            title: "Hiring Guide Not Found",
            description: "The requested hiring process guide is not available.",
            path: "/hiring-process",
        });
    }

    return createPageMetadata({
        title: process.title,
        description: process.overview,
        path: `/hiring-process/${process.slug}`,
    });
}

export default async function HiringProcessPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const process = hiringProcesses.find((item) => item.slug === slug);
    if (!process) notFound();

    const company = getCompany(process.companySlug);

    return (
        <ArticlePage
            crumbs={[{ label: "Home", href: "/" }, { label: "Hiring Processes", href: "/hiring-process" }, { label: process.title }]}
            eyebrow="Company Hiring Guide"
            title={process.title}
            summary={process.overview}
        >
            <AdSlotTop />

            {process.sections.map((section, index) => (
                <ArticleSection key={section.title} title={section.title}>
                    {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    {index === 1 && process.sections.length > 2 ? <AdSlotInContent /> : null}
                </ArticleSection>
            ))}

            {process.faq.length ? (
                <ArticleSection title="Frequently asked questions">
                    {process.faq.map((item) => (
                        <p key={item.question}><strong>{item.question}</strong> {item.answer}</p>
                    ))}
                </ArticleSection>
            ) : null}

            {company ? (
                <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
                    <h2 className="jobs4u-heading text-xl font-semibold text-slate-950">Verify current openings</h2>
                    <p className="mt-2 text-sm leading-7 text-slate-600">Hiring steps can change by role and location. Check the employer&apos;s official careers page for current vacancies.</p>
                    <a className="jobs4u-focus mt-4 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white" href={company.website} target="_blank" rel="noopener noreferrer">
                        Visit {company.name} careers
                    </a>
                </div>
            ) : null}

            <AdSlotBeforeRelated />

            <section className="grid gap-5 md:grid-cols-2">
                <ContentCard
                    href="/interview"
                    title="Interview preparation"
                    summary="Practice coding and role-related questions before applying."
                    eyebrow="Career Preparation"
                />
                <ContentCard
                    href="/fresher-jobs"
                    title="Browse fresher jobs"
                    summary="Explore entry-level opportunities from employers."
                    eyebrow="Jobs"
                />
            </section>

            <AdSlotBottom />
        </ArticlePage>
    );
}
