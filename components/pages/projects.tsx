import React from 'react';
import { Search, Filter, Plus, Calendar, Paperclip, MoreVertical } from 'lucide-react';
import { cn } from '@/lib/utils';

const projects = [
  { 
    id: 1, 
    title: "Website Redesign", 
    desc: "Revamp the corporate website with new branding guidelines.", 
    status: "In Progress", 
    priority: "High", 
    progress: 75, 
    due: "Oct 24, 2023",
    members: 5,
    budget: "$12,000"
  },
  { 
    id: 2, 
    title: "Mobile App Launch", 
    desc: "Prepare marketing assets and app store screenshots.", 
    status: "Review", 
    priority: "Urgent", 
    progress: 90, 
    due: "Oct 30, 2023",
    members: 8,
    budget: "$45,000"
  },
  { 
    id: 3, 
    title: "Internal CRM Tools", 
    desc: "Develop custom dashboard widgets for sales team.", 
    status: "Planning", 
    priority: "Medium", 
    progress: 15, 
    due: "Nov 15, 2023",
    members: 3,
    budget: "$8,500"
  },
  { 
    id: 4, 
    title: "Q4 Marketing Campaign", 
    desc: "Social media strategy and ad spend allocation.", 
    status: "In Progress", 
    priority: "High", 
    progress: 45, 
    due: "Dec 01, 2023",
    members: 6,
    budget: "$20,000"
  },
];

export default function ProjectsPage() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {['Total Projects', 'Active', 'Completed', 'On Hold'].map((label, i) => (
          <div key={label} className="bg-card border border-border p-4 rounded-xl">
            <p className="text-muted-foreground text-xs uppercase font-medium">{label}</p>
            <h4 className="text-2xl font-bold mt-2">{[12, 8, 24, 3][i]}</h4>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search projects..." 
            className="w-full h-10 pl-9 pr-4 rounded-lg bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm"
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none items-center justify-center gap-2 px-4 py-2 bg-card border border-border hover:bg-muted rounded-lg text-sm font-medium transition-colors">
            <Filter className="size-4" />
            Filter
          </button>
          <button className="flex-1 sm:flex-none items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg text-sm font-medium transition-colors">
            <Plus className="size-4" />
            New Project
          </button>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div key={project.id} className="group bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={cn(
                    "px-2 py-0.5 text-[10px] uppercase tracking-wider font-bold rounded-full border",
                    project.priority === 'Urgent' ? "text-destructive border-destructive/30 bg-destructive/10" :
                    project.priority === 'High' ? "text-orange-500 border-orange-500/30 bg-orange-500/10" :
                    "text-blue-500 border-blue-500/30 bg-blue-500/10"
                  )}>
                    {project.priority}
                  </span>
                  <span className="text-xs text-muted-foreground px-2 py-0.5 rounded-full bg-muted">
                    {project.status}
                  </span>
                </div>
                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">{project.title}</h3>
              </div>
              <button className="text-muted-foreground hover:text-foreground">
                <MoreVertical className="size-5" />
              </button>
            </div>
            
            <p className="text-sm text-muted-foreground mb-6 line-clamp-2">{project.desc}</p>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{project.progress}%</span>
                </div>
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-1000 ease-out" 
                    style={{ width: `${project.progress}%` }} 
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex -space-x-2">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="size-8 rounded-full border-2 border-card bg-muted overflow-hidden">
                      <img src={`https://picsum.photos/seed/${project.id + i}/100`} alt="Avatar" className="size-full object-cover" />
                    </div>
                  ))}
                  <div className="size-8 rounded-full border-2 border-card bg-muted flex items-center justify-center text-xs font-medium">
                    +{project.members - 3}
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Paperclip className="size-3" />
                    <span>12</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="size-3" />
                    <span>{project.due}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
