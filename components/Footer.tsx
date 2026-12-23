import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t border-slate-800 bg-slate-900 dark:bg-slate-950 pt-14 pb-8 text-white sm:pt-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          
          {/* Company Info */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3 group">
              <Image
                src="/logo.png"
                alt="Indelible Technologies Logo"
                width={52}
                height={52}
                className="rounded-full object-cover transition-transform group-hover:scale-105"
              />
              <div className="flex flex-col">
                <span className="font-display text-lg font-bold text-white tracking-tight leading-none">
                  Indelible Technologies
                </span>
                <span className="font-mono text-[11px] font-medium text-secondary tracking-wider mt-1">
                  Innovate. Build. Empower.
                </span>
              </div>
            </Link>
            <p className="text-primary-foreground/80 text-sm mt-2 leading-relaxed">
              Digital Transformation & Innovation Partner. Developing affordable, secure, innovative and practical digital solutions for businesses and communities.
            </p>
            <div className="mt-3 flex flex-wrap gap-3 text-sm">
              <Link href="/portfolio" className="inline-flex items-center gap-1.5 rounded-full border border-primary-foreground/20 px-3 py-2 font-medium transition-colors hover:border-accent hover:text-accent">Explore our work <ArrowUpRight className="h-3.5 w-3.5" /></Link>
              <a href="https://msikaflo.web.app" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-primary-foreground/20 px-3 py-2 font-medium transition-colors hover:border-accent hover:text-accent">Visit MsikaFlo Storefront <ArrowUpRight className="h-3.5 w-3.5" /></a>
              <a href="https://indemarket.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-primary-foreground/20 px-3 py-2 font-medium transition-colors hover:border-accent hover:text-accent">Visit IndeMarket <ArrowUpRight className="h-3.5 w-3.5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-semibold text-base text-white">Quick Links</h4>
            <ul className="flex flex-col gap-2 text-primary-foreground/80 text-sm">
              <li><Link href="/about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-accent transition-colors">Our Services</Link></li>
              <li><Link href="/portfolio" className="hover:text-accent transition-colors">Portfolio & Case Studies</Link></li>
              <li><Link href="/pricing" className="hover:text-accent transition-colors">Pricing & Quotes</Link></li>
              <li><Link href="/faq" className="hover:text-accent transition-colors">FAQs</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Solutions */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-semibold text-base text-white">Our Ecosystem</h4>
            <ul className="flex flex-col gap-2 text-primary-foreground/80 text-sm">
              <li><Link href="/solutions#teachersbank" className="hover:text-accent transition-colors">Teachers Bank</Link></li>
              <li><Link href="/solutions#msikaflo" className="hover:text-accent transition-colors">MsikaFlo</Link></li>
              <li><Link href="/solutions#secschoolhub" className="hover:text-accent transition-colors">SecSchoolHub</Link></li>
              <li><Link href="/solutions#indemarket" className="hover:text-accent transition-colors">IndeMarket</Link></li>

            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-semibold text-base text-white">Get In Touch</h4>
            <ul className="flex flex-col gap-3 text-primary-foreground/80 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-accent shrink-0" />
                <span>Mangochi, Malawi</span>
              </li>
              <li>
                <a href="https://wa.me/265993732694" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-accent transition-colors">
                  <FaWhatsapp className="w-4 h-4 text-accent shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </li>
              <li>
                <a href="tel:+265885892269" className="flex items-center gap-3 hover:text-accent transition-colors">
                  <Phone className="w-4 h-4 text-accent shrink-0" />
                  <span>Call</span>
                </a>
              </li>
              <li>
                <a href="mailto:indelibletechnologiesmw@gmail.com" className="flex items-center gap-3 hover:text-accent transition-colors">
                  <Mail className="w-4 h-4 text-accent shrink-0" />
                  <span>Email</span>
                </a>
              </li>
            </ul>
            <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-4">
              <h5 className="mb-2 text-sm font-semibold text-primary-foreground">Have a project in mind?</h5>
              <p className="mb-3 text-xs leading-5 text-primary-foreground/70">Tell us what you need. We can discuss the scope, suitable solution and next steps directly.</p>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90">
                Start an enquiry <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-center text-xs text-primary-foreground/60 md:flex-row md:text-left">
          <p className="font-mono text-xs text-primary-foreground/70">&copy; {currentYear} Indelible Technologies. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/faq" className="hover:text-white transition-colors">FAQs</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
