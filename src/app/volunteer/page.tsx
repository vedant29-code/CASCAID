"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Card from "@/components/Card";
import { HeartPulse, CheckCircle2, Clock, UserCheck, ShieldAlert } from "lucide-react";

export default function VolunteerPage() {
  const [isRegistered, setIsRegistered] = useState(false);
  const [shadowMode, setShadowMode] = useState(false);
  const [capacity, setCapacity] = useState(5); // Weekly capacity

  return (
    <div className="relative min-h-[calc(100vh-64px)] flex items-start justify-center p-4 py-12">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516216628859-9bccecab13ca?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-background/85" />
      
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col gap-8">
        <AnimatePresence mode="wait">
          {!isRegistered ? (
            <motion.div 
              key="register" 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-lg mx-auto"
            >
              <Card className="flex flex-col gap-6">
                <div>
                  <h1 className="font-display text-4xl font-bold text-text mb-2">Join the Network</h1>
                  <p className="text-text-muted text-sm font-sans">Stop cascades before they happen. Register to get targeted tasks in your neighborhood.</p>
                </div>
                
                <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); setIsRegistered(true); }}>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-text-muted font-medium uppercase tracking-wider">Name</label>
                    <input type="text" required className="bg-black/40 border border-border rounded px-4 py-2 text-text focus:outline-none focus:border-primary/50" placeholder="Aarav Patel" />
                  </div>
                  
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-text-muted font-medium uppercase tracking-wider">Phone</label>
                    <input type="tel" required className="bg-black/40 border border-border rounded px-4 py-2 text-text focus:outline-none focus:border-primary/50" placeholder="+91 98765 43210" />
                  </div>
                  
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-text-muted font-medium uppercase tracking-wider">Skills</label>
                    <input type="text" required className="bg-black/40 border border-border rounded px-4 py-2 text-text focus:outline-none focus:border-primary/50" placeholder="e.g. First Aid, Food Distribution" />
                  </div>
                  
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-text-muted font-medium uppercase tracking-wider">Neighborhood</label>
                    <input type="text" required className="bg-black/40 border border-border rounded px-4 py-2 text-text focus:outline-none focus:border-primary/50" placeholder="River Basin Area" />
                  </div>

                  <button type="submit" className="mt-4 w-full py-3 bg-primary text-background font-bold rounded hover:bg-primary/90 transition-colors shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                    Activate Profile
                  </button>
                </form>
              </Card>
            </motion.div>
          ) : (
            <motion.div 
              key="feed" 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="flex flex-col gap-8 w-full"
            >
              {/* Top Bar */}
              <div className="flex flex-col md:flex-row justify-between items-end gap-4">
                <div>
                  <h1 className="font-display text-4xl font-bold text-text mb-2">Targeted Tasks</h1>
                  <p className="text-text-muted text-sm font-sans">Matched to your skills and proximity.</p>
                </div>
                
                <div className="w-full md:w-64">
                  <div className="flex justify-between text-xs text-text-muted font-mono mb-2">
                    <span>Your capacity this week</span>
                    <span>{capacity}/5 tasks</span>
                  </div>
                  <div className="h-2 bg-surface rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${(capacity / 5) * 100}%` }} />
                  </div>
                </div>
              </div>

              {/* Task Feed */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <TaskCard 
                  type="Medical Supply Delivery" 
                  zone="River Basin Area" 
                  match={94} 
                  urgency="danger" 
                  time="45 mins" 
                  impact="Resolving this prevents a health cascade affecting ~340 people." 
                  onAccept={() => setCapacity(c => Math.max(0, c - 1))}
                />
                <TaskCard 
                  type="Food Distribution" 
                  zone="Old Market District" 
                  match={87} 
                  urgency="warning" 
                  time="2 hours" 
                  impact="Secures nutrition for 12 families, reducing vulnerability to illness." 
                  onAccept={() => setCapacity(c => Math.max(0, c - 1))}
                />
                <TaskCard 
                  type="Shelter Setup Assistance" 
                  zone="North Varanpur" 
                  match={72} 
                  urgency="success" 
                  time="3 hours" 
                  impact="Provides immediate safety for displaced residents." 
                  onAccept={() => setCapacity(c => Math.max(0, c - 1))}
                />
              </div>

              {/* Shadow Mode Toggle */}
              <div className="mt-8 flex items-center justify-between p-6 glass-card border-primary/20">
                <div className="flex flex-col gap-1 max-w-xl">
                  <h3 className="font-bold text-text flex items-center gap-2"><UserCheck className="w-5 h-5 text-primary" /> Shadow Mode</h3>
                  <p className="text-sm text-text-muted">Pair silently with an expert for your next 3 tasks to learn the ropes without taking the lead.</p>
                </div>
                
                <button 
                  onClick={() => setShadowMode(!shadowMode)}
                  className={`relative w-14 h-8 rounded-full transition-colors flex items-center px-1 ${shadowMode ? 'bg-primary' : 'bg-surface border border-border'}`}
                >
                  <motion.div 
                    className={`w-6 h-6 rounded-full bg-white shadow-md`}
                    animate={{ x: shadowMode ? 24 : 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function TaskCard({ type, zone, match, urgency, time, impact, onAccept }: any) {
  const [status, setStatus] = useState<"pending" | "accepted" | "skipped">("pending");

  const urgencyColors = {
    danger: "bg-danger",
    warning: "bg-warning",
    success: "bg-success"
  };

  if (status === "skipped") return null;

  if (status === "accepted") {
    return (
      <Card className="flex flex-col items-center justify-center py-12 text-center border-primary/30 bg-primary/5">
        <CheckCircle2 className="w-12 h-12 text-primary mb-4" />
        <h3 className="font-bold text-lg text-text mb-2">Task Accepted</h3>
        <p className="text-sm text-text-muted">Check your messages for coordinator details.</p>
      </Card>
    );
  }

  return (
    <Card className="flex flex-col gap-4 relative overflow-hidden group">
      <div className={`absolute top-0 left-0 w-full h-1 ${urgencyColors[urgency as keyof typeof urgencyColors]}`} />
      
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-display text-2xl font-bold text-text">{type}</h3>
          <span className="text-sm font-mono text-text-muted">{zone}</span>
        </div>
        
        <div className="px-3 py-1 bg-primary/10 border border-primary/30 rounded-full text-xs font-bold text-primary flex items-center gap-1">
          Why you: {match}% match
        </div>
      </div>
      
      <div className="flex gap-4 my-2">
        <div className="flex items-center gap-1 text-xs text-text-muted font-mono">
          <Clock className="w-3 h-3" /> {time}
        </div>
        {urgency === 'danger' && (
          <div className="flex items-center gap-1 text-xs text-danger font-mono font-bold animate-pulse">
            <ShieldAlert className="w-3 h-3" /> URGENT
          </div>
        )}
      </div>
      
      <p className="text-sm text-text-muted italic flex items-start gap-2 border-l-2 border-border pl-3 py-1">
        <HeartPulse className="w-4 h-4 mt-0.5 shrink-0 opacity-50" />
        {impact}
      </p>
      
      <div className="mt-4 flex gap-3">
        <button 
          onClick={() => { setStatus("accepted"); onAccept(); }}
          className="flex-1 py-2.5 bg-primary text-background font-bold rounded text-sm hover:bg-primary/90 transition-colors"
        >
          Accept Task
        </button>
        <button 
          onClick={() => setStatus("skipped")}
          className="px-6 py-2.5 border border-border text-text-muted font-medium rounded text-sm hover:border-text-muted transition-colors"
        >
          Skip
        </button>
      </div>
    </Card>
  );
}
