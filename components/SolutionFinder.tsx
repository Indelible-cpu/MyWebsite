"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, MessageCircle, Store, GraduationCap, Users, ShoppingBag, Code2 } from "lucide-react";

const solutions = [
  { value: "MsikaFlo", label: "MsikaFlo", detail: "Retail sales, stock control and shop operations", icon: Store },
  { value: "Teachers Bank", label: "Teachers Bank", detail: "Member contributions, savings, loans and financial reports", icon: Users },
  { value: "SecSchoolHub", label: "SecSchoolHub", detail: "School records, grading, fees and academic administration", icon: GraduationCap },
  { value: "IndeMarket", label: "IndeMarket", detail: "Online product listings, vendors and customer orders", icon: ShoppingBag },
  { value: "Custom website or software", label: "A custom project", detail: "A website, web application or workflow built around your needs", icon: Code2 },
];

const customerTypes = ["Small business / shop", "School / education institution", "Cooperative / member organisation", "Online seller / vendor", "Other organisation"];

export function SolutionFinder() {
  const [solution, setSolution] = useState("MsikaFlo");
  const [customer, setCustomer] = useState(customerTypes[0]);
  const [goal, setGoal] = useState("Request a product demonstration");

  const selected = solutions.find((item) => item.value === solution) ?? solutions[0];
  const whatsappUrl = useMemo(() => {
    const message = [
      "Hello Indelible Technologies,",
      "",
      "I would like to enquire about: " + solution,
      "My organisation: " + customer,
      "Enquiry: " + goal,
      "",
      "Please share the next steps, relevant features and pricing information.",
    ].join("\n");
    return "https://wa.me/265993732694?text=" + encodeURIComponent(message);
  }, [solution, customer, goal]);

  return (
    <section className="border-y border-border bg-muted/30 py-14 sm:py-16 lg:py-20" aria-labelledby="solution-finder-title">
      <div className="container mx-auto grid max-w-6xl items-center gap-10 px-4 md:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div>
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-secondary">Find your starting point</p>
          <h2 id="solution-finder-title" className="mb-4 font-display text-3xl font-semibold text-foreground sm:text-4xl">
            Tell us what you want to improve.
          </h2>
          <p className="mb-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Choose a product or describe a custom project. We’ll use your selections to prepare a WhatsApp enquiry, so the conversation starts with the right context.
          </p>
          <div className="space-y-3">
            {solutions.slice(0, 4).map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setSolution(item.value)}
                  aria-pressed={solution === item.value}
                  className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${solution === item.value ? "border-secondary bg-secondary/5" : "border-border bg-background hover:border-secondary/40"}`}
                >
                  <span className="mt-0.5 rounded-lg bg-muted p-2 text-secondary"><Icon className="h-4 w-4" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-foreground">{item.label}</span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">{item.detail}</span>
                  </span>
                  <span className={`mt-1 h-4 w-4 shrink-0 rounded-full border ${solution === item.value ? "border-[5px] border-secondary" : "border-muted-foreground/40"}`} />
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setSolution("Custom website or software")}
            aria-pressed={solution === "Custom website or software"}
            className={`mt-3 inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors ${solution === "Custom website or software" ? "border-secondary bg-secondary/10 text-secondary" : "border-border text-foreground hover:border-secondary/50"}`}
          >
            <Code2 className="h-4 w-4" /> Custom website or software
          </button>
        </div>

        <div className="rounded-2xl border border-border bg-background p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex items-center gap-3 border-b border-border pb-5">
            <span className="rounded-xl bg-secondary/10 p-3 text-secondary"><selected.icon className="h-6 w-6" /></span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-secondary">Your enquiry</p>
              <h3 className="font-display text-xl font-semibold text-foreground">{selected.label}</h3>
              <p className="text-sm text-muted-foreground">{selected.detail}</p>
            </div>
          </div>

          <label htmlFor="enquiry-customer" className="mb-2 block text-sm font-semibold text-foreground">What best describes you?</label>
          <select
            id="enquiry-customer"
            value={customer}
            onChange={(event) => setCustomer(event.target.value)}
            className="mb-5 w-full rounded-lg border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-secondary"
          >
            {customerTypes.map((type) => <option key={type} value={type}>{type}</option>)}
          </select>

          <label htmlFor="enquiry-goal" className="mb-2 block text-sm font-semibold text-foreground">What would you like to do?</label>
          <select
            id="enquiry-goal"
            value={goal}
            onChange={(event) => setGoal(event.target.value)}
            className="mb-6 w-full rounded-lg border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-secondary"
          >
            <option>Request a product demonstration</option>
            <option>Get pricing and a quotation</option>
            <option>Discuss implementation and setup</option>
            <option>Discuss a partnership</option>
            <option>Discuss a custom project</option>
          </select>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#168A4A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#11743E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#168A4A]"
          >
            <MessageCircle className="h-4 w-4" /> Continue on WhatsApp <ArrowUpRight className="h-4 w-4" />
          </a>
          <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
            Your selections are added to a message for you to review and send. No enquiry is sent automatically.
          </p>
        </div>
      </div>
    </section>
  );
}
