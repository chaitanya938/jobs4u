import { Breadcrumbs } from "@/components/breadcrumbs";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({ title: "Disclaimer", description: "Jobs4U disclaimer.", path: "/disclaimer" });

export default function DisclaimerPage() {
    return (
        <div className="pb-16 pt-8 lg:pt-16">
            <div className="jobs4u-shell">
                <div className="mb-10">
                    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Disclaimer" }]} />
                </div>

                <div className="max-w-3xl mx-auto">
                    <div className="inline-block rounded-full bg-slate-100/80 px-3 py-1 text-xs font-bold uppercase tracking-widest text-slate-600 mb-6 ring-1 ring-slate-200">
                        Legal
                    </div>
                    <h1 className="jobs4u-heading text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl mb-8">Disclaimer</h1>

                    <div className="space-y-8 text-lg text-slate-600 leading-relaxed font-medium">
                        <p>
                            Jobs4U publishes information for career guidance and links users to third-party websites for official applications.
                        </p>

                        <div className="p-8 bg-slate-50 border border-slate-100 rounded-3xl mt-8 shadow-sm">
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">Important Note</h2>
                            <p className="mb-4">
                                Jobs4U does not guarantee hiring outcomes, interview results, or application approvals.
                            </p>
                            <p>
                                Always verify eligibility, deadlines, and source details directly on the official employer&apos;s website.
                            </p>
                        </div>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-bold text-slate-900">Not affiliated with employers</h2>
                            <p>
                                Jobs4U is an independent career information website. Unless clearly stated, we are not a recruiter or placement agency and are not affiliated with,
                                endorsed by, or acting on behalf of the companies whose openings we list. Company names and logos belong to their respective owners and are used only
                                to identify the employer.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-bold text-slate-900">Accuracy of information</h2>
                            <p>
                                We prepare job summaries and guides from official career pages and other public sources, and we try to keep them accurate and up to date. Hiring
                                processes, eligibility rules, salaries and deadlines can change at any time, so the employer&apos;s official notice always takes priority over
                                anything written on Jobs4U.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-bold text-slate-900">No fees, ever</h2>
                            <p>
                                Jobs4U never charges job seekers for listings, and we never ask for payment on behalf of any employer. If anyone asks you for money in the name of a
                                job listed here, do not pay and report it to us and at cybercrime.gov.in.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-bold text-slate-900">Advertising</h2>
                            <p>
                                This website displays advertisements served by Google AdSense. Ads are clearly separated from our content, and showing an ad does not mean we endorse
                                the advertiser. See our privacy policy for details about advertising cookies.
                            </p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}
