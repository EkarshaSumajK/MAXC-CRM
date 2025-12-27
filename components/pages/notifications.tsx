import React from 'react';
import { Bell, MessageSquare, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

const notifications = [
  { id: 1, type: "alert", title: "Server usage high", msg: "CPU usage exceeded 90% for 5 mins.", time: "10 min ago", read: false },
  { id: 2, type: "success", title: "Project Deployed", msg: "Website Redesign v2.0 is live.", time: "1 hr ago", read: false },
  { id: 3, type: "message", title: "New Comment", msg: "Alice commented on Design Review.", time: "2 hrs ago", read: true },
  { id: 4, type: "info", title: "System Update", msg: "Maintenance scheduled for tonight.", time: "5 hrs ago", read: true },
];

export default function NotificationsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in slide-in-from-bottom-2 duration-500">
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Unread", value: 2, color: "text-primary" },
          { label: "Read", value: 24, color: "text-muted-foreground" },
          { label: "High Priority", value: 1, color: "text-rose-500" },
          { label: "Total", value: 26, color: "text-foreground" },
        ].map((stat, i) => (
          <div key={i} className="bg-card border border-border p-4 rounded-xl text-center">
            <h3 className={cn("text-2xl font-bold", stat.color)}>{stat.value}</h3>
            <p className="text-xs text-muted-foreground font-medium uppercase mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="p-4 border-b border-border flex justify-between items-center bg-muted/20">
          <h3 className="font-semibold">Recent Notifications</h3>
          <button className="text-xs font-medium text-primary hover:text-primary/80">Mark all as read</button>
        </div>
        <div className="divide-y divide-border">
          {notifications.map((n) => (
            <div key={n.id} className={cn("p-4 flex gap-4 transition-colors hover:bg-muted/30", !n.read && "bg-primary/5")}>
              <div className={cn(
                "size-10 rounded-full flex items-center justify-center shrink-0 border",
                n.type === 'alert' ? "bg-rose-500/10 text-rose-500 border-rose-500/20" :
                n.type === 'success' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                n.type === 'message' ? "bg-blue-500/10 text-blue-500 border-blue-500/20" :
                "bg-muted text-muted-foreground border-border"
              )}>
                {n.type === 'alert' && <AlertTriangle className="size-5" />}
                {n.type === 'success' && <CheckCircle className="size-5" />}
                {n.type === 'message' && <MessageSquare className="size-5" />}
                {n.type === 'info' && <Info className="size-5" />}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className={cn("text-sm font-semibold", !n.read && "text-foreground")}>{n.title}</h4>
                  <span className="text-xs text-muted-foreground">{n.time}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-0.5">{n.msg}</p>
              </div>
              {!n.read && (
                <div className="self-center">
                  <div className="size-2 rounded-full bg-primary" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
