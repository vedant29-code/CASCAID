"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Search, Filter, AlertTriangle, ArrowRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Leaflet map must be dynamically imported with ssr: false
const MapComponent = dynamic(() => import("@/components/MapComponent"), { ssr: false, loading: () => <div className="w-full h-full bg-[#050505] animate-pulse flex items-center justify-center text-primary font-mono">Initializing CASCAID Satellite...</div> });

export default function MapPage() {
  const [selectedZoneId, setSelectedZoneId] = useState<string | null>(null);
  const [needs, setNeeds] = useState<any[]>([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetch('/api/needs')
      .then(res => res.json())
      .then(data => setNeeds(data))
      .catch(err => console.error(err));
  }, []);

  const filteredNeeds = filter === "All" ? needs : needs.filter(n => n.type === filter);

  return (
    <div className="relative w-full h-[calc(100vh-64px)] overflow-hidden bg-background">
      {/* Background Map */}
      <div className="absolute inset-0 z-0">
        <MapComponent onMarkerClick={(id) => setSelectedZoneId(id)} />
      </div>

      {/* Left Sidebar */}
      <div className="absolute top-4 left-4 bottom-4 w-full max-w-[380px] z-10 flex flex-col gap-4 pointer-events-none">
        {/* Search & Filter */}
        <div className="glass-card p-4 pointer-events-auto flex flex-col gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input 
              type="text" 
              placeholder="Search zones or needs..." 
              className="w-full bg-black/40 border border-border rounded-md py-2 pl-10 pr-4 text-sm text-text focus:outline-none focus:border-primary/50 transition-colors"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {["All", "Food", "Medical", "Shelter", "Education"].map(f => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${filter === f ? 'bg-primary text-background' : 'bg-surface border border-border text-text hover:border-primary/50'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Needs List */}
        <div className="glass-card p-4 flex-grow overflow-y-auto pointer-events-auto flex flex-col gap-3 custom-scrollbar">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-display text-lg font-bold">Active Needs</h3>
            <span className="font-mono text-xs text-primary">{filteredNeeds.length} tracked</span>
          </div>
          
          {filteredNeeds.map((need, i) => (
            <div key={need.id} className="p-3 bg-black/40 border border-border rounded flex flex-col gap-2 hover:border-primary/30 transition-colors cursor-pointer">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${need.severityScore > 80 ? 'bg-danger animate-pulse' : need.severityScore > 50 ? 'bg-warning' : 'bg-success'}`} />
                  <span className="font-medium text-sm text-text">{need.type}</span>
                </div>
                <span className="font-mono text-xs text-text-muted px-2 py-0.5 bg-surface rounded">
                  {need.severityScore}% Risk
                </span>
              </div>
              <div className="text-xs text-text-muted flex justify-between items-center">
                <span>{need.zone?.name || 'Unknown Zone'}</span>
                <span>{need.daysUnresolved}d unresolved</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Right Legend */}
      <div className="absolute top-4 right-4 z-10 glass-card p-3 pointer-events-auto hidden md:flex flex-col gap-2 text-xs font-mono">
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-danger animate-ping" /> Active Cascade</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-warning" /> High Risk</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-success" /> Stable Need</div>
        <div className="flex items-center gap-2"><div className="w-4 h-4 rounded-full border border-dashed border-muted flex items-center justify-center"><div className="w-1 h-1 bg-muted rounded-full" /></div> Dead Zone</div>
      </div>

      {/* Right Slide-in Panel */}
      <AnimatePresence>
        {selectedZoneId && (
          <motion.div 
            className="absolute top-0 right-0 bottom-0 w-full max-w-[400px] z-20 glass-card rounded-none rounded-l-xl border-y-0 border-r-0 border-l border-primary/20 p-6 flex flex-col pointer-events-auto overflow-y-auto"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 20, stiffness: 100 }}
          >
            <ZoneDetailPanel zoneId={selectedZoneId} onClose={() => setSelectedZoneId(null)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ZoneDetailPanel({ zoneId, onClose }: { zoneId: string, onClose: () => void }) {
  const [zone, setZone] = useState<any>(null);

  useEffect(() => {
    fetch(`/api/zones/${zoneId}`)
      .then(res => res.json())
      .then(data => setZone(data))
      .catch(err => console.error(err));
  }, [zoneId]);

  if (!zone) return <div className="animate-pulse flex items-center justify-center h-full text-primary">Loading data...</div>;

  return (
    <>
      <div className="flex items-start justify-between mb-8">
        <div>
          <h2 className="font-display text-3xl font-bold text-text">{zone.name}</h2>
          <div className="flex items-center gap-2 text-sm text-text-muted mt-1 font-mono">
            <span>{zone.lat.toFixed(4)}, {zone.lng.toFixed(4)}</span>
          </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors text-text-muted hover:text-text">
          <X className="w-5 h-5" />
        </button>
      </div>

      {zone.cascades && zone.cascades.length > 0 && (
        <div className="mb-8">
          <h3 className="text-sm font-bold uppercase tracking-widest text-danger mb-4 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" /> Active Cascades
          </h3>
          <div className="flex flex-col gap-4">
            {zone.cascades.map((c: any) => (
              <div key={c.id} className="p-4 bg-danger/10 border border-danger/30 rounded flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-text">{c.title}</span>
                  <span className="font-mono text-xs text-danger">{c.confidenceScore}% conf</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-text-muted font-mono">
                  <span className="text-danger">{c.triggerType}</span>
                  <ArrowRight className="w-3 h-3" />
                  <span>{c.outcomeType}</span>
                </div>
                <div className="text-xs text-danger mt-1">Impact expected in {c.daysToImpact} days</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mb-8">
        <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-4">Current Needs</h3>
        <div className="flex flex-col gap-3">
          {zone.needs?.map((need: any) => (
            <div key={need.id} className="p-3 bg-surface border border-border rounded flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <span className="font-medium">{need.type}</span>
                <span className="text-xs text-text-muted">{need.urgency}</span>
              </div>
              <p className="text-xs text-text-muted line-clamp-2">{need.description}</p>
            </div>
          ))}
          {(!zone.needs || zone.needs.length === 0) && (
            <p className="text-sm text-text-muted italic">No active needs reported.</p>
          )}
        </div>
      </div>

      <div className="mt-auto pt-6 border-t border-border">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-text-muted">Nearby Volunteers</span>
          <span className="font-mono text-primary font-bold">{Math.floor(Math.random() * 15) + 2}</span>
        </div>
        <button className="w-full py-3 bg-primary text-background font-bold rounded hover:bg-primary/90 transition-colors shadow-[0_0_15px_rgba(212,175,55,0.3)]">
          Deploy Volunteer
        </button>
      </div>
    </>
  );
}
