import { ChevronDown } from "lucide-react";
import SplitTextReveal from "./ui/SplitTextReveal";
import { FAQ_ITEMS } from "../data/siteData";

export default function FAQ() {
  return (
    <section
      id="faq"
      className="relative py-28 border-t border-[var(--border-subtle)] bg-transparent"
    >
      <div className="container mx-auto px-6 grid gap-12 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5">
          <SplitTextReveal
            as="h2"
            className="text-3xl sm:text-4xl lg:text-5xl font-normal text-primary"
          >
            Frequently Asked Questions
          </SplitTextReveal>
          <p className="mt-4 text-base text-secondary leading-relaxed">
            Details on our software products, engineering engagements, and regional offices.
          </p>
        </div>

        <div className="lg:col-span-7 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
          {FAQ_ITEMS.map((item, idx) => (
            <details
              key={item.question}
              open={idx === 0}
              className="group py-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left [&::-webkit-details-marker]:hidden">
                <h3 className="text-base sm:text-lg font-medium text-primary group-hover:text-[var(--accent)] transition-colors">
                  {item.question}
                </h3>
                <ChevronDown
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-secondary transition-transform duration-200 group-open:rotate-180 group-open:text-primary"
                />
              </summary>
              <div className="pt-3 pr-8 text-sm sm:text-base text-secondary leading-relaxed">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
