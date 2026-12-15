import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdSlotBottom, AdSlotInContent, AdSlotTop } from "@/components/ad-slot";
import { ArticlePage, ArticleSection } from "@/components/article-page";
import { ContentCard } from "@/components/cards";
import { createPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { formatDate, preparationGuides } from "@/lib/site-data";

export function generateStaticParams() {
    return preparationGuides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const guide = preparationGuides.find((item) => item.slug === slug);

    if (!guide) {
        return createPageMetadata({
            title: "Preparation Guide Not Found",
            description: "The requested preparation guide is not available.",
            path: "/preparation",
        });
    }

    return createPageMetadata({
        title: guide.title,
        description: guide.summary,
        path: `/preparation/${guide.slug}`,
    });
}

export default async function PreparationGuidePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const guide = preparationGuides.find((item) => item.slug === slug);
    if (!guide) notFound();

    const relatedGuides = preparationGuides.filter((item) => item.slug !== guide.slug);

    return (
        <ArticlePage
            crumbs={[{ label: "Home", href: "/" }, { label: "Career Guides", href: "/preparation" }, { label: guide.title }]}
            eyebrow={guide.category}
            title={guide.title}
            summary={guide.summary}
        >
            <AdSlotTop />

            <ArticleSection title="Introduction">
                {guide.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </ArticleSection>

            {guide.sections.map((section, index) => (
                <div key={section.title} className="space-y-8">
                    <ArticleSection title={section.title}>
                        {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </ArticleSection>
                    {index === 2 && guide.sections.length > 4 ? <AdSlotInContent /> : null}
                </div>
            ))}

            <p className="text-sm text-slate-500">
                Last updated {formatDate(guide.updatedAt)} by the Jobs4U editorial team. Found something outdated? <Link href="/report" className="underline">Report it here</Link>.
            </p>

            <AdSlotInContent />

            <section className="grid gap-5 md:grid-cols-2">
                <ContentCard
                    href="/interview"
                    title="Interview questions and experiences"
                    summary="Practice interview topics and programming questions."
                    eyebrow="Interview Preparation"
                />
                <ContentCard
                    href="/fresher-jobs"
                    title="Explore fresher jobs"
                    summary="Connect your preparation to current entry-level opportunities."
                    eyebrow="Jobs"
                />
                {relatedGuides.map((item) => (
                    <ContentCard
                        key={item.slug}
                        href={`/preparation/${item.slug}`}
                        title={item.title}
                        summary={item.summary}
                        eyebrow={item.category}
                    />
                ))}
            </section>

            <AdSlotBottom />
        </ArticlePage>
    );
}
