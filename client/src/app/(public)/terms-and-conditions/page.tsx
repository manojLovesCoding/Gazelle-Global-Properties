
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions | Gazelle Global Properties",
  description:
    "Review the terms and conditions governing access to and use of the Gazelle Global Properties website.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    paragraphs: [
      "Welcome to Gazelle Global Properties. These Terms and Conditions govern your access to and use of our website and the information and services made available through it.",
      "By accessing or using this website, you acknowledge that you have read and understood these terms. If you do not agree with them, please discontinue use of the website.",
    ],
  },
  {
    title: "2. About Our Services",
    paragraphs: [
      "Gazelle Global Properties operates as a real estate solutions and consultancy platform. Our services may include assistance with buying and selling properties, leasing and renting, property management, property-related consultancy, and coordination with legal professionals for documentation-related matters.",
      "The availability and scope of services may depend on the property, location, requirements, and a separate understanding between the relevant parties.",
    ],
  },
  {
    title: "3. Website Information and Property Listings",
    paragraphs: [
      "Property descriptions, photographs, prices, locations, availability, specifications, and other listing information are provided for general informational purposes.",
      "Property information may be supplied or updated by owners, representatives, developers, or other relevant sources. Although reasonable efforts may be made to present information accurately, details may change, become outdated, or contain errors.",
      "Visitors should independently confirm important property details, availability, pricing, measurements, permissions, approvals, ownership information, and applicable documentation before making a decision or entering into a transaction.",
      "A property listing or enquiry response should not be treated as a guarantee of availability, ownership, legal status, condition, or suitability.",
    ],
  },
  {
    title: "4. Enquiries and Communication",
    paragraphs: [
      "Submitting an enquiry through our website does not create a brokerage agreement, agency relationship, service contract, or obligation to complete a transaction.",
      "Our team may contact you using the details you provide to understand your requirements, respond to your enquiry, or discuss relevant services.",
      "Please ensure that the information you submit is accurate and that you are authorised to share any information provided.",
    ],
  },
  {
    title: "5. Property Transactions and Independent Verification",
    paragraphs: [
      "Any decision to purchase, sell, rent, lease, or otherwise deal with a property should be made after appropriate independent checks and consideration.",
      "Users are responsible for reviewing relevant documents, verifying material facts, understanding applicable costs and obligations, and obtaining professional advice where appropriate.",
      "Unless expressly agreed in a separate written arrangement, information or assistance provided through this website does not constitute a guarantee of a transaction outcome.",
    ],
  },
  {
    title: "6. Legal and Professional Assistance",
    paragraphs: [
      "Where requested and available, Gazelle Global Properties may facilitate coordination with qualified advocates or other relevant professionals for property-related documentation and legal assistance.",
      "Professional opinions, advice, and services are provided by the relevant professionals under their own terms and responsibilities. Contacting our company or submitting a website enquiry does not by itself establish an advocate-client relationship.",
      "Users should obtain independent legal, financial, tax, or other professional advice before making decisions that require specialist expertise.",
    ],
  },
  {
    title: "7. User Responsibilities",
    paragraphs: [
      "When using this website, you agree not to:",
    ],
    bullets: [
      "Submit false, misleading, fraudulent, or unauthorised information.",
      "Use the website for unlawful purposes or activities.",
      "Attempt to gain unauthorised access to website systems, accounts, or data.",
      "Interfere with the operation, availability, or security of the website.",
      "Copy, reproduce, distribute, or commercially exploit website content without appropriate authorisation.",
    ],
  },
  {
    title: "8. Intellectual Property",
    paragraphs: [
      "Unless otherwise stated, website content, branding, text, design elements, graphics, and other materials associated with Gazelle Global Properties are owned by or used with permission by the relevant rights holders.",
      "You may view and use website content for personal and informational purposes. Reproduction, modification, redistribution, or commercial use without prior permission is not permitted, except where allowed by applicable law.",
    ],
  },
  {
    title: "9. Third-Party Services and External Links",
    paragraphs: [
      "This website may contain links to external websites or use third-party services such as maps, messaging platforms, or other tools.",
      "Such services are governed by their own terms and policies. Gazelle Global Properties does not control independent third-party services and is not responsible for their content, availability, or practices.",
    ],
  },
  {
    title: "10. Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, Gazelle Global Properties shall not be responsible for losses arising from reliance on incomplete or outdated listing information, independent third-party content, temporary website unavailability, or decisions made without appropriate independent verification.",
      "Nothing in these terms is intended to exclude or restrict liability where such exclusion or restriction is prohibited by applicable law.",
    ],
  },
  {
    title: "11. Privacy",
    paragraphs: [
      "Information submitted through this website may be handled in accordance with our Privacy Policy. Please review the Privacy Policy to understand how information may be collected and used.",
    ],
  },
  {
    title: "12. Changes to the Website and Terms",
    paragraphs: [
      "We may modify website content, services, features, or these Terms and Conditions from time to time.",
      "Updated terms will be published on this page. Continued use of the website after changes are published constitutes use subject to the updated terms, to the extent permitted by applicable law.",
    ],
  },
  {
    title: "13. Governing Law and Jurisdiction",
    paragraphs: [
      "These terms shall be interpreted in accordance with the laws applicable in India, subject to any mandatory legal requirements.",
      "Any dispute relating to these terms shall be subject to the jurisdiction of the competent courts in the applicable jurisdiction, as determined by law.",
    ],
  },
  {
    title: "14. Contact",
    paragraphs: [
      "For questions about these Terms and Conditions or our website services, please contact Gazelle Global Properties through the Contact page.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-[#F7F5EF]">
      <section className="bg-[#123C32] px-5 py-16 text-white sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">
            Legal information
          </p>

          <h1 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl">
            Terms and Conditions
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Please review the terms governing your access to and use of
            the Gazelle Global Properties website and its services.
          </p>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 border-b border-[#DEDCD3] pb-8">
            <p className="text-sm leading-7 text-[#626A64]">
              These terms are intended to explain the general conditions
              applicable to website visitors and users. Separate written
              agreements may apply to specific property services or
              transactions.
            </p>
          </div>

          <div className="space-y-11">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="font-serif text-2xl text-[#123C32] sm:text-3xl">
                  {section.title}
                </h2>

                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((paragraph) => (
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
              Need clarification?
            </p>

            <p className="mt-3 text-sm leading-7 text-[#626A64]">
              Contact our team if you have questions about these terms
              or the services offered by Gazelle Global Properties.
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
            This document is a general website terms template. It should
            be reviewed by a qualified legal professional before
            publication and adapted to the company&apos;s actual business
            arrangements and applicable laws.
          </p>
        </div>
      </section>
    </main>
  );
}
