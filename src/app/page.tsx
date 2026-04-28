"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronDown, AlertCircle, ArrowRight, Users } from "lucide-react";
import Card from "@/components/Card";
import { useEffect, useState } from "react";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <StatsBar />
      <div className="max-w-7xl mx-auto px-6 py-24 w-full flex flex-col gap-32">
        <ContagionExplainer />
        <PersonaCards />
      </div>
      <Footer />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center -mt-16 pt-16 overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-background/80" />
      
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto">
        <motion.h1 
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.5, duration: 0.8 }} // Wait for curtain
        >
          See where help is needed.
        </motion.h1>
        
        <motion.div 
          className="h-px bg-primary w-32 my-6"
          initial={{ width: 0 }}
          animate={{ width: 128 }}
          transition={{ delay: 3.8, duration: 0.8 }}
        />
        
        <motion.p 
          className="text-primary font-serif text-2xl md:text-3xl mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.0, duration: 0.8 }}
        >
          Before it's too late.
        </motion.p>
        
        <motion.p 
          className="font-sans text-text-muted text-sm md:text-base max-w-2xl mb-12 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.2, duration: 0.8 }}
        >
          CASCAID tracks how unmet community needs cascade into larger crises — and connects the right volunteers before it happens.
        </motion.p>
        
        <motion.div 
          className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4.4, duration: 0.8 }}
        >
          <Link href="/map" className="px-8 py-4 bg-primary text-background font-medium rounded hover:bg-primary/90 transition-colors w-full sm:w-auto text-center border border-primary relative overflow-hidden group">
            <span className="relative z-10">View Live Map</span>
            <div className="absolute inset-0 border border-background/20 scale-105 group-hover:scale-100 transition-transform" />
          </Link>
          <Link href="/report" className="px-8 py-4 bg-transparent text-primary font-medium rounded border border-primary hover:bg-primary/10 transition-colors w-full sm:w-auto text-center">
            Report a Need
          </Link>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 5, duration: 2, repeat: Infinity }}
      >
        <ChevronDown size={32} strokeWidth={1} />
      </motion.div>
    </section>
  );
}

function StatsBar() {
  return (
    <div className="w-full bg-surface border-y border-border py-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-primary/20">
        <StatItem label="Needs Tracked" value={847} />
        <StatItem label="Cascades Prevented" value={23} />
        <StatItem label="Volunteers Active" value={142} />
        <StatItem label="Dead Zones Detected" value={6} />
      </div>
    </div>
  );
}

function StatItem({ label, value }: { label: string; value: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="flex flex-col items-center text-center px-4">
      <span className="font-mono text-3xl md:text-4xl text-primary font-light mb-2">{count}</span>
      <span className="font-sans text-xs md:text-sm text-text-muted uppercase tracking-wider">{label}</span>
    </div>
  );
}

function ContagionExplainer() {
  return (
    <section className="flex flex-col items-center">
      <h2 className="font-display text-4xl mb-16 text-center">Why one unmet need is never just one</h2>
      
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 w-full max-w-4xl">
        <CascadeNode title="Food Shortage" color="border-danger text-danger" delay={0} />
        <CascadeArrow label="18 days" delay={0.5} />
        <CascadeNode title="Health Decline" color="border-warning text-warning" delay={1} />
        <CascadeArrow label="30 days" delay={1.5} />
        <CascadeNode title="School Dropout" color="border-muted text-muted" delay={2} />
      </div>
      
      <p className="mt-16 text-center max-w-2xl text-text-muted font-sans text-sm md:text-base leading-relaxed">
        Needs do not exist in isolation. A delay in food distribution predictably triggers medical emergencies within weeks. By tracking these patterns, CASCAID predicts and breaks the chain before it worsens.
      </p>
    </section>
  );
}

function CascadeNode({ title, color, delay }: { title: string, color: string, delay: number }) {
  return (
    <motion.div 
      className={`glass-card border-l-4 ${color} px-6 py-4 flex-1 text-center w-full md:w-auto`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
    >
      <span className="font-medium font-sans">{title}</span>
    </motion.div>
  );
}

function CascadeArrow({ label, delay }: { label: string, delay: number }) {
  return (
    <motion.div 
      className="flex flex-col items-center text-primary"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.4, delay }}
    >
      <span className="font-mono text-xs mb-2 opacity-80">{label}</span>
      <ArrowRight className="hidden md:block" />
      <ChevronDown className="md:hidden" />
    </motion.div>
  );
}

function PersonaCards() {
  return (
    <section className="flex flex-col gap-12">
      <div className="grid md:grid-cols-3 gap-6">
        <PersonaCard 
          title="I represent an NGO"
          desc="Upload your field data, instantly digitize surveys, and see a cross-organization view of where you overlap with others."
          link="/coordinator"
          linkText="Go to NGO Panel"
        />
        <PersonaCard 
          title="I am a Volunteer"
          desc="Register your skills and neighborhood. Get matched with highly targeted, urgent tasks that prevent larger crises."
          link="/volunteer"
          linkText="Find a Task"
        />
        <PersonaCard 
          title="I am a Community Member"
          desc="Report a need anonymously with just a photo or voice note. Help your community get the attention it requires."
          link="/report"
          linkText="Report Need"
        />
      </div>
      
      <Card className="border-danger/30 bg-danger/5 flex items-center justify-between p-4 cursor-pointer group">
        <div className="flex items-center gap-4">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-danger opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-danger"></span>
          </span>
          <p className="font-sans text-sm md:text-base">
            <span className="font-bold text-danger mr-2">LIVE</span> 
            Food shortage in River Basin Area predicted to trigger medical surge in 18 days. <span className="font-medium text-text">3 volunteers needed.</span>
          </p>
        </div>
        <ChevronDown className="text-muted group-hover:text-primary transition-colors" />
      </Card>
    </section>
  );
}

function PersonaCard({ title, desc, link, linkText }: { title: string, desc: string, link: string, linkText: string }) {
  return (
    <Card className="flex flex-col h-full group relative overflow-hidden">
      <div className="absolute -right-8 -bottom-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
        <Users size={120} />
      </div>
      <h3 className="font-serif text-2xl mb-4 text-text group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-text-muted text-sm font-sans flex-grow mb-8 leading-relaxed">{desc}</p>
      <Link href={link} className="flex items-center gap-2 text-primary text-sm font-medium hover:underline w-fit">
        {linkText} <ArrowRight size={16} />
      </Link>
    </Card>
  );
}

function Footer() {
  return (
    <footer className="w-full bg-black border-t border-primary/20 py-12 mt-24">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col">
          <span className="font-display font-bold text-2xl text-text tracking-wider">CASCAID</span>
          <span className="font-serif italic text-sm text-text-muted mt-1">Need spreads. So should help.</span>
        </div>
        
        <div className="flex gap-8 text-sm text-text-muted">
          <Link href="/about" className="hover:text-primary transition-colors">About</Link>
          <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
          <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
        </div>
        
        <div className="text-xs text-text-muted font-mono">
          Built for those who act before the crisis
        </div>
      </div>
    </footer>
  );
}
