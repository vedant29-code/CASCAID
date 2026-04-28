"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { Apple as Food, Droplet as Water, HeartPulse as Medical, BookOpen as Education, Home as Shelter, ShieldAlert as Safety, Brain as MentalHealth, HelpCircle as Other, Mic, Camera, Check, MapPin } from "lucide-react";
import Card from "@/components/Card";

const ReportMapComponent = dynamic(() => import("@/components/ReportMapComponent"), { ssr: false, loading: () => <div className="w-full h-full bg-surface animate-pulse rounded-lg" /> });

const ICONS = {
  Food, Water, Medical, Education, Shelter, Safety, "Mental Health": MentalHealth, Other
};

export default function ReportPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    type: "",
    lat: 0,
    lng: 0,
    urgency: "",
    photo: null,
    voiceNote: null
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Mock API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="relative min-h-[calc(100vh-64px)] flex items-center justify-center p-4 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544928147-79a2dbc1f389?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" />
        
        <Card className="relative z-10 w-full max-w-[560px] flex flex-col items-center justify-center py-16 text-center gap-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 15 }}
            className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-4"
          >
            <Check size={48} strokeWidth={3} />
          </motion.div>
          
          <h2 className="font-display text-4xl font-bold text-text">Report Received</h2>
          
          <p className="font-sans text-text-muted text-lg max-w-sm">
            Your report joins 847 others shaping volunteer deployment today.
          </p>
          
          <div className="w-full h-48 rounded-lg overflow-hidden mt-6 relative border border-primary/30">
            <ReportMapComponent onLocationSelect={() => {}} />
            <div className="absolute inset-0 bg-black/20 pointer-events-none" />
          </div>
          
          <button onClick={() => { setStep(1); setIsSuccess(false); setFormData({type:"", lat:0, lng:0, urgency:"", photo:null, voiceNote:null}); }} className="mt-8 px-6 py-3 border border-primary text-primary rounded font-medium hover:bg-primary/10 transition-colors">
            Submit Another Need
          </button>
        </Card>
      </div>
    );
  }

  return (
    <div className="relative min-h-[calc(100vh-64px)] flex items-center justify-center p-4 py-12">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544928147-79a2dbc1f389?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-background/80" />
      
      <Card className="relative z-10 w-full max-w-[560px] flex flex-col gap-8">
        {/* Step Indicator */}
        <div className="flex justify-center gap-3">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className={`w-2 h-2 rounded-full transition-colors ${step >= i ? 'bg-primary' : 'bg-surface border border-border'}`} />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col gap-6">
              <h2 className="font-display text-3xl font-bold text-center">What is the primary need?</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {Object.entries(ICONS).map(([name, Icon]) => (
                  <button
                    key={name}
                    onClick={() => { setFormData(prev => ({...prev, type: name})); setTimeout(() => setStep(2), 400); }}
                    className={`flex flex-col items-center justify-center gap-3 p-4 rounded-xl border transition-all duration-300 ${formData.type === name ? 'border-primary bg-primary/10 scale-[1.05] shadow-[0_0_15px_rgba(212,175,55,0.2)]' : 'border-border bg-surface hover:border-primary/50'}`}
                  >
                    <Icon className={`w-8 h-8 ${formData.type === name ? 'text-primary' : 'text-text-muted'}`} />
                    <span className="text-xs font-medium text-text">{name}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col gap-6 h-[400px]">
              <h2 className="font-display text-3xl font-bold text-center">Where is it needed?</h2>
              <div className="flex-grow rounded-lg overflow-hidden border border-border relative">
                <ReportMapComponent onLocationSelect={(lat, lng) => setFormData(prev => ({...prev, lat, lng}))} />
                {!formData.lat && (
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur text-text px-4 py-2 rounded-full text-sm z-[1000] pointer-events-none flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" /> Tap map to drop pin
                  </div>
                )}
              </div>
              <button 
                onClick={() => setStep(3)} 
                disabled={!formData.lat}
                className={`w-full py-3 rounded font-bold transition-colors ${formData.lat ? 'bg-primary text-background hover:bg-primary/90' : 'bg-surface text-text-muted cursor-not-allowed'}`}
              >
                Continue
              </button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col gap-6">
              <h2 className="font-display text-3xl font-bold text-center">How urgent is it?</h2>
              <div className="flex flex-col gap-4">
                {["Needed Today", "This Week", "Ongoing Issue"].map(urgency => (
                  <button
                    key={urgency}
                    onClick={() => { setFormData(prev => ({...prev, urgency})); setTimeout(() => setStep(4), 400); }}
                    className={`p-5 rounded-lg border text-left transition-all ${formData.urgency === urgency ? 'border-primary bg-primary/10' : 'border-border bg-surface hover:border-primary/50'}`}
                  >
                    <span className="font-medium text-lg">{urgency}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col gap-6">
              <h2 className="font-display text-3xl font-bold text-center">Add details (Optional)</h2>
              
              <div className="grid grid-cols-2 gap-4">
                <button className="flex flex-col items-center justify-center gap-3 p-8 border border-dashed border-border rounded-lg bg-surface hover:border-primary/50 hover:text-primary transition-colors text-text-muted group">
                  <Camera className="w-8 h-8 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-medium">Add Photo</span>
                </button>
                <button className="flex flex-col items-center justify-center gap-3 p-8 border border-dashed border-border rounded-lg bg-surface hover:border-primary/50 hover:text-primary transition-colors text-text-muted group">
                  <Mic className="w-8 h-8 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-medium">Record Voice Note</span>
                </button>
              </div>
              
              <div className="mt-8 flex gap-4">
                <button onClick={() => setStep(3)} className="px-6 py-3 border border-border rounded hover:bg-surface transition-colors">
                  Back
                </button>
                <button 
                  onClick={handleSubmit} 
                  disabled={isSubmitting}
                  className="flex-grow py-3 bg-primary text-background font-bold rounded hover:bg-primary/90 transition-all flex justify-center items-center relative overflow-hidden group"
                >
                  <span className="relative z-10">{isSubmitting ? 'Sending...' : 'Send to CASCAID Network'}</span>
                  {!isSubmitting && <div className="absolute inset-0 border border-background/20 scale-105 group-hover:scale-100 transition-transform" />}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </div>
  );
}
