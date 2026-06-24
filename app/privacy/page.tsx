import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import { siteConfig } from "@/lib/site-data";

const LAST_UPDATED = "June 23, 2026";
const CONTACT_EMAIL = siteConfig.email;

export const metadata: Metadata = {
  title: "Privacy Policy | OneHeart Group",
  description:
    "How OneHeart Group collects, uses, shares, and protects your information across our website and connected services.",
  alternates: { canonical: "/privacy" },
};

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold text-text-primary">{title}</h2>
      <div className="space-y-3 text-sm leading-relaxed text-text-muted">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-default">
      {/* Minimal header */}
      <header className="border-b border-divider bg-bg-secondary px-6 py-5">
        <div className="mx-auto flex max-w-3xl items-center">
          <Link href="/" aria-label={`${siteConfig.name} home`} className="relative h-12 w-12">
            <span
              className="absolute inset-y-0 -left-3 -right-3 -skew-x-6 rounded-md bg-white/90"
              aria-hidden="true"
            />
            <Image
              src={siteConfig.logo}
              alt={siteConfig.name}
              fill
              className="relative object-contain"
            />
          </Link>
        </div>
      </header>

      <main className="flex-1 px-6 py-16">
        <article className="mx-auto max-w-3xl space-y-10">
          <header className="space-y-2">
            <h1 className="text-3xl font-bold text-text-primary">Privacy Policy</h1>
            <p className="text-sm text-text-tertiary">Last updated: {LAST_UPDATED}</p>
          </header>

          <p className="text-sm leading-relaxed text-text-muted">
            This Privacy Policy explains how OneHeart Group (&quot;OneHeart Group,&quot;
            &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) collects, uses, shares, and
            protects information in connection with our website at{" "}
            <span className="text-text-primary">www.oneheartgroup.com</span> and any related
            services, applications, and integrations we operate (collectively, the
            &quot;Services&quot;). By using the Services, you agree to the practices described
            in this Policy.
          </p>

          <Section title="1. Information We Collect">
            <p>
              <strong className="text-text-primary">Information you provide.</strong> When you
              contact us, request a quote, or submit an inquiry through our contact form, we
              collect the information you choose to give us — such as your name, email address,
              company, and the contents of your message.
            </p>
            <p>
              <strong className="text-text-primary">Information collected automatically.</strong>{" "}
              When you visit our website, we and our service providers may automatically collect
              technical information such as your IP address, browser type, device information,
              pages viewed, referring URLs, and the dates and times of your visits, including
              through cookies and similar technologies.
            </p>
            <p>
              <strong className="text-text-primary">Business information.</strong> In the course
              of providing wholesale distribution and supply-chain services, we may process
              business and transaction information relating to our partners, suppliers, and the
              orders we fulfill.
            </p>
          </Section>

          <Section title="2. How We Use Your Information">
            <p>We use the information we collect to:</p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>respond to your inquiries and provide the information or services you request;</li>
              <li>operate, maintain, and improve our website and Services;</li>
              <li>manage partner, supplier, and customer relationships and fulfill orders;</li>
              <li>send administrative or service-related communications;</li>
              <li>detect, prevent, and address security issues, fraud, or misuse; and</li>
              <li>comply with our legal obligations and enforce our agreements.</li>
            </ul>
          </Section>

          <Section title="3. How We Share Information">
            <p>We do not sell your personal information. We may share information with:</p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong className="text-text-primary">Service providers</strong> who perform
                functions on our behalf — for example, website hosting, email delivery, and
                analytics — and who are permitted to use the information only to provide those
                services to us;
              </li>
              <li>
                <strong className="text-text-primary">Marketplace, logistics, and fulfillment
                partners</strong> as necessary to provide our distribution services;
              </li>
              <li>
                <strong className="text-text-primary">Legal and safety recipients</strong> where
                required by law, regulation, legal process, or to protect the rights, property, or
                safety of OneHeart Group, our users, or others; and
              </li>
              <li>
                <strong className="text-text-primary">Successors</strong> in connection with a
                merger, acquisition, financing, or sale of assets.
              </li>
            </ul>
          </Section>

          <Section title="4. Cookies and Tracking Technologies">
            <p>
              We use cookies and similar technologies to operate our website, remember your
              preferences, and understand how the site is used. You can control cookies through
              your browser settings; disabling them may affect how parts of the site function.
            </p>
          </Section>

          <Section title="5. Data Security">
            <p>
              We use reasonable administrative, technical, and physical safeguards designed to
              protect the information we hold. No method of transmission or storage is completely
              secure, however, and we cannot guarantee absolute security.
            </p>
          </Section>

          <Section title="6. Data Retention">
            <p>
              We retain personal information for as long as needed to fulfill the purposes
              described in this Policy, including to provide our Services, comply with our legal
              obligations, resolve disputes, and enforce our agreements.
            </p>
          </Section>

          <Section title="7. Your Rights and Choices">
            <p>
              Depending on where you live, you may have rights to access, correct, delete, or
              restrict the use of your personal information, or to opt out of certain processing.
              To exercise any of these rights, contact us using the details below. You may also
              unsubscribe from non-essential communications at any time.
            </p>
          </Section>

          <Section title="8. Third-Party Links">
            <p>
              Our website may contain links to third-party sites and services that we do not
              operate. This Policy does not apply to those third parties, and we encourage you to
              review their privacy policies.
            </p>
          </Section>

          <Section title="9. Children's Privacy">
            <p>
              Our Services are intended for businesses and are not directed to children. We do not
              knowingly collect personal information from children. If you believe a child has
              provided us information, please contact us so we can delete it.
            </p>
          </Section>

          <Section title="10. International Users">
            <p>
              We are based in the United States, and the information we collect is processed in the
              United States. If you access the Services from outside the United States, you
              understand your information may be transferred to and processed in the United States.
            </p>
          </Section>

          <Section title="11. Changes to This Policy">
            <p>
              We may update this Policy from time to time. When we do, we will revise the &quot;Last
              updated&quot; date above. Material changes will be reflected on this page, and your
              continued use of the Services after an update constitutes acceptance of the revised
              Policy.
            </p>
          </Section>

          <Section title="12. Contact Us">
            <p>
              If you have questions about this Policy or our privacy practices, contact us at{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-brand-primary hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </Section>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
