import { Breadcrumbs } from "@/components/breadcrumbs";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({ title: "Privacy Policy", description: "How Jobs4U collects and uses data, including analytics and Google AdSense advertising cookies, and how to opt out.", path: "/privacy-policy" });

export default function PrivacyPolicyPage() {
    return (
        <div className="pb-16 pt-8 lg:pt-16">
            <div className="jobs4u-shell">
                <div className="mb-10">
                    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
                </div>

                <div className="max-w-3xl mx-auto">
                    <div className="inline-block rounded-full bg-slate-100/80 px-3 py-1 text-xs font-bold uppercase tracking-widest text-slate-600 mb-6 ring-1 ring-slate-200">
                        Legal
                    </div>
                    <h1 className="jobs4u-heading text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl mb-8">Privacy Policy</h1>

                    <div className="space-y-8 text-lg text-slate-600 leading-relaxed font-medium">
                        <p className="text-sm">Last updated: 15 December 2026</p>
                        <p>
                            At Jobs4U (jobs4uu.in), we value your privacy. This policy explains what information is collected when you visit our website,
                            how it is used, which third parties are involved, and the choices you have.
                        </p>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-bold text-slate-900">Information we collect</h2>
                            <p>
                                You can browse Jobs4U without creating an account. We do not ask for your name, phone number or documents to view job listings or guides.
                                We collect standard usage information such as pages visited, the referring website, approximate location (city or country), browser and device type,
                                and clicks on links such as &quot;Apply&quot; buttons. This helps us understand which content is useful and fix problems.
                            </p>
                            <p>
                                If you contact us by email or WhatsApp, we receive the information you choose to share, such as your email address or phone number and your message.
                                We use it only to reply to you.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-bold text-slate-900">Cookies and analytics</h2>
                            <p>
                                We use Google Analytics to measure website traffic. Google Analytics uses cookies to collect anonymous information about how visitors use the site.
                                You can learn more at <a className="underline" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses information from sites that use its services</a>.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-bold text-slate-900">Advertising (Google AdSense)</h2>
                            <p>
                                Jobs4U uses Google AdSense to show advertisements. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this
                                website or other websites. Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site
                                and/or other sites on the internet.
                            </p>
                            <p>
                                You may opt out of personalised advertising by visiting <a className="underline" href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.
                                You can also opt out of some third-party vendors&apos; use of cookies for personalised advertising by visiting{" "}
                                <a className="underline" href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">www.aboutads.info</a>.
                                For more details, see <a className="underline" href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">Google&apos;s advertising policies</a>.
                            </p>
                            <p>
                                Visitors from the European Economic Area, the United Kingdom and Switzerland are shown a consent message, where required, before personalised ads are used.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-bold text-slate-900">External links</h2>
                            <p>
                                Job listings link to employer career pages and other external websites. When you leave Jobs4U, the privacy policy of that website applies.
                                We are not responsible for the content or privacy practices of external sites.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-bold text-slate-900">Data security and retention</h2>
                            <p>
                                We do not sell your personal information. Usage data is kept only as long as needed for analytics and site improvement.
                                We take reasonable steps to protect the information we hold, but no website can guarantee complete security.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-bold text-slate-900">Children&apos;s privacy</h2>
                            <p>Jobs4U is intended for students and job seekers aged 18 and above. We do not knowingly collect information from children under 13.</p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-2xl font-bold text-slate-900">Your choices and contact</h2>
                            <p>
                                You can block or delete cookies in your browser settings. If you have any questions about this policy or want us to delete information you sent us,
                                email <a className="underline" href="mailto:jobs4uwebsite@gmail.com">jobs4uwebsite@gmail.com</a>. We may update this policy from time to time;
                                the date at the top shows the latest revision.
                            </p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}
