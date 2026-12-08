import type { Faq, Localized } from "@/types/content";

/**
 * General FAQs (services overview and about page). The reference has no FAQ
 * for these pages, so every answer is taken from the reference's own text.
 * [TODO: content from client] Confirm or replace these questions.
 */
export const faqs: Localized<Faq[]> = {
  nl: [
    {
      question: "Wat doet Sideline?",
      answer:
        "We doen vier dingen: software meten en bewaken met CodeGuard, nieuwe apps en webapps bouwen voor een vaste prijs per release, oude software vervangen en uitbreiden, en een vast team ontwikkelaars leveren.",
    },
    {
      question: "Wat kost het?",
      answer:
        "Vaste prijs en vaste datum per release of per meting. Wijzigingen pas na jouw akkoord. Een prijs krijg je zodra de omvang duidelijk is.",
    },
    {
      question: "Waar en door wie wordt onze code bekeken?",
      answer:
        "Door ons vaste team in Islamabad, Pakistan. Wie je code inziet, staat met naam in de opdrachtbevestiging. Wat er met je code en data gebeurt, leggen we per klant vast, ook voor de AVG. Toegang vervalt als het traject klaar is.",
    },
    {
      question: "Bouwen jullie met AI?",
      answer:
        "Ja. We bouwen met AI, en een engineer beoordeelt elke wijziging voordat hij live gaat.",
    },
    {
      question: "Van wie is de code?",
      answer:
        "Je code blijft van jou. Nooit gebruikt om AI te trainen. Wie je code inziet, staat met naam in de afspraak.",
    },
    {
      question: "Hoe beginnen we?",
      answer:
        "Twintig minuten met Paul. Daarna weet je waar je begint en wanneer we kunnen starten.",
    },
  ],
  en: [
    {
      question: "What does Sideline do?",
      answer:
        "We do four things: assess and watch software with CodeGuard, build new apps and web apps for a fixed price per release, replace and extend legacy software, and provide a dedicated team of developers.",
    },
    {
      question: "What does it cost?",
      answer:
        "Fixed price and fixed date per release or per assessment. Changes only after your approval. You get a price once the scope is clear.",
    },
    {
      question: "Where and by whom is our code reviewed?",
      answer:
        "By our dedicated team in Islamabad, Pakistan. Everyone who sees your code is named in the engagement letter. How your code and data are handled is agreed per client, GDPR included. Access ends when the engagement ends.",
    },
    {
      question: "Do you build with AI?",
      answer: "Yes. We build with AI, and an engineer reviews every change before it goes live.",
    },
    {
      question: "Who owns the code?",
      answer:
        "Your code stays yours. Never used to train AI. Whoever views your code is named in the agreement.",
    },
    {
      question: "How do we get started?",
      answer: "Twenty minutes with Paul. Afterwards you know where to start and when we can begin.",
    },
  ],
};
