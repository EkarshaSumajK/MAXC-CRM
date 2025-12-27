import React from 'react';
import { Briefcase, MapPin, DollarSign, Star, MoreHorizontal, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

const candidates = [
  { id: 1, name: "David Chen", role: "Frontend Dev", stage: "Interview", score: 85, status: "Active" },
  { id: 2, name: "Eva Green", role: "Product Designer", stage: "Offer", score: 92, status: "Active" },
  { id: 3, name: "Frank White", role: "Backend Dev", stage: "Review", score: 78, status: "Hold" },
  { id: 4, name: "Grace Liu", role: "Marketing", stage: "Rejected", score: 65, status: "Closed" },
];

export default function RecruitmentPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-500 h-[calc(100vh-8rem)]">
      {/* Job Openings Column */}
      <div className="lg:col-span-1 flex flex-col gap-4 overflow-y-auto pr-1">
        <h3 className="font-semibold text-lg sticky top-0 bg-background z-10 py-2">Open Positions (4)</h3>
        {[
          { title: "Senior React Engineer", dept: "Engineering", loc: "Remote", type: "Full-time", apps: 45 },
          { title: "Product Designer", dept: "Design", loc: "New York", type: "Full-time", apps: 28 },
          { title: "Marketing Specialist", dept: "Marketing", loc: "London", type: "Contract", apps: 12 },
          { title: "Customer Success Lead", dept: "Sales", loc: "Remote", type: "Full-time", apps: 34 },
        ].map((job, i) => (
          <div key={i} className="bg-card border border-border p-5 rounded-xl hover:border-primary/50 transition-all cursor-pointer group">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-bold text-lg group-hover:text-primary transition-colors">{job.title}</h4>
              <span className="text-xs bg-muted px-2 py-1 rounded-full text-muted-foreground">{job.apps} Apps</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">{job.dept}</p>
            <div className="flex flex-wrap gap-2 text-xs">
              <div className="flex items-center gap-1 bg-muted/50 px-2 py-1 rounded">
                <Briefcase className="size-3" /> {job.type}
              </div>
              <div className="flex items-center gap-1 bg-muted/50 px-2 py-1 rounded">
                <MapPin className="size-3" /> {job.loc}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Candidates Column */}
      <div className="lg:col-span-2 flex flex-col bg-card border border-border rounded-xl overflow-hidden">
        <div className="p-4 border-b border-border flex justify-between items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search candidates..." 
              className="w-full h-9 pl-9 pr-4 rounded-lg bg-muted/50 border-none focus:ring-1 focus:ring-primary text-sm"
            />
          </div>
          <select className="bg-muted text-sm rounded-md px-3 py-1.5 border-none focus:ring-0">
            <option>All Stages</option>
            <option>Interview</option>
            <option>Offer</option>
          </select>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {candidates.map((c) => (
            <div key={c.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg bg-muted/20 border border-transparent hover:border-border transition-all gap-4">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-full bg-secondary flex items-center justify-center text-lg font-bold text-muted-foreground">
                  {c.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold">{c.name}</h4>
                  <p className="text-sm text-muted-foreground">{c.role}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="flex flex-col items-end min-w-[80px]">
                  <span className="text-xs text-muted-foreground">Match Score</span>
                  <div className="flex items-center gap-1 font-bold">
                    <Star className="size-3 text-yellow-500 fill-yellow-500" />
                    {c.score}%
                  </div>
                </div>

                <span className={cn(
                  "px-3 py-1 rounded-full text-xs font-medium border min-w-[80px] text-center",
                  c.stage === 'Offer' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                  c.stage === 'Rejected' ? "bg-rose-500/10 text-rose-500 border-rose-500/20" :
                  c.stage === 'Interview' ? "bg-blue-500/10 text-blue-500 border-blue-500/20" :
                  "bg-amber-500/10 text-amber-500 border-amber-500/20"
                )}>
                  {c.stage}
                </span>

                <button className="p-2 hover:bg-muted rounded-md text-muted-foreground hover:text-foreground">
                  <MoreHorizontal className="size-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
