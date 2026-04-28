"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Card from "@/components/Card";
import { Activity, Clock, Users, ShieldAlert } from "lucide-react";

// Dynamically import D3 ForceGraph
const ForceGraph = dynamic(() => import("@/components/ForceGraph"), { ssr: false, loading: () => <div className="w-full h-full animate-pulse bg-surface flex items-center justify-center">Loading Network...</div> });

const MOCK_NODES = [
  { id: "Food", group: "Needs", size: 45, color: "#EF4444", isCascade: true },
  { id: "Water", group: "Needs", size: 20, color: "#10B981" },
  { id: "Medical", group: "Needs", size: 38, color: "#F59E0B" },
  { id: "Education", group: "Needs", size: 25, color: "#6B7280" },
  { id: "Shelter", group: "Needs", size: 30, color: "#F59E0B" },
  { id: "Safety", group: "Needs", size: 15, color: "#10B981" },
  { id: "Mental Health", group: "Needs", size: 22, color: "#6B7280" },
];

const MOCK_LINKS = [
  { source: "Food", target: "Medical", value: 8 },
  { source: "Water", target: "Medical", value: 5 },
  { source: "Shelter", target: "Mental Health", value: 6 },
  { source: "Education", target: "Safety", value: 4 },
  { source: "Food", target: "Education", value: 2 },
];

export default function DashboardPage() {
  const [timeline, setTimeline] = useState(90);

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] p-6 gap-6 max-w-[1600px] mx-auto w-full">
      {/* Top Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 h-[100px] shrink-0">
        <StatCard icon={<ShieldAlert className="text-danger" />} title="Active Cascades" value="3" subtitle="Critical priority" />
        <StatCard icon={<Activity className="text-warning" />} title="High Risk Zones" value="7" subtitle="Needs intervention" />
        <StatCard icon={<Users className="text-primary" />} title="Available Volunteers" value="42" subtitle="Ready to deploy" />
        <StatCard icon={<Clock className="text-success" />} title="Avg Response Time" value="1.2 days" subtitle="-4hrs from last week" />
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-grow min-h-0">
        {/* Left: D3 Graph */}
        <div className="lg:w-[60%] flex flex-col gap-4 min-h-[400px]">
          <Card className="flex-grow p-0 overflow-hidden relative">
            <div className="absolute top-4 left-4 z-10 pointer-events-none">
              <h2 className="font-display text-2xl font-bold">Contagion Network</h2>
              <p className="text-xs text-text-muted font-mono">Real-time causal link analysis</p>
            </div>
            <ForceGraph nodes={MOCK_NODES} links={MOCK_LINKS} />
          </Card>
          
          {/* Timeline Slider */}
          <Card className="h-20 flex flex-col justify-center shrink-0">
            <div className="flex justify-between text-xs text-text-muted font-mono mb-2">
              <span>90 Days Ago</span>
              <span className="text-primary">Today</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="90" 
              value={timeline} 
              onChange={(e) => setTimeline(parseInt(e.target.value))}
              className="w-full h-1 bg-surface rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </Card>
        </div>

        {/* Right: Live Event Feed */}
        <Card className="lg:w-[40%] flex flex-col min-h-[400px]">
          <h2 className="font-display text-2xl font-bold mb-6">Live Event Feed</h2>
          
          <div className="flex-grow overflow-y-auto pr-2 custom-scrollbar flex flex-col gap-4">
            <EventItem 
              time="2 min ago" 
              title="New food need reported" 
              location="River Basin" 
              urgency="danger" 
            />
            <EventItem 
              time="11 min ago" 
              title="Cascade risk updated to 84%" 
              location="Industrial Colony" 
              urgency="warning" 
            />
            <EventItem 
              time="24 min ago" 
              title="Volunteer Aarav deployed" 
              location="Temple Road Corridor" 
              urgency="success" 
            />
            <EventItem 
              time="1 hour ago" 
              title="Medical supply request fulfilled" 
              location="Old Market District" 
              urgency="success" 
            />
            <EventItem 
              time="3 hours ago" 
              title="Dead zone activity detected" 
              location="North Varanpur" 
              urgency="muted" 
            />
             <EventItem 
              time="5 hours ago" 
              title="Education issue escalated" 
              location="Slum Rehab Zone" 
              urgency="warning" 
            />
          </div>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, subtitle }: { icon: React.ReactNode, title: string, value: string, subtitle: string }) {
  return (
    <Card className="flex flex-col justify-center h-full">
      <div className="flex items-start justify-between mb-2">
        <span className="text-sm text-text-muted font-medium">{title}</span>
        {icon}
      </div>
      <div className="flex items-baseline gap-2 mt-auto">
        <span className="font-mono text-2xl font-bold text-text">{value}</span>
      </div>
      <span className="text-xs text-text-muted mt-1">{subtitle}</span>
    </Card>
  );
}

function EventItem({ time, title, location, urgency }: { time: string, title: string, location: string, urgency: 'danger' | 'warning' | 'success' | 'muted' }) {
  const borderColors = {
    danger: 'border-danger',
    warning: 'border-warning',
    success: 'border-success',
    muted: 'border-muted'
  };

  return (
    <div className={`p-4 bg-surface/50 border-l-4 ${borderColors[urgency]} rounded-r flex flex-col gap-1`}>
      <div className="flex justify-between items-center">
        <span className="font-medium text-sm text-text">{title}</span>
        <span className="text-xs font-mono text-text-muted">{time}</span>
      </div>
      <span className="text-xs text-text-muted">{location}</span>
    </div>
  );
}
