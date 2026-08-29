import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function ProductFAQ({ faqs }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="card divide-y divide-border-subtle overflow-hidden">
      {faqs.map((faq, i) => (
        <div key={i}>
          <button
            onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
            className="w-full flex items-center justify-between gap-4 px-4 py-3.5 text-left"
          >
            <span className="text-sm font-medium text-text">{faq.q}</span>
            <ChevronDown size={16} className={`text-text-muted shrink-0 transition-transform ${openIndex === i ? "rotate-180" : ""}`} />
          </button>
          {openIndex === i && <p className="px-4 pb-4 text-sm text-text-muted leading-relaxed">{faq.a}</p>}
        </div>
      ))}
    </div>
  );
}
