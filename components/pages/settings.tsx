import React from 'react';
import { Save } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="bg-card border border-border rounded-xl p-6">
        <h3 className="font-semibold text-lg mb-1">General Settings</h3>
        <p className="text-sm text-muted-foreground mb-6">Manage your account preferences and workspace.</p>
        
        <div className="space-y-4">
          <div className="grid gap-2">
            <label className="text-sm font-medium">Workspace Name</label>
            <input type="text" defaultValue="MAXC CRM" className="w-full h-10 px-3 rounded-md bg-muted/50 border border-transparent focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm" />
          </div>
          
          <div className="grid gap-2">
            <label className="text-sm font-medium">Language</label>
            <select className="w-full h-10 px-3 rounded-md bg-muted/50 border border-transparent focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm">
              <option>English (US)</option>
              <option>Spanish</option>
              <option>French</option>
            </select>
          </div>

          <div className="flex items-center justify-between py-2">
            <div className="space-y-0.5">
              <label className="text-sm font-medium">Email Notifications</label>
              <p className="text-xs text-muted-foreground">Receive daily digests.</p>
            </div>
            <input type="checkbox" className="size-4 accent-primary rounded bg-muted border-border" defaultChecked />
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors">
            <Save className="size-4" /> Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
