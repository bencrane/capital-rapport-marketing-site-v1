"use client";

import { motion } from "framer-motion";
import { ArrowRight, CornerRightDown } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden bg-[#F7F6F2] text-[#111418]">
      {/* Navigation */}
      <header className="px-6 py-8 md:px-12 flex items-center justify-between z-10 w-full max-w-7xl mx-auto">
        <div className="font-serif text-2xl font-medium tracking-tight italic">
          Capital Rapport
        </div>
        <div className="hidden sm:block">
          <Link href="#briefing">
            <Button
              variant="outline"
              className="font-sans rounded-none border-b border-[#111418]/20 border-t-0 border-l-0 border-r-0 bg-transparent hover:bg-transparent text-[#111418] shadow-none tracking-wide text-xs uppercase font-semibold transition-colors rounded-none px-0 h-auto pb-1"
            >
              Schedule a Conversation
            </Button>
          </Link>
        </div>
      </header>

      <main className="flex-1 w-full z-10">
        
        {/* 1. Hero Section (Establishing the Firm) */}
        <section className="px-6 md:px-12 py-24 md:py-40 lg:py-48 max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="font-serif text-5xl md:text-7xl lg:text-[6.5rem] leading-[1.03] tracking-tight mb-8 max-w-5xl"
          >
            The best deals never reach a process.
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="max-w-2xl"
          >
            <p className="text-xl md:text-2xl font-sans tracking-wide leading-relaxed text-[#111418]/80 mb-12 font-light">
              We build proprietary deal flow for private equity firms through owner trust. We architect the context where practice owners choose to engage with your expertise, long before a transaction is ever on the table.
            </p>
          </motion.div>
        </section>

        {/* 2. The Sourcing Paradox (Loud & Aggressive) */}
        <section className="bg-[#111418] text-[#F7F6F2] py-32 md:py-48 px-6 md:px-12 mt-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-start">
              
              <div className="lg:col-span-8">
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className="font-serif text-5xl md:text-6xl lg:text-[5.5rem] leading-[1.05] tracking-tight mb-12"
                >
                  Your thesis is proprietary.<br className="hidden md:block"/>
                  Your sourcing isn't.
                </motion.h2>
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className="space-y-8 text-xl md:text-2xl font-sans leading-relaxed text-[#F7F6F2]/80 font-light max-w-2xl"
                >
                  <p>
                    You spent months on a differentiated thesis. Then you handed origination to the same playbook every fund runs.
                  </p>
                  <p>
                    The owner who would transform your fund is not reading your cold email. They never were. You're bidding against funds with the same thesis, the same deck, the same promises. Multiples inflate. Differentiation disappears. You win on price or you lose.
                  </p>
                </motion.div>
              </div>

              {/* Massive Typographic Stats */}
              <div className="lg:col-span-4 flex flex-col gap-16 lg:pt-8">
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <div className="font-serif text-7xl md:text-8xl tracking-tighter mb-4 text-[#F7F6F2]">
                    $400K+
                  </div>
                  <div className="font-sans text-sm tracking-widest uppercase font-semibold text-[#697060] mb-2 border-b border-[#697060]/30 pb-2 inline-block">
                    The Cost
                  </div>
                  <p className="font-sans text-lg font-light text-[#F7F6F2]/70 leading-snug">
                    Annual cost of a single BD professional with tooling. Before a single owner picks up the phone.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <div className="font-serif text-7xl md:text-8xl tracking-tighter mb-4 text-[#F7F6F2]">
                    Only 2%
                  </div>
                  <div className="font-sans text-sm tracking-widest uppercase font-semibold text-[#697060] mb-2 border-b border-[#697060]/30 pb-2 inline-block">
                    The Resistance
                  </div>
                  <p className="font-sans text-lg font-light text-[#F7F6F2]/70 leading-snug">
                    of business owners prefer selling to a financial buyer. The entire market is structurally resistant to PE outreach.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. The Reframe (Quiet & Breathing Room) */}
        <section className="py-48 px-6 md:px-12 flex items-center justify-center text-center">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl italic leading-relaxed text-[#111418]/90">
              "The issue isn't your thesis. It's the context in which owners first encounter you."
            </h2>
          </motion.div>
        </section>

        {/* 4. The Craft (Asymmetric / Resolution) */}
        <section className="px-6 md:px-12 py-24 md:py-32 border-t border-[#111418]/10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            
            {/* The Philosophy */}
            <div>
              <div className="font-sans text-sm tracking-widest uppercase font-semibold text-[#697060] mb-8">
                The Mechanism
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="font-serif text-3xl md:text-4xl leading-snug mb-6 text-[#111418]">
                  Your firm appears as the educator.<br />Owners show up because they want to.
                </h3>
                <p className="text-xl font-sans font-light leading-relaxed text-[#111418]/80 mb-6">
                  Every templated message signals that you see them as inventory, not a person weighing the biggest decision of their career. True origination requires a structural shift.
                </p>
                <p className="text-xl font-sans font-light leading-relaxed text-[#111418]/80">
                  When your managing director walks into the room as the expert, not the buyer, every conversation that follows starts from a different place. The best deals go to firms that already have a relationship. Not the firm with the best deck. The one the owner has actually met.
                </p>
              </motion.div>
              
              <motion.div
                 initial={{ opacity: 0 }}
                 whileInView={{ opacity: 1 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8 }}
                 className="mt-16 p-8 border border-[#111418]/10 bg-white/50"
              >
                <div className="font-serif text-5xl mb-2 text-[#111418]">10–15%</div>
                <div className="font-sans font-medium text-[#111418] mb-2">Enterprise value discount on proprietary vs. brokered deals.</div>
                <div className="font-sans text-sm font-light text-[#111418]/60">On a $5M acquisition, that's $500K–$750K. One deal.</div>
              </motion.div>
            </div>

            {/* The Implied Expertise */}
            <div className="lg:pt-[4.5rem]">
               <motion.ul 
                 className="space-y-12"
                 initial={{ opacity: 0 }}
                 whileInView={{ opacity: 1 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.6 }}
               >
                 <li className="relative pl-8">
                   <span className="absolute left-0 top-0 text-[#697060] font-serif text-2xl leading-none">I.</span>
                   <p className="font-serif text-2xl md:text-3xl leading-snug text-[#111418]/90">
                     How many of the owners your team contacted last quarter actually matched your acquisition criteria?
                   </p>
                 </li>
                 <li className="relative pl-8">
                   <span className="absolute left-0 top-0 text-[#697060] font-serif text-2xl leading-none">II.</span>
                   <p className="font-serif text-2xl md:text-3xl leading-snug text-[#111418]/90">
                     Can you distinguish a founder actively weighing an exit from one whose name has been recycled through three firms' outbound lists?
                   </p>
                 </li>
                 <li className="relative pl-8">
                   <span className="absolute left-0 top-0 text-[#697060] font-serif text-2xl leading-none">III.</span>
                   <p className="font-serif text-2xl md:text-3xl leading-snug text-[#111418]/90">
                     Do you know whether the owners in your pipeline are five years from retirement or five months?
                   </p>
                 </li>
               </motion.ul>
            </div>
          </div>
        </section>

        {/* 5. Carried Interest (Editorial) */}
        <section className="bg-white border-t border-[#111418]/10 py-24 md:py-32 mt-12 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <h2 className="font-sans text-sm tracking-widest uppercase font-semibold text-[#697060] mb-6">
                Carried Interest
              </h2>
              <p className="font-serif italic text-3xl md:text-4xl text-[#111418] max-w-lg leading-snug">
                Ongoing observations on deal origination and owner psychology.
              </p>
            </div>
            <div className="hidden md:flex gap-4">
               {/* Decorative arrows to imply carousel */}
               <div className="w-12 h-12 rounded-full border border-[#111418]/20 flex items-center justify-center text-[#111418]/40">
                 <ArrowRight className="w-5 h-5 rotate-180" />
               </div>
               <div className="w-12 h-12 rounded-full bg-[#111418] flex items-center justify-center text-[#F7F6F2]">
                 <ArrowRight className="w-5 h-5" />
               </div>
            </div>
          </div>

          <div className="w-full relative max-w-[100vw]">
            <div className="flex items-stretch gap-6 md:gap-8 overflow-x-auto snap-x snap-mandatory pb-12 hide-scrollbar">
              {/* Left Spacer to align dynamically with max-w-7xl central column */}
              <div className="shrink-0 w-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] md:w-[max(3rem,calc((100vw-80rem)/2+3rem))]" />
              {[
                { 
                  title: "The Origination Tax: What Brokered Deals Actually Cost Your Fund", 
                  date: "Vol. I",
                  excerpt: "When a practice hits the open market through a broker, the premium isn't just financial. It's a structural disadvantage where the buyer is treated as a commodity parameter rather than a strategic partner. We analyze the hidden drag on multiple expansion when trust has to be negotiated rather than freely given."
                },
                { 
                  title: "Why the Best Practice Owners Never Talk to Brokers", 
                  date: "Vol. II",
                  excerpt: "A founder who has spent three decades building a medical or accounting practice guards their reputation ferociously. The idea of listing their life's work alongside generic assets is viscerally offensive. Here is how the most valuable acquisition targets actually decide it's time to transition, and who they talk to first."
                },
                { 
                  title: "Most PE Firms Can't Tell a Growing Practice from One That Just Takes Cash", 
                  date: "Vol. III",
                  excerpt: "Top-line revenue tells a compelling, simplistic story. But beneath the surface numbers, owner fatigue and deferred capital expenditures often disguise a decaying asset. We look at the qualitative signals that differentiate a practice with enduring momentum from one entering a slow, deliberate liquidation."
                },
                { 
                  title: "The 18-Month Window: Why Owner Trust Compounds and Cold Outreach Doesn't", 
                  date: "Vol. IV",
                  excerpt: "Founders do not wake up on a Tuesday and decide to sell. There is typically an 18 to 24-month horizon where the concept moves from abstract thought to active preparation. Firms that intercept owners within this early window, acting as a resource rather than a buyer, secure exclusive negotiation rights at a significantly higher rate."
                }
              ].map((article, i) => (
                <Link key={i} href="#" className="snap-start shrink-0 w-[85vw] sm:w-[380px] lg:w-[420px] group flex flex-col bg-[#F7F6F2] border border-[#111418]/10 p-8 md:p-10 hover:border-[#111418]/30 transition-colors">
                  <div className="font-sans text-xs tracking-widest uppercase font-semibold text-[#697060] mb-8 pb-4 border-b border-[#111418]/10">
                    {article.date} &mdash; Market Commentary
                  </div>
                  <h3 className="font-serif text-3xl md:text-4xl text-[#111418] mb-6 leading-snug group-hover:text-[#697060] transition-colors">
                    {article.title}
                  </h3>
                  <p className="font-sans text-lg font-light text-[#111418]/70 leading-relaxed mb-12 flex-1">
                    {article.excerpt}
                  </p>
                  <div className="mt-auto flex items-center font-sans text-xs tracking-widest uppercase font-semibold text-[#111418] group-hover:text-[#697060] transition-colors">
                    Read Essay <ArrowRight className="inline-block ml-3 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
              
              {/* Right spacer dynamic padding block */}
              <div className="shrink-0 w-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] md:w-[max(3rem,calc((100vw-80rem)/2+3rem))]" />
            </div>
          </div>
        </section>

        {/* 6. Final CTA */}
        <section id="briefing" className="px-6 py-32 md:py-48 flex flex-col items-center text-center max-w-4xl mx-auto">
          
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-5xl md:text-[5rem] mb-12 tracking-tight leading-tight"
          >
            Let's discuss <br className="hidden md:block"/>
            your thesis.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <a
              href="https://calendly.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex"
            >
              <Button className="font-sans h-14 px-10 rounded-sm bg-[#0B101A] hover:bg-[#0B101A]/90 text-[#F7F6F2] shadow-none text-base font-medium tracking-wide group transition-all">
                Schedule a Conversation
                <ArrowRight className="ml-3 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </a>
          </motion.div>
        </section>
      </main>

      <footer className="py-12 border-t border-[#111418]/10 text-center font-sans text-xs uppercase tracking-widest font-semibold text-[#111418]/40">
        <div className="font-serif text-lg italic text-[#111418]/50 mb-4 capitalize">Capital Rapport</div>
        &copy; {new Date().getFullYear()} All Rights Reserved
      </footer>
    </div>
  );
}
