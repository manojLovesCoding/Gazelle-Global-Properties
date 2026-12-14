
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Gazelle Global Properties",
  description:
    "Learn how Gazelle Global Properties collects, uses, and handles information submitted through its website.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

const sections = [
  {
    title: "1. Introduction",
    content: [
      "Gazelle Global Properties respects the privacy of visitors and individuals who contact us through our website.",
      "This Privacy Policy explains the types of information that may be collected when you browse our website, submit an enquiry, or communicate with our team, and how that information may be used.",
    ],
  },
  {
    title: "2. Information We May Collect",
    content: [
      "Depending on how you interact with our website, we may collect information such as:",
    ],
    bullets: [
      "Contact information, including your name, email address, and phone number.",
      "Property requirements, preferences, and other details voluntarily shared in an enquiry.",
      "Information included in messages or communications sent to our team.",
      "Basic technical information associated with website usage, such as browser type, device information, and pages visited, where applicable.",
    ],
  },
  {
    title: "3. How We Use Your Information",
    content: [
      "Information submitted through our website may be used for legitimate business purposes, including:",
    ],
    bullets: [
      "Responding to property enquiries and requests for information.",
      "Understanding your buying, selling, renting, leasing, or property management requirements.",
      "Coordinating communication with relevant members of our team.",
      "Providing information about services you have requested.",
      "Improving our website, services, and customer experience.",
      "Meeting applicable legal and regulatory obligations.",
    ],
  },
  {
    title: "4. Sharing of Information",
    content: [
      "We do not treat information submitted through our website as publicly available information.",
      "Where reasonably necessary for the purpose of responding to your request or providing a relevant service, information may be shared with authorised team members, relevant service providers, or professional advisers involved in the requested service.",
      "Information may also be disclosed where required by applicable law or by a lawful request from an authorised authority.",
    ],
  },
  {
    title: "5. Third-Party Services and Links",
    content: [
      "Our website may contain links to external websites, mapping services, communication platforms, or other third-party services.",
      "Those services operate under their own privacy policies and practices. Gazelle Global Properties does not control the privacy practices of independent third-party websites. We encourage visitors to review the applicable policies before sharing information with them.",
    ],
  },
  {
    title: "6. Data Security",
    content: [
      "We take reasonable steps appropriate to our operations to handle information responsibly. However, no method of transmitting or storing information electronically can be represented as completely secure.",
      "Visitors should avoid submitting passwords, payment card details, or other highly sensitive information through general website enquiry forms.",
    ],
  },
  {
    title: "7. Data Retention",
    content: [
      "Information may be retained for as long as reasonably necessary for the purposes for which it was collected, including responding to enquiries, maintaining relevant business records, and meeting applicable legal obligations.",
      "The appropriate retention period may vary depending on the nature of the information and the circumstances of the interaction.",
    ],
  },
  {
    title: "8. Your Choices and Rights",
    content: [
      "You may contact us to request information about personal information you have submitted, seek correction of inaccurate details, or raise a concern about how your information is handled.",
      "Requests will be considered in accordance with applicable law and any relevant legal or business recordkeeping obligations.",
    ],
  },
  {
    title: "9. Changes to This Policy",
    content: [
      "We may update this Privacy Policy from time to time to reflect changes in our website, services, or applicable requirements.",
      "The revised version will be published on this page. Visitors are encouraged to review this page periodically.",
    ],
  },
  {
    title: "10. Contact Us",
    content: [
      "If you have questions, concerns, or requests relating to this Privacy Policy or the handling of your information, please contact Gazelle Global Properties through the contact details provided on our Contact page.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#F7F5EF]">
      <section className="bg-[#123C32] px-5 py-16 text-white sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">
            Legal information
          </p>

          <h1 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl">
            Privacy Policy
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Your privacy matters. This policy explains how Gazelle Global
            Properties handles information shared through our website and
            related communications.
          </p>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 border-b border-[#DEDCD3] pb-8">
            <p className="text-sm leading-7 text-[#626A64]">
              Please read this policy carefully before submitting personal
              information through our website. By using the website, you
              acknowledge that you have had an opportunity to review this
              policy.
            </p>
          </div>

          <div className="space-y-11">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="font-serif text-2xl text-[#123C32] sm:text-3xl">
                  {section.title}
                </h2>

                <div className="mt-4 space-y-4">
                  {section.content.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-sm leading-8 text-[#626A64] sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="space-y-3 pl-5">
                      {section.bullets.map((item) => (
                        <li
                          key={item}
                          className="list-disc text-sm leading-7 text-[#626A64] marker:text-[#C6A15B] sm:text-base"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-16 rounded-xl border border-[#E5E1D5] bg-white p-6 sm:p-8">
            <p className="font-serif text-xl text-[#123C32]">
              Questions about your privacy?
            </p>

            <p className="mt-3 text-sm leading-7 text-[#626A64]">
              Please visit our Contact page to reach the Gazelle Global
              Properties team regarding privacy-related questions or
              requests.
            </p>

            <a
              href="/contact"
              className="mt-5 inline-flex items-center text-sm font-semibold text-[#98743A] transition hover:text-[#123C32]"
            >
              Contact our team
              <span className="ml-2" aria-hidden="true">
                →
              </span>
            </a>
          </div>

          <p className="mt-10 text-xs leading-6 text-[#8A918B]">
            This policy is a general website privacy notice and should be
            reviewed by a qualified legal professional before publication
            to ensure it accurately reflects the company&apos;s actual
            data practices and applicable legal requirements.
          </p>
        </div>
      </section>
    </main>
  );
}
