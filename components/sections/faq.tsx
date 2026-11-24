import FAQSection from "@/components/faq-section";
import { HOME_FAQS } from "@/components/faq-data";

export default function FAQ() {
  return (
    <div id="faq">
      <FAQSection
        eyebrow="FAQ"
        title="Before you reach out."
        faqs={HOME_FAQS}
        tone="stone"
      />
    </div>
  );
}
