import React from 'react';
import { Search, Book, Settings, FileText, BarChart, Phone, Mail, ExternalLink } from 'lucide-react';

export default function HelpCenterPage() {
  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500 max-w-5xl mx-auto">
      {/* Hero Search */}
      <div className="bg-gradient-to-br from-primary/20 via-card to-card border border-border rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden">
        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <h2 className="text-3xl font-bold tracking-tight">How can we help you?</h2>
          <div className="relative">
            <Search className="absolute left-4 top-3.5 size-5 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search for articles, guides, and more..." 
              className="w-full h-12 pl-12 pr-4 rounded-xl bg-background/50 border border-border backdrop-blur shadow-sm focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-base"
            />
          </div>
        </div>
        <div className="absolute top-0 right-0 p-12 opacity-10">
           <Book className="size-48 text-primary" />
        </div>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: Book, title: "Getting Started", desc: "Setup guide & basics" },
          { icon: Settings, title: "Account Mgmt", desc: "Profile & security" },
          { icon: FileText, title: "Projects & Tasks", desc: "Workflow management" },
          { icon: BarChart, title: "Reports", desc: "Analytics & export" },
        ].map((cat, i) => (
          <div key={i} className="bg-card border border-border hover:border-primary/50 p-6 rounded-xl hover:shadow-lg transition-all cursor-pointer group">
            <div className="size-12 rounded-lg bg-muted group-hover:bg-primary/10 text-muted-foreground group-hover:text-primary flex items-center justify-center mb-4 transition-colors">
              <cat.icon className="size-6" />
            </div>
            <h3 className="font-semibold text-lg">{cat.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{cat.desc}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Popular Articles */}
        <div className="md:col-span-2 bg-card border border-border rounded-xl p-6">
          <h3 className="font-semibold text-lg mb-4">Popular Articles</h3>
          <div className="space-y-3">
            {[
              "How to configure custom dashboard widgets",
              "Understanding payroll tax calculations",
              "Integrating with Slack and Jira",
              "Exporting financial reports to PDF",
              "Managing user roles and permissions"
            ].map((article, i) => (
              <a key={i} href="#" className="block p-3 rounded-lg hover:bg-muted/50 text-sm text-muted-foreground hover:text-primary transition-colors flex items-center justify-between group">
                {article}
                <ExternalLink className="size-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            ))}
          </div>
        </div>

        {/* Contact Support */}
        <div className="md:col-span-1 bg-card border border-border rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-semibold text-lg mb-2">Still need help?</h3>
            <p className="text-sm text-muted-foreground mb-6">Our support team is available 24/7 to assist you.</p>
          </div>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
              <Mail className="size-4" /> Email Support
            </button>
            <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-muted text-muted-foreground font-medium cursor-not-allowed opacity-70" disabled>
              <Phone className="size-4" /> Phone (Busy)
            </button>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="flex flex-wrap gap-2 justify-center pt-8 border-t border-border">
        {['System Status', 'API Docs', 'Community Forum', 'Legal', 'Privacy'].map((link) => (
          <button key={link} className="px-4 py-2 rounded-full text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
            {link}
          </button>
        ))}
      </div>
    </div>
  );
}
