"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Card from "@/components/Card";
import { UploadCloud, FileText, Check, AlertTriangle, Layers, Map as MapIcon, Download } from "lucide-react";

export default function CoordinatorPanel() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [uploadState, setUploadState] = useState<"idle" | "processing" | "done">("idle");
  const [processingLog, setProcessingLog] = useState<string[]>([]);

  useEffect(() => {
    if (uploadState === "processing") {
      const logs = [
        "> Initializing Claude Vision Model...",
        "> Reading uploaded file format: .pdf...",
        "> Extracting tabular data structure...",
        "> Scanning for geographic entities (Zone 7, Industrial Colony)...",
        "> Identifying need keywords (Food, Medical, Shelter)...",
        "> Parsing urgency indicators (Immediate, Tomorrow, 1 week)...",
        "> Validating extracted coordinates against CASCAID grid...",
        "> Structuring JSON payload...",
        "> SUCCESS: 14 distinct needs extracted."
      ];
      
      let i = 0;
      const interval = setInterval(() => {
        setProcessingLog(prev => [...prev, logs[i]]);
        i++;
        if (i >= logs.length) {
          clearInterval(interval);
          setTimeout(() => setUploadState("done"), 1000);
        }
      }, 400);
      return () => clearInterval(interval);
    }
  }, [uploadState]);

  if (!isLoggedIn) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center p-4">
        <Card className="w-full max-w-md flex flex-col gap-6 p-8">
          <div className="text-center">
            <h1 className="font-display text-3xl font-bold mb-2">NGO Login</h1>
            <p className="text-sm text-text-muted">Access coordinator dashboard</p>
          </div>
          
          <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); }}>
            <input type="email" placeholder="Organization Email" required className="bg-black/40 border border-border rounded px-4 py-3 focus:border-primary/50 outline-none" />
            <input type="password" placeholder="Password" required className="bg-black/40 border border-border rounded px-4 py-3 focus:border-primary/50 outline-none" />
            <button type="submit" className="mt-2 py-3 bg-primary text-background font-bold rounded hover:bg-primary/90 transition-colors">
              Authenticate
            </button>
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto flex flex-col gap-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="font-display text-4xl font-bold mb-2">Coordinator Dashboard</h1>
          <p className="text-sm text-text-muted">Global Relief Org — Varanpur Chapter</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary border border-primary/30 rounded font-medium hover:bg-primary/20 transition-colors">
          <Download className="w-4 h-4" /> Download PDF Report
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Upload & Review */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <Card className="flex flex-col gap-4">
            <h2 className="font-bold text-lg flex items-center gap-2"><UploadCloud className="w-5 h-5 text-primary" /> Data Ingestion</h2>
            
            {uploadState === "idle" && (
              <div 
                onClick={() => setUploadState("processing")}
                className="w-full h-48 border-2 border-dashed border-primary/40 rounded-xl flex flex-col items-center justify-center gap-3 cursor-pointer hover:bg-primary/5 transition-colors bg-surface/50"
              >
                <FileText className="w-10 h-10 text-text-muted" />
                <p className="font-medium text-text">Drop CSV, PDF, or photo of paper survey</p>
                <p className="text-xs text-text-muted">Claude AI will extract and structure the data automatically.</p>
              </div>
            )}

            {uploadState === "processing" && (
              <div className="w-full h-64 bg-black rounded-xl p-4 font-mono text-sm overflow-hidden flex flex-col justify-end border border-success/30 relative">
                <div className="absolute top-2 right-4 text-success animate-pulse text-xs">PROCESSING...</div>
                {processingLog.map((log, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: -10 }} 
                    animate={{ opacity: 1, x: 0 }}
                    className="text-success mb-1"
                  >
                    {log}
                  </motion.div>
                ))}
              </div>
            )}

            {uploadState === "done" && (
              <div className="w-full bg-surface border border-border rounded-xl overflow-hidden flex flex-col">
                <div className="p-4 bg-success/10 border-b border-success/20 flex justify-between items-center">
                  <div className="flex items-center gap-2 text-success font-bold text-sm">
                    <Check className="w-4 h-4" /> 14 Needs Extracted Successfully
                  </div>
                  <button className="px-3 py-1 bg-primary text-background text-xs font-bold rounded">Confirm & Publish</button>
                </div>
                
                <div className="overflow-x-auto custom-scrollbar max-h-64">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-black/40 text-text-muted text-xs sticky top-0">
                      <tr>
                        <th className="p-3 font-medium">Type</th>
                        <th className="p-3 font-medium">Location</th>
                        <th className="p-3 font-medium">Urgency</th>
                        <th className="p-3 font-medium">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      <tr className="hover:bg-white/5">
                        <td className="p-3">Food</td>
                        <td className="p-3">River Basin Area</td>
                        <td className="p-3 text-danger">Needed Today</td>
                        <td className="p-3"><button className="text-text-muted hover:text-text">Edit</button></td>
                      </tr>
                      <tr className="hover:bg-white/5 bg-warning/5">
                        <td className="p-3">Medical</td>
                        <td className="p-3">Industrial Colony</td>
                        <td className="p-3 text-warning">This Week</td>
                        <td className="p-3"><button className="text-text-muted hover:text-text">Edit</button></td>
                      </tr>
                      <tr className="hover:bg-white/5">
                        <td className="p-3">Shelter</td>
                        <td className="p-3">North Varanpur</td>
                        <td className="p-3">Ongoing Issue</td>
                        <td className="p-3"><button className="text-text-muted hover:text-text">Edit</button></td>
                      </tr>
                      <tr className="hover:bg-white/5">
                        <td className="p-3 text-text-muted italic" colSpan={4}>+ 11 more needs...</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </Card>

          <Card className="flex flex-col gap-4">
            <h2 className="font-bold text-lg flex items-center gap-2"><MapIcon className="w-5 h-5 text-primary" /> Cross-NGO Coverage Map</h2>
            <div className="w-full h-64 bg-surface rounded-lg relative overflow-hidden border border-border flex items-center justify-center">
              <div className="absolute inset-0 bg-[url('https://cartodb-basemaps-a.global.ssl.fastly.net/dark_matter/13/5938/3468.png')] bg-cover opacity-30 pointer-events-none" />
              
              {/* Mock map elements */}
              <div className="absolute top-1/4 left-1/4 w-16 h-16 rounded-full bg-blue-500/30 border border-blue-500 flex items-center justify-center">
                <span className="text-[10px] font-bold text-blue-300">ORG A</span>
              </div>
              <div className="absolute top-1/4 left-[30%] w-20 h-20 rounded-full bg-primary/30 border border-primary flex items-center justify-center z-10">
                <span className="text-[10px] font-bold text-primary">YOU</span>
              </div>
              <div className="absolute bottom-1/3 right-1/4 w-24 h-24 rounded-full bg-green-500/30 border border-green-500 flex items-center justify-center">
                <span className="text-[10px] font-bold text-green-300">ORG B</span>
              </div>

              {/* Gap Indicator */}
              <div className="absolute top-10 right-10 text-xs font-mono text-danger bg-black/60 px-2 py-1 rounded border border-danger/50 animate-pulse flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> Zone 12 — No Org Coverage
              </div>
              
              {/* Overlap Indicator */}
              <div className="absolute top-1/3 left-1/4 text-xs font-mono text-warning bg-black/60 px-2 py-1 rounded border border-warning/50 z-20">
                3 Orgs in Zone 7 — Duplication Risk
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column - Alerts & Info */}
        <div className="flex flex-col gap-6">
          <Card className="flex flex-col gap-4 bg-warning/5 border-warning/30">
            <h2 className="font-bold text-lg flex items-center gap-2 text-warning"><Layers className="w-5 h-5" /> Duplication Alerts</h2>
            <p className="text-sm text-text-muted">We detected potential effort overlaps based on recent uploads.</p>
            
            <div className="flex flex-col gap-3">
              <div className="p-3 bg-black/40 border border-warning/50 rounded flex flex-col gap-2">
                <div className="flex justify-between items-start">
                  <span className="font-medium text-sm">Food Dist. - River Basin</span>
                  <span className="text-xs text-text-muted">2 hours ago</span>
                </div>
                <p className="text-xs text-text-muted">Another NGO (Org A) already logged 50 food packets for this exact sector.</p>
                <button className="text-xs text-warning hover:underline text-left mt-1 w-fit">Redirect Resources →</button>
              </div>
              
              <div className="p-3 bg-black/40 border border-border rounded flex flex-col gap-2 opacity-70">
                <div className="flex justify-between items-start">
                  <span className="font-medium text-sm">Med Camp - Temple Road</span>
                  <span className="text-xs text-text-muted">Yesterday</span>
                </div>
                <p className="text-xs text-text-muted">Org B is operating a medical camp 2km away.</p>
                <button className="text-xs text-text-muted hover:underline text-left mt-1 w-fit">Coordinate with Org B →</button>
              </div>
            </div>
          </Card>

          <Card className="flex flex-col gap-4">
            <h2 className="font-bold text-lg">Your Impact This Week</h2>
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between pb-2 border-b border-border">
                <span className="text-text-muted">Needs Uploaded</span>
                <span className="font-mono font-bold text-text">142</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-border">
                <span className="text-text-muted">Volunteers Deployed</span>
                <span className="font-mono font-bold text-primary">38</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-border">
                <span className="text-text-muted">Cascades Prevented</span>
                <span className="font-mono font-bold text-success">4</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-text-muted">Data Confidence</span>
                <span className="font-mono font-bold text-text">92%</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
