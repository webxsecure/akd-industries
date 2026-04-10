import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

function FAQ() {
  const faqs = [
    {
      q: "What types of shot blasting machines do you offer?",
      a: "We offer portable, cabinet, tumblast, hanger type, table type, and blast room systems.",
    },
    {
      q: "Do you provide customized machines?",
      a: "Yes, we design machines based on your specific industrial requirements.",
    },
    {
      q: "What industries use your machines?",
      a: "Automotive, construction, aerospace, foundry, and manufacturing industries.",
    },
    {
      q: "Do you provide installation services?",
      a: "Yes, we offer complete installation and training support.",
    },
    {
      q: "How can I get a price quote?",
      a: "You can contact us directly or fill out a quote request form on our website.",
    },
    {
      q: "Are your machines durable?",
      a: "Yes, our machines are built using high-quality materials for long-lasting performance.",
    },
  ];

  const [open, setOpen] = useState(null);

  return (
    <section className="py-20 px-6 bg-slate-50">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold text-slate-900">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="max-w-4xl mx-auto space-y-4">
        {faqs.map((item, i) => (
          <div key={i} className="border border-gray-300 rounded-xl bg-white">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex justify-between items-center p-5 text-left"
            >
              <span className="font-semibold text-slate-800">{item.q}</span>
              <ChevronDown
                className={`transition ${open === i ? "rotate-180" : ""}`}
              />
            </button>

            {open === i && (
              <p className="px-5 pb-5 text-slate-600 text-sm">{item.a}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;