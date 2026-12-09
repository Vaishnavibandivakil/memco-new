"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const questions = [
  {
    question: "What is JUTAKU, and what is the concept behind it?",
    answer: "JUTAKU brings together a private Urban Unit and a wider ecosystem of planned shared spaces for work, recreation, creativity, relaxation and connection. The idea is to own your space while having more ways to live beyond it.",
  },
  {
    question: "Where is JUTAKU located, and how is it connected to the rest of Bengaluru?",
    answer: "JUTAKU is on Manipal County Road in Singasandra, South Bengaluru, between Begur Road and Hosa Road. Singasandra and Hosa Road Yellow Line stations are approximately 1.4 km and 1.2 km away respectively. Travel times vary with traffic.",
  },
  {
    question: "What types of urban units are available at JUTAKU?",
    answer: "The project offers Single and Twin Urban Units. A Single Urban Unit is a self-contained private home; a Twin Urban Unit brings together two adjoining, self-contained homes.",
  },
  {
    question: "What is the difference between single and twin urban units?",
    answer: "A Single Urban Unit has its own entrance, kitchen and bathroom. A Twin Urban Unit comprises two adjoining units, each with its own entrance, kitchen and bathroom. Ask the team for the current plans and availability.",
  },
  {
    question: "What does the 100X community living concept mean?",
    answer: "It describes JUTAKU's approach to pairing a private home of about 500 sq. ft. super built-up area with access to more than 50,000 sq. ft. of planned shared lifestyle spaces across the development.",
  },
  {
    question: "What shared lifestyle spaces are available at JUTAKU?",
    answer: "The plans include spaces for fitness and sport, a rooftop pool, landscaped areas, hosting kitchens, creator studios, workspaces and places to gather. Availability and operating arrangements will be confirmed as the project develops.",
  },
  {
    question: "What construction methods, materials and building specifications are used at JUTAKU?",
    answer: "The project plan includes integrated building systems, lift access, fire safety provisions and separate waste sorting. For approved construction specifications, materials and the latest technical details, request the current project documents from the MEMCO Skyline team.",
  },
  {
    question: "Who is behind JUTAKU, and what is MEMCO Associates' experience?",
    answer: "JUTAKU is a MEMCO Skyline project backed by MEMCO Associates. Founded in Bengaluru in 1985, MEMCO works across engineering, infrastructure and technology.",
  },
  {
    question: "What is the starting price of a JUTAKU unit, and what is included in the purchase price?",
    answer: "Prices start from ₹68.5 lakhs*. The exact price and what it includes depend on the unit and current offer. Premium pricing may apply for floor rise, corner units and east-facing units; request an itemised quotation before booking.",
  },
  {
    question: "What taxes and additional charges are involved in purchasing a JUTAKU unit?",
    answer: "Taxes and additional charges depend on the transaction and the selected unit. Ask the MEMCO Skyline team for a current, itemised cost sheet before making a purchase decision.",
  },
  {
    question: "What ownership rights does a buyer receive, and how is the unit registered?",
    answer: "The applicable ownership and registration terms are set out in the project and sale documents. Please review those documents with the MEMCO Skyline team for the unit you are considering.",
  },
  {
    question: "What is the expected construction completion and possession timeline?",
    answer: "Please ask the MEMCO Skyline team for the current construction and possession schedule for your chosen unit. Confirm the dates against the latest project documents before booking.",
  },
  {
    question: "Can owners rent out their JUTAKU units? Are short-term rentals or Airbnb permitted?",
    answer: "Rental rules, including any restrictions on short stays, depend on the governing project documents and community policies. Request the current terms from the MEMCO Skyline team.",
  },
  {
    question: "Which banks offer home loans for JUTAKU, and what is the minimum down payment?",
    answer: "Lender availability, loan eligibility and down payment requirements can change. The MEMCO Skyline team can share current financing contacts; confirm terms directly with your chosen lender.",
  },
  {
    question: "How can I schedule a site visit to the JUTAKU Experience Centre?",
    answer: "Use the Book JUTAKU Experience form to choose a preferred date and time. The team will follow up to confirm your visit.",
  },
] as const;

const questionOrder = [0, 1, 2, 5, 8, 3, 4, 6, 7, 9, 10, 11, 12, 13, 14] as const;
const orderedQuestions = questionOrder.map((index) => questions[index]);

export function Faq() {
  const [expanded, setExpanded] = useState(false);
  const visibleQuestions = expanded ? orderedQuestions : orderedQuestions.slice(0, 5);

  return (
    <section id="faq" className="faq" data-tone="light" aria-labelledby="faq-title">
      <div className="faq-inner">
        <div className="faq-heading">
          <p className="lbl">FAQ / JUTAKU</p>
          <h2 id="faq-title">Questions, answered.</h2>
          <p>Explore the project, its shared spaces and the practical details of choosing a home.</p>
          <button type="button" className="faq-contact" aria-controls="faq-list" aria-expanded={expanded} onClick={() => setExpanded((current) => !current)}>
            {expanded ? "Show less" : "Read more"} <ChevronDown size={17} aria-hidden="true" />
          </button>
        </div>
        <ol id="faq-list" className="faq-list">
          {visibleQuestions.map(({ question, answer }, index) => (
            <li key={question}>
              <details>
                <summary><span className="faq-number">{String(index + 1).padStart(2, "0")}</span><span>{question}</span><span className="faq-toggle" aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
