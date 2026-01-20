import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQList({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  return (
    <AccordionItem
      value={question}
      className="border-gray-200 border px-4 py-2 rounded-2xl last:border-b"
    >
      <AccordionTrigger className="text-base font-medium hover:no-underline cursor-pointer">
        {question}
      </AccordionTrigger>
      <AccordionContent className="text-muted-foreground">
        {answer}
      </AccordionContent>
    </AccordionItem>
  );
}
