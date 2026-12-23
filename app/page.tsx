"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, MonitorSmartphone, Code2, Database, Zap, Layers, Activity, GraduationCap, ShoppingBag, Bot, Workflow } from "lucide-react";
import { m } from "framer-motion";
import { SolutionFinder } from "@/components/SolutionFinder";
const DEMO_WHATSAPP = "265993732694";
const demoRequestUrl = (product: string) => {
  const message = [
    "Hello Indelible Technologies,",
    "",
    "I am interested in " + product + " and would like to request a FREE product demonstration.",
    "Please share the available demo options and how I can get started.",
    "",
    "Thank you.",
  ].join("\n");
  return "https://wa.me/" + DEMO_WHATSAPP + "?text=" + encodeURIComponent(message);
};

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden pt-20 pb-12 sm:pt-24 sm:pb-14 lg:pt-24 lg:pb-16">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:48px_48px] opacity-[0.12] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />

        <div className="container mx-auto px-4 md:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div className="max-w-2xl">

              {/* Display Headline */}
              <m.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.12] text-foreground tracking-[-0.02em]"
              >
                Engineering digital products.<br className="hidden sm:inline" />
                <span className="text-secondary font-normal"> Built for real operations.</span>
              </m.h1>

              {/* Supporting Subtitle */}
              <m.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="mt-6 text-lg sm:text-xl font-normal leading-relaxed text-slate-700 dark:text-slate-300 max-w-xl"
              >
                We build proprietary software platforms and deliver custom engineering solutions for businesses, educational institutions, and growing enterprises in Malawi.
              </m.p>

              {/* CTAs */}
              <m.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.15 }}
                className="mt-8 flex flex-col gap-3 sm:flex-row"
              >
                <Link
                  href="/portfolio"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 font-sans text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                >
                  Explore our work <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center rounded-lg border border-border bg-background px-6 py-3.5 font-sans text-sm font-semibold text-foreground transition-colors hover:border-secondary/50 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                >
                  Discuss a project
                </Link>
              </m.div>

            </div>

            {/* Founder & Engineering Workstation Visual */}
            <m.div
              initial={{ opacity: 0, scale: 0.98, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="relative mx-auto w-full max-w-lg lg:max-w-none"
            >
              <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-card shadow-2xl">
                <div className="relative aspect-[4/3] sm:aspect-[5/4] lg:aspect-[4/3] w-full overflow-hidden bg-slate-900">
                  <Image
                    src="/images/engineering-team.jpg"
                    alt="Indelible Technologies Lead Engineer at workstation in Malawi"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                    className="object-cover object-[center_45%] transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </m.div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES STRIP */}
      <section className="border-y border-border bg-muted/30 py-5">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Engineering Capabilities</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-xs text-foreground/80 sm:justify-end">
            <span>[ Custom Web &amp; Software ]</span>
            <span>[ Database Architecture ]</span>
            <span>[ Enterprise Management ]</span>
            <span>[ Digital Product Design ]</span>
            <span>[ AI &amp; Workflow Automation ]</span>
          </div>
        </div>
      </section>

      {/* VISUAL PRODUCT SHOWCASE — inspired by the screenshot-led Cyberpond layout */}
      <section id="products" className="relative border-y border-border bg-slate-50/80 py-16 sm:py-20 dark:bg-slate-900/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-secondary">Made and maintained by Indelible Technologies</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">Real software. Real screens. Built for real work.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">Explore the platforms through screenshots from the products themselves, then open a live product or request a guided demonstration.</p>
          </div>

          <div className="space-y-10">
            <article className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
              <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
                <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-10">
                  <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-secondary">Retail &amp; Commerce</p>
                  <h3 className="font-display text-3xl font-semibold text-foreground">MsikaFlo</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">Sales, stock, credit and shop operations in one place, with offline-first workflows and a connected customer storefront.</p>
                  <ul className="mt-5 grid gap-2 text-sm text-foreground/85 sm:grid-cols-2">
                    {["Point of sale and receipts","Stock control and product finder","Reports and profit tracking","Online shop storefront"].map(x=><li key={x} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"/>{x}</li>)}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a href="https://msikaflo.web.app" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground hover:bg-muted">Visit MsikaFlo <ArrowRight className="h-4 w-4"/></a>
                    <a href={demoRequestUrl("MsikaFlo")} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800">Request a FREE Demo <ArrowRight className="h-4 w-4"/></a>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Your WhatsApp enquiry is prepared for you to review and send. No production login or customer data is shared.</p>
                </div>
                <div className="bg-muted/20 p-3 sm:p-4">
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    {[
                      {src:"/images/Pos.jpg",alt:"MsikaFlo point of sale screen"},
                      {src:"/images/Dashboard.jpg",alt:"MsikaFlo business dashboard"},
                      {src:"/images/Storefront.jpg",alt:"MsikaFlo customer storefront"},
                      {src:"/images/Reports.jpg",alt:"MsikaFlo reports screen"}
                    ].map((im)=><div key={im.src} className="group relative aspect-[9/16] overflow-hidden rounded-xl border border-border/70 bg-background shadow-sm"><Image src={im.src} alt={im.alt} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-contain object-center transition-transform duration-300 group-hover:scale-[1.02]"/></div>)}
                  </div>
                </div>
              </div>
            </article>

            <article className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
              <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
                <div className="order-2 bg-muted/20 p-3 sm:p-4 lg:order-1">
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    {[
                      {src:"/images/tb-overview.jpg",alt:"Teachers Bank financial overview"},
                      {src:"/images/tb-contributions.jpg",alt:"Teachers Bank member contributions"},
                      {src:"/images/tb-loan-config.jpg",alt:"Teachers Bank loan configuration"},
                      {src:"/images/tb-report-full.jpg",alt:"Teachers Bank financial report"}
                    ].map((im)=><div key={im.src} className="group relative aspect-[9/16] overflow-hidden rounded-xl border border-border/70 bg-background shadow-sm"><Image src={im.src} alt={im.alt} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-contain object-center transition-transform duration-300 group-hover:scale-[1.02]"/></div>)}
                  </div>
                </div>
                <div className="order-1 flex flex-col justify-center p-6 sm:p-9 lg:order-2 lg:p-10">
                  <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-secondary">Education Finance</p>
                  <h3 className="font-display text-3xl font-semibold text-foreground">Teachers Bank</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">A financial management platform for member-based groups and institutions, bringing contributions, savings, loans and reporting together.</p>
                  <ul className="mt-5 grid gap-2 text-sm text-foreground/85">
                    {["Member contributions and savings","Loan applications and approvals","Financial reports and reconciliation","Audit trails and role-based access"].map(x=><li key={x} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"/>{x}</li>)}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a href="https://teachers-bank.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground hover:bg-muted">Visit Teachers Bank <ArrowRight className="h-4 w-4"/></a>
                    <a href={demoRequestUrl("Teachers Bank")} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800">Request a FREE Demo <ArrowRight className="h-4 w-4"/></a>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Your WhatsApp enquiry is prepared for you to review and send. Demonstrations are arranged without sharing production accounts or member records.</p>
                </div>
              </div>
            </article>

            <article className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
              <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
                <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-10">
                  <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-secondary">Academic Administration</p>
                  <h3 className="font-display text-3xl font-semibold text-foreground">SecSchoolHub</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">A school platform for student records, staff, continuous assessment, examinations, fees, library services and attendance.</p>
                  <ul className="mt-5 grid gap-2 text-sm text-foreground/85 sm:grid-cols-2">
                    {["Student and staff records","CA, exams and report cards","Fees and bursar ledger","Library and staff timebook"].map(x=><li key={x} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"/>{x}</li>)}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a href="https://secschoolhub.web.app/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground hover:bg-muted">Visit SecSchoolHub <ArrowRight className="h-4 w-4"/></a>
                    <a href={demoRequestUrl("SecSchoolHub")} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800">Request a FREE Demo <ArrowRight className="h-4 w-4"/></a>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Your WhatsApp enquiry is prepared for you to review and send. School demonstrations use a safe walkthrough, not real student or staff records.</p>
                </div>
                <div className="bg-muted/20 p-3 sm:p-4">
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    {[
                      {src:"/images/secschoolhub-dashboard.webp",alt:"SecSchoolHub headteacher dashboard"},
                      {src:"/images/secschoolhub-grading.webp",alt:"SecSchoolHub continuous assessment and examination marks"},
                      {src:"/images/secschoolhub-fees.webp",alt:"SecSchoolHub school fees and bursar ledger"},
                      {src:"/images/secschoolhub-library.webp",alt:"SecSchoolHub library catalogue and loans"},
                      {src:"/images/secschoolhub-timebook.webp",alt:"SecSchoolHub staff timebook and GPS attendance configuration"}
                    ].map((im)=><div key={im.src} className="group relative aspect-[9/16] overflow-hidden rounded-xl border border-border/70 bg-background shadow-sm"><Image src={im.src} alt={im.alt} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-contain object-center transition-transform duration-300 group-hover:scale-[1.02]"/></div>)}
                  </div>
                </div>
              </div>
            </article>

            <article className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
              <div className="grid items-center gap-7 p-5 sm:p-7 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10 lg:p-9">
                <div className="flex flex-col justify-center">
                  <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-secondary">Digital Marketplace</p>
                  <h3 className="font-display text-3xl font-semibold text-foreground">IndeMarket</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">A digital marketplace connecting local merchants, products and customers. Discover products, shop in Malawi Kwacha and grow your business through a multi-vendor marketplace.</p>
                  <ul className="mt-5 grid gap-2 text-sm text-foreground/85">
                    {["Multi-vendor shopping experience","Product categories and discovery","Malawi Kwacha pricing","Dedicated seller onboarding"].map(x=><li key={x} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"/>{x}</li>)}
                  </ul>
                  <div className="mt-7">
                    <a href="https://indemarket.web.app/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground hover:bg-muted">Visit IndeMarket <ArrowRight className="h-4 w-4"/></a>
                  </div>
                </div>
                <div className="flex justify-center rounded-2xl bg-muted/30 p-3 sm:p-5">
                  <div className="relative aspect-[300/520] w-full max-w-[300px] overflow-hidden rounded-[1.4rem] border border-border bg-background shadow-xl">
                    <Image src="/images/indemarket-home.webp" alt="IndeMarket mobile homepage showing the marketplace banner, popular product categories and mobile navigation" fill sizes="(max-width: 1024px) 80vw, 300px" className="object-contain object-center"/>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US / SERVICES OVERVIEW */}
      <section className="relative overflow-hidden bg-slate-900 dark:bg-slate-950 py-14 sm:py-16 lg:py-20 text-white border-y border-slate-800">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-secondary font-semibold mb-2">Engineering Philosophy</p>
              <h2 className="font-display text-3xl md:text-5xl font-semibold mb-6 text-white">
                Why Choose Indelible Technologies?
              </h2>
              <p className="text-base sm:text-lg text-slate-300 mb-8 leading-relaxed font-sans">
                We combine structured engineering, security, and long-term maintainability to build digital products tailored to your operational environment.
              </p>
              
              <ul className="space-y-4">
                {[
                  "Tailored Custom Software & Web Engineering",
                  "Secure Financial Management & Reconciliation Systems",
                  "Affordable, Maintainable Architecture for Organizations",
                  "Direct Local Technical Support & Ongoing Maintenance"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="bg-secondary/20 p-1 rounded-full text-secondary">
                      <CheckCircle2 className="h-4 w-4 text-secondary" />
                    </div>
                    <span className="font-sans text-sm sm:text-base font-medium text-white">{item}</span>
                  </div>
                ))}
              </ul>

              <div className="mt-10">
                <Link href="/about" className="bg-secondary text-white px-6 py-3 rounded-lg font-sans text-sm font-semibold hover:bg-secondary/90 transition-colors inline-flex items-center gap-2">
                  Company Overview <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { title: "Web Engineering", desc: "Production websites & web applications", icon: Code2 },
                { title: "Custom Software", desc: "Bespoke workflow & operating systems", icon: Layers },
                { title: "Data Architecture", desc: "Secure databases & reporting hubs", icon: Database },
                { title: "Technical Advisory", desc: "Digital roadmaps & feasibility planning", icon: Zap },
                { title: "AI & Workflow Automation", desc: "Practical AI features and repeatable business workflows", icon: Bot },
                { title: "API & System Integration", desc: "Connected tools, services and data workflows", icon: Workflow }
              ].map((service, i) => (
                <div key={i} className="bg-white/5 border border-white/10 p-5 rounded-xl hover:bg-white/10 transition-colors">
                  <service.icon className="h-6 w-6 text-secondary mb-3" />
                  <h4 className="font-display font-semibold text-base text-white">{service.title}</h4>
                  <p className="font-sans text-xs text-slate-300 mt-1 leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="border-y border-border bg-muted/30 py-14 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <p className="font-mono text-xs uppercase tracking-wider text-secondary font-semibold mb-2">Delivery Methodology</p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold mb-4 text-foreground">How We Deliver</h2>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">A structured, transparent engineering process from first consultation to post-launch support.</p>
          </div>
          <div className="relative">
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {[
                { step: "01", title: "Consult", desc: "Free initial assessment to clarify operational goals, workflows, and constraints." },
                { step: "02", title: "Architect", desc: "System specifications, technical roadmap, and transparent cost breakdown." },
                { step: "03", title: "Engineer", desc: "Clean development, modern practices, and structured milestone reviews." },
                { step: "04", title: "Deploy", desc: "Environment configuration, data migration, and full user acceptance testing." },
                { step: "05", title: "Support", desc: "Operational maintenance, staff onboarding, and reliable long-term support." },
              ].map((phase, i) => (
                <m.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-xs font-semibold text-secondary bg-secondary/10 px-2.5 py-1 rounded border border-secondary/20">
                      {phase.step}
                    </span>
                    <h3 className="font-display text-lg font-semibold mt-3 mb-2 text-foreground">{phase.title}</h3>
                    <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{phase.desc}</p>
                  </div>
                </m.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SolutionFinder />

      {/* CALL TO ACTION */}
      <section className="relative overflow-hidden py-14 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="rounded-2xl bg-slate-900 dark:bg-slate-950 text-white p-10 md:p-14 text-center border border-slate-800 max-w-4xl mx-auto shadow-xl">
            <p className="font-mono text-xs uppercase tracking-wider text-secondary font-semibold mb-2">Initiate A Project</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4 text-white">
              Ready to Upgrade Your Digital Infrastructure?
            </h2>
            <p className="font-sans text-base sm:text-lg text-slate-300 mb-8 max-w-xl mx-auto leading-relaxed">
              Partner with an engineering team committed to reliable software, transparent timelines, and continuous support.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/pricing" className="bg-secondary hover:bg-secondary/90 text-white px-7 py-3.5 rounded-lg text-sm font-semibold transition-colors shadow-sm">
                Request a Proposal
              </Link>
              <Link href="/contact" className="bg-white/10 hover:bg-white/15 text-white border border-white/20 px-7 py-3.5 rounded-lg text-sm font-semibold transition-colors">
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

