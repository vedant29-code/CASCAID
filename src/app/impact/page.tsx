"use client";

import { motion } from "framer-motion";
import Card from "@/components/Card";
import { ShieldCheck, HeartPulse, CheckCircle2, Apple, Heart, Home, GraduationCap } from "lucide-react";

export default function ImpactPage() {
  return (
    <div className="relative min-h-[calc(100vh-64px)] flex flex-col items-center p-4 py-12">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1593113544331-509425b01859?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center fixed" />
      <div className="absolute inset-0 bg-background/90 fixed" />
      
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Ticker */}
        <div className="w-full bg-black/50 border-y border-primary/20 py-2 overflow-hidden flex whitespace-nowrap">
          <motion.div 
            className="flex gap-8 text-xs font-mono text-primary"
            animate={{ x: [0, -1000] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          >
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i} className="flex gap-8">
                <span>Food need resolved — Temple Road [4 min ago] ·</span>
                <span>Medical aid deployed — River Basin [12 min ago] ·</span>
                <span>Shelter constructed — North Varanpur [38 min ago] ·</span>
                <span>Volunteer matched — Industrial Colony [1 hr ago] ·</span>
              </span>
            ))}
          </motion.div>
        </div>

        {/* Hero Text */}
        <div className="text-center px-4 max-w-4xl mx-auto">
          <h1 className="font-display text-5xl md:text-7xl font-bold text-text leading-tight">
            Every resolved need.<br/>
            <span className="text-primary">Every volunteer.</span><br/>
            Every chain we broke.
          </h1>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ImpactCard 
            icon={<Apple />}
            title="Food Distribution"
            timeline="Reported → Resolved in 4 hours"
            volunteer="Ananya Gupta"
            task="Delivered 50 dry ration kits"
            prevented="Health Decline Cascade"
            before="50 families without food for 2 days"
            after="Nutrition secured for 1 week"
          />
          <ImpactCard 
            icon={<HeartPulse />}
            title="Emergency Medical Camp"
            timeline="Reported → Resolved in 2 days"
            volunteer="Dr. Aarav Patel & Team"
            task="Treated 120 patients"
            prevented="Widespread Outbreak"
            before="High fever reported in 15 households"
            after="Zero new cases reported in 48 hours"
          />
          <ImpactCard 
            icon={<GraduationCap />}
            title="Temporary Learning Center"
            timeline="Reported → Resolved in 5 days"
            volunteer="Priya Sharma"
            task="Set up shifts for 40 children"
            prevented="Child Labor Risk Cascade"
            before="School closed due to flooding"
            after="Education resumed safely"
          />
          <ImpactCard 
            icon={<Home />}
            title="Shelter Reinforcement"
            timeline="Reported → Resolved in 12 hours"
            volunteer="Rahul Singh (Logistics)"
            task="Transported tarps to 30 homes"
            prevented="Exposure & Illness"
            before="Roofs damaged in storm"
            after="Homes secured before next rain"
          />
          <ImpactCard 
            icon={<Heart />}
            title="Trauma Counseling Session"
            timeline="Reported → Resolved in 1 day"
            volunteer="Vikram Joshi"
            task="Group session for 25 youth"
            prevented=""
            before="High anxiety reported post-crisis"
            after="Ongoing support established"
          />
          <ImpactCard 
            icon={<Apple />}
            title="Clean Water Supply"
            timeline="Reported → Resolved in 6 hours"
            volunteer="NGO Partner A"
            task="Deployed 3 water tankers"
            prevented="Waterborne Disease Outbreak"
            before="Main pipeline broken"
            after="10,000 liters distributed"
          />
        </div>

        {/* Aggregate Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 pb-24">
          <div className="flex flex-col items-center text-center">
            <span className="font-mono text-5xl md:text-7xl font-bold text-text mb-4">2,847</span>
            <span className="font-display text-xl text-primary">Needs Resolved</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="font-mono text-5xl md:text-7xl font-bold text-text mb-4">67</span>
            <span className="font-display text-xl text-primary">Cascade Chains Broken</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="font-mono text-5xl md:text-7xl font-bold text-text mb-4">₹0</span>
            <span className="font-display text-xl text-primary">Overhead — 100% Volunteer Powered</span>
          </div>
        </div>
        
      </div>
    </div>
  );
}

function ImpactCard({ icon, title, timeline, volunteer, task, prevented, before, after }: any) {
  return (
    <Card className="flex flex-col gap-4 border-t-4 border-t-success bg-surface/80">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-success/20 text-success flex items-center justify-center">
            {icon}
          </div>
          <div>
            <h3 className="font-bold text-text font-sans">{title}</h3>
            <span className="text-xs text-text-muted font-mono">{timeline}</span>
          </div>
        </div>
        <CheckCircle2 className="text-success w-5 h-5" />
      </div>

      <div className="py-3 border-y border-border flex flex-col gap-1">
        <span className="text-sm font-medium text-text">Action Taken</span>
        <span className="text-xs text-text-muted">{volunteer} — {task}</span>
      </div>

      {prevented && (
        <div className="bg-primary/10 border border-primary/20 rounded p-2 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
          <span className="text-xs font-bold text-primary">Prevented: {prevented}</span>
        </div>
      )}

      <div className="flex flex-col gap-2 mt-2">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-wider text-danger font-bold">Before</span>
          <span className="text-xs text-text-muted italic">"{before}"</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-wider text-success font-bold">After</span>
          <span className="text-xs text-text-muted italic">"{after}"</span>
        </div>
      </div>
    </Card>
  );
}
