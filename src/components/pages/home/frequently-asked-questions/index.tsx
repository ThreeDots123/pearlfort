import { Accordion } from "@/components/ui/accordion";
import FAQList from "./faq-list";

export default function FAQ() {
  return (
    <div
      id="faqs"
      className="container-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-18"
    >
      <h2 className="text-4xl font-heading font-semibold text-center mb-6 lg:mb-10">
        Frequently Asked <span className="text-[#110EF8]">Questions</span>
      </h2>

      <Accordion
        type="multiple"
        className="w-full max-w-2xl mx-auto gap-4 flex flex-col"
      >
        <FAQList
          question="What conditions do orthopedic doctors treat?"
          answer="Orthopedic doctors treat problems related to bones, joints, muscles, ligaments, tendons, and the spine. This includes joint pain, fractures, sports injuries, arthritis, back pain, and mobility issues."
        />
        <FAQList
          question="Will I need surgery for my condition?"
          answer="Not always. Many orthopedic conditions can be treated without surgery. Our doctors explore non-surgical options first and only recommend surgery when it is truly necessary."
        />
        <FAQList
          question="What should I expect during my first visit?"
          answer="Your first visit includes a detailed consultation, physical examination, and review of your symptoms and medical history. I"
        />
        <FAQList
          question="Do you treat sports and activity-related injuries?"
          answer="Yes. We treat both professional athletes and everyday individuals with sports or activity-related injuries, helping them recover safely and return to normal movement."
        />
        <FAQList
          question="How long does recovery usually take?"
          answer="Recovery time varies depending on the condition and treatment plan. Some patients improve within weeks, while others may need longer rehabilitation. Your doctor will guide you on what to expect."
        />
        <FAQList
          question="Do you offer physiotherapy and rehabilitation services?"
          answer="Yes. We provide structured physiotherapy and rehabilitation programs to support recovery, improve strength, and restore mobility."
        />
        <FAQList
          question="Are your treatments safe?"
          answer="Yes. All treatments are provided by qualified specialists using proven medical standards and modern equipment, with patient safety as our top priority."
        />
        <FAQList
          question="Can I get a second opinion?"
          answer="Absolutely. We welcome second-opinion consultations and encourage patients to feel confident and informed about their treatment decisions."
        />
        <FAQList
          question="How do I book an appointment?"
          answer="You can book an appointment through our website, by phone, or by visiting the hospital directly."
        />
        <FAQList
          question="Do you treat children and older adults?"
          answer="Yes. We provide orthopedic care for patients of all ages, from children to older adults."
        />
      </Accordion>
    </div>
  );
}
