"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const questions = [
  {
    question: "What is JUTAKU, and what is the concept behind it?",
    answer: "JUTAKU means ‘house’ or ‘residence’ in Japanese. It is a community-focused urban living development by MEMCO Skyline in Bengaluru. JUTAKU brings together a private Urban Unit and a wider ecosystem of planned shared spaces for work, recreation, creativity, relaxation and connection. The concept is to own your private space while enjoying more ways to live beyond it.",
  },
  {
    question: "Where is JUTAKU located, and how is it connected to the rest of Bengaluru?",
    answer: "JUTAKU is located on Manipal County Road in Singasandra, South Bengaluru. It is near HSR Layout, Koramangala, Hosur Road, Electronic City, NICE Road and Outer Ring Road. Singasandra Yellow Line station is approximately 1 km away.",
  },
  {
    question: "What types of urban units are available at JUTAKU?",
    answer: "The project offers Single and Twin Urban Units. A Single Urban Unit is a self-contained private home, while a Twin Urban Unit brings together two adjoining, self-contained homes.",
  },
  {
    question: "What is the difference between single and twin urban units?",
    answer: "Single Units are suited to individuals, while Twin Units combine two homes and are suited to larger households.",
  },
  {
    question: "What does the 100X community living concept mean?",
    answer: "The 100X Community Living concept at JUTAKU represents a way of living that goes beyond owning a residential unit. It brings together private living spaces and shared lifestyle experiences, with opportunities to work, play, relax, socialise, stay active and connect with a like-minded community.",
  },
  {
    question: "What shared lifestyle spaces are available at JUTAKU?",
    answer: "Shared spaces include pickleball courts, turfs, squash courts, a rooftop swimming pool, multiple mini theatres, a dance room, a jamming room, a community kitchen, a hosting kitchen, pet zones, co-working space, a basketball court and large green areas.",
  },
  {
    question: "What construction methods, materials and building specifications are used at JUTAKU?",
    answer: "Specifications include Mivan construction, Fe 500 TMT steel reinforcement, SPC flooring, teakwood door frames, uPVC windows and high-speed Mitsubishi lifts.",
  },
  {
    question: "Who is behind JUTAKU, and what is MEMCO Associates' experience?",
    answer: "MEMCO Skyline is part of the MEMCO group. MEMCO Associates Private Limited is a Bengaluru-based engineering, marketing and project-management company founded in 1985. It operates across sectors including rolling stock, defence, space, semiconductors and real estate.",
  },
  {
    question: "What is the starting price of a JUTAKU unit, and what is included in the purchase price?",
    answer: "Prices start at ₹68.5 lakhs*. The exact price and inclusions depend on the unit and current offer. Premium pricing may apply for floor rise, corner units and east-facing units.",
  },
  {
    question: "What taxes and additional charges are involved in purchasing a JUTAKU unit?",
    answer: "GST, stamp duty, registration charges, sinking fund and maintenance deposit apply at prevailing rates.",
  },
  {
    question: "What ownership rights does a buyer receive, and how is the unit registered?",
    answer: "Buyers receive a registered sale deed confirming their ownership rights.",
  },
  {
    question: "What is the expected construction completion and possession timeline?",
    answer: "Possession is scheduled for May 31, 2029.",
  },
  {
    question: "Can owners rent out their JUTAKU units? Are short-term rentals or Airbnb permitted?",
    answer: "Owners can rent out their units. Short-term rentals and Airbnb stays are subject to society bylaws.",
  },
  {
    question: "Which banks offer home loans for JUTAKU, and what is the minimum down payment?",
    answer: "Major banks offering home loans include ICICI Bank, SBI, Canara Bank and Can Fin Homes. The minimum down payment depends on the lender and the buyer's eligibility.",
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
