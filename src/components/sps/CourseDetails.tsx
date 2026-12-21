import { tc } from "@/lib/titleCase";
import { Check } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { CourseDetailsContent } from "@/lib/courses";

export function CourseDetails({ title, details, onAsk }: { title: string; details: CourseDetailsContent; onAsk: () => void }) {
  return (
    <section id="course-details" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-3xl px-5">
        <h2 className="font-display text-3xl md:text-4xl">{tc(title)}: Course Details</h2>
        <Accordion type="multiple" defaultValue={[details[0]?.title ?? ""]} className="mt-8">
          {details.map((d) => (
            <AccordionItem key={d.title} value={d.title}>
              <AccordionTrigger className="text-left text-base font-semibold">{tc(d.title)}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {d.intro && <p className="mb-3">{d.intro}</p>}
                <ul className="space-y-2">
                  {d.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <p className="mt-8 text-muted-foreground">Course fee and next batch dates: ask us and we will share them. Pay in instalments with Tabby or Tamara.</p>
        <button onClick={onAsk} className="mt-4 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90">
          Ask for the Current Fee
        </button>
      </div>
    </section>
  );
}
