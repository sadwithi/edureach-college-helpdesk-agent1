import { useState } from "react";
import admissions from "../../data/admissions.json";

export default function AdmissionsSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="section" id="admissions">
      <div className="container admit-grid">
        <div>
          <h2>Seamless Admission Process</h2>
          <ol className="steps">
            {admissions.steps.map((step, index) => (
              <li key={step.title}>
                <span>{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="faq-panel" id="faqs">
          <h3>Frequently Asked Questions</h3>
          {admissions.faqs.map((faq, index) => {
            const open = openIndex === index;
            return (
              <div key={faq.question} className={open ? "faq open" : "faq"}>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : index)}
                >
                  {faq.question}
                  <span className="material-symbols-outlined" aria-hidden="true">expand_more</span>
                </button>
                {open && <p>{faq.answer}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
