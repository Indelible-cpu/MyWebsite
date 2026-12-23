"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, ArrowUpRight } from "lucide-react";
import { m } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa6";

const WHATSAPP_NUMBER = "265993732694";

export default function Contact() {
  const [inquiryType, setInquiryType] = useState("General Inquiry");
  const [prepared, setPrepared] = useState(false);

  useEffect(() => {
    const requestedSubject = new URLSearchParams(window.location.search).get("subject");
    if (requestedSubject?.trim()) setInquiryType(requestedSubject.trim().slice(0, 160));
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const firstName = String(formData.get("firstName") ?? "").trim();
    const lastName = String(formData.get("lastName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const whatsappMessage = [
      "Hello Indelible Technologies,",
      "",
      "Name: " + [firstName, lastName].filter(Boolean).join(" "),
      "Email: " + email,
      "Enquiry: " + inquiryType,
      "",
      "Message:",
      message,
    ].join("\n");

    const whatsappUrl = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(whatsappMessage);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setPrepared(true);
  };

  return (
    <>
      <section className="bg-muted/30 pt-28 pb-10 sm:pt-32 sm:pb-12">
        <div className="container mx-auto px-4 text-center">
          <m.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="mb-5 text-4xl font-bold tracking-tight sm:text-5xl">
            Get In Touch
          </m.h1>
          <m.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="mb-8 text-lg text-muted-foreground">
            Reach out with a question, quote request or collaboration idea. We’ll get back to you as soon as we can.
          </m.p>
        </div>
      </section>

      <section className="py-12 sm:py-14 lg:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <m.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <h2 className="mb-8 text-3xl font-bold">Contact Information</h2>
              <div className="mb-12 space-y-8">
                <div className="flex items-start gap-4">
                  <div className="mt-1 rounded-xl bg-secondary/10 p-3 text-secondary"><MapPin className="h-6 w-6" /></div>
                  <div><h4 className="mb-1 text-lg font-bold">Head Office</h4><p className="text-muted-foreground">Mangochi, Malawi</p></div>
                </div>
                <a href="https://wa.me/265993732694" target="_blank" rel="noopener noreferrer" className="group flex cursor-pointer items-start gap-4">
                  <div className="mt-1 rounded-xl bg-green-500/10 p-3 text-green-600 transition-colors group-hover:bg-green-500/20"><FaWhatsapp className="h-6 w-6" /></div>
                  <div><h4 className="mb-1 text-lg font-bold transition-colors group-hover:text-green-600">WhatsApp</h4><p className="text-sm text-muted-foreground transition-colors group-hover:text-green-600">Chat with us on WhatsApp</p></div>
                </a>
                <a href="tel:+265885892269" className="group flex cursor-pointer items-start gap-4">
                  <div className="mt-1 rounded-xl bg-accent/10 p-3 text-accent transition-colors group-hover:bg-accent/20"><Phone className="h-6 w-6" /></div>
                  <div><h4 className="mb-1 text-lg font-bold transition-colors group-hover:text-accent">Phone / Calls</h4><p className="text-sm text-muted-foreground transition-colors group-hover:text-accent">Tap to call us directly</p></div>
                </a>
                <a href="mailto:indelibletechnologiesmw@gmail.com" className="group flex cursor-pointer items-start gap-4">
                  <div className="mt-1 rounded-xl bg-blue-500/10 p-3 text-blue-500 transition-colors group-hover:bg-blue-500/20"><Mail className="h-6 w-6" /></div>
                  <div><h4 className="mb-1 text-lg font-bold transition-colors group-hover:text-blue-500">Email</h4><p className="text-muted-foreground transition-colors group-hover:text-blue-500">indelibletechnologiesmw@gmail.com</p></div>
                </a>
                <div className="flex items-start gap-4">
                  <div className="mt-1 rounded-xl bg-emerald-500/10 p-3 text-emerald-500"><Clock className="h-6 w-6" /></div>
                  <div><h4 className="mb-1 text-lg font-bold">Business Hours</h4><p className="text-muted-foreground">Monday - Friday: 8:00 AM - 5:00 PM<br />Saturday & Sunday: Closed</p></div>
                </div>
                <div>
                  <h4 className="mb-4 text-lg font-bold">Explore our work</h4>
                  <div className="flex flex-wrap gap-3">
                    <Link href="/portfolio" className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-3 text-sm font-semibold transition-colors hover:border-secondary/50 hover:text-secondary">Portfolio <ArrowUpRight className="h-4 w-4" /></Link>
                    <a href="https://msikaflo.web.app" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-3 text-sm font-semibold transition-colors hover:border-secondary/50 hover:text-secondary">MsikaFlo Storefront <ArrowUpRight className="h-4 w-4" /></a>
                  </div>
                </div>
              </div>
            </m.div>

            <m.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} id="quote">
              <div className="glass rounded-3xl border border-border p-8 shadow-xl md:p-10">
                <div className="mb-6 flex items-center gap-2">
                  <Send className="h-6 w-6 text-accent" />
                  <h2 className="text-2xl font-bold">Send us a message</h2>
                </div>
                {prepared ? (
                  <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-6 text-center text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-emerald-500" />
                    <h3 className="mb-3 text-xl font-bold">Your message is ready</h3>
                    <p className="leading-relaxed">WhatsApp should have opened with your enquiry. Review the message there and press Send to deliver it to Indelible Technologies.</p>
                    <button type="button" onClick={() => setPrepared(false)} className="mt-6 font-semibold underline">Prepare another message</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label htmlFor="firstName" className="text-sm font-medium">First Name</label>
                        <input name="firstName" required id="firstName" type="text" autoComplete="given-name" maxLength={59} className="w-full rounded-lg border border-border bg-background px-4 py-3 transition-all focus:outline-none focus:ring-2 focus:ring-secondary" placeholder="John" />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="lastName" className="text-sm font-medium">Last Name</label>
                        <input name="lastName" required id="lastName" type="text" autoComplete="family-name" maxLength={60} className="w-full rounded-lg border border-border bg-background px-4 py-3 transition-all focus:outline-none focus:ring-2 focus:ring-secondary" placeholder="Doe" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                      <input name="email" required id="email" type="email" autoComplete="email" maxLength={254} className="w-full rounded-lg border border-border bg-background px-4 py-3 transition-all focus:outline-none focus:ring-2 focus:ring-secondary" placeholder="you@example.com" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="inquiryType" className="text-sm font-medium">Inquiry Type</label>
                      <select name="inquiryType" id="inquiryType" value={inquiryType} onChange={(event) => setInquiryType(event.target.value)} className="w-full rounded-lg border border-border bg-background px-4 py-3 transition-all focus:outline-none focus:ring-2 focus:ring-secondary">
                        {![ "General Inquiry", "Website Development Quote", "Software System Demo", "Teachers Bank Implementation", "MsikaFlo Setup", "SecSchoolHub Implementation", "IndeMarket Setup / Partnership" ].includes(inquiryType) && <option value={inquiryType}>{inquiryType}</option>}
                        <option>General Inquiry</option>
                        <option>Website Development Quote</option>
                        <option>Software System Demo</option>
                        <option>Teachers Bank Implementation</option>
                        <option>MsikaFlo Setup</option>
                        <option>SecSchoolHub Implementation</option>
                        <option>IndeMarket Setup / Partnership</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium">Message</label>
                      <textarea name="message" required id="message" rows={5} maxLength={10000} className="w-full rounded-lg border border-border bg-background px-4 py-3 transition-all focus:outline-none focus:ring-2 focus:ring-secondary" placeholder="Tell us about your project..." />
                    </div>
                    <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-4 font-bold text-primary-foreground transition-all hover:bg-secondary">
                      Prepare WhatsApp Message <Send className="h-4 w-4" />
                    </button>
                    <p className="text-center text-xs leading-relaxed text-muted-foreground">Your message is not sent automatically. WhatsApp opens so you can review and send it yourself.</p>
                  </form>
                )}
              </div>
            </m.div>
          </div>
        </div>
      </section>
    </>
  );
}
