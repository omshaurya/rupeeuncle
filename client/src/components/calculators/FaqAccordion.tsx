import JsonLd from "../JsonLd";
import { Plus } from "lucide-react";
import type { FaqItem } from "../../types/calculator";

interface Props {
  faqs: FaqItem[];
}

export default function FaqAccordion({ faqs }: Props) {

  if (faqs.length === 0) return null;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section>
      <h2 className="mb-3 text-2xl font-bold">Common questions</h2>
      <div className="border-t border-ink">
        {faqs.map((faq, index) => (
          <details key={faq.question} open={index === 0} className="group border-b border-rule">
            <summary className="flex list-none items-center justify-between gap-6 py-4 text-lg font-semibold leading-snug [&::-webkit-details-marker]:hidden">
              {faq.question}
              <Plus size={20} className="shrink-0 transition-transform duration-200 group-open:rotate-45" />
            </summary>
            <p className="max-w-[65ch] pb-5 leading-relaxed text-muted">{faq.answer}</p>
          </details>
        ))}
      </div>
      <JsonLd data={faqSchema} />
    </section>
  );
}
