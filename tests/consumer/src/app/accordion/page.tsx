"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@novix-ui/react";

export default function AccordionPage() {
  const [dark, setDark] = useState(false);
  return (
    <main
      className={dark ? "dark" : "light"}
      style={{
        background: "var(--background)",
        color: "var(--foreground)",
        padding: 24,
        fontFamily: '"Geist Variable", sans-serif',
      }}
    >
      <h1 className="text-xl font-semibold">Accordion keyboard fixture</h1>
      <button
        type="button"
        className="my-4 rounded border border-border p-2"
        aria-pressed={dark}
        onClick={() => setDark((previous) => !previous)}
      >
        Dark mode
      </button>
      <Accordion type="single" collapsible className="w-80 max-w-full">
        <AccordionItem value="shipping">
          <AccordionTrigger>Shipping details</AccordionTrigger>
          <AccordionContent>Delivery takes three working days.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="returns">
          <AccordionTrigger>Return policy</AccordionTrigger>
          <AccordionContent>Returns are accepted within 30 days.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </main>
  );
}
