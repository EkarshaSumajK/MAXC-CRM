import React from 'react';
import { ChevronLeft, ChevronRight, Plus, Clock, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const today = 14;

export default function CalendarPage() {
  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-8rem)] animate-in fade-in duration-500">
      {/* Main Calendar Grid */}
      <div className="flex-1 flex flex-col bg-card border border-border rounded-xl overflow-hidden shadow-sm">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold">October 2023</h2>
            <div className="flex items-center gap-1 bg-muted rounded-md p-0.5">
              <button className="p-1 hover:bg-background rounded shadow-sm transition-all"><ChevronLeft className="size-4" /></button>
              <button className="p-1 hover:bg-background rounded shadow-sm transition-all"><ChevronRight className="size-4" /></button>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 text-sm font-medium border border-border rounded-md hover:bg-muted transition-colors">Today</button>
            <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors">
              <Plus className="size-4" />
              New Event
            </button>
          </div>
        </div>

        {/* Days Header */}
        <div className="grid grid-cols-7 border-b border-border bg-muted/20">
          {days.map(day => (
            <div key={day} className="py-3 text-center text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="flex-1 grid grid-cols-7 auto-rows-fr bg-card/50">
          {[...Array(35)].map((_, i) => {
            const dayNum = i - 3; // Offset to start month correctly
            const isCurrentMonth = dayNum > 0 && dayNum <= 31;
            const isToday = dayNum === today;
            
            return (
              <div 
                key={i} 
                className={cn(
                  "min-h-[80px] p-2 border-b border-r border-border transition-colors hover:bg-muted/30 flex flex-col gap-1",
                  !isCurrentMonth && "bg-muted/10 text-muted-foreground/30",
                )}
              >
                {isCurrentMonth && (
                  <>
                    <span className={cn(
                      "text-sm font-medium size-7 flex items-center justify-center rounded-full mb-1",
                      isToday ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                    )}>
                      {dayNum}
                    </span>
                    {/* Mock Events */}
                    {dayNum === 8 && (
                      <div className="text-[10px] px-1.5 py-1 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30 truncate font-medium">
                        Team Sync
                      </div>
                    )}
                    {dayNum === 14 && (
                      <div className="text-[10px] px-1.5 py-1 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 truncate font-medium">
                        Product Launch
                      </div>
                    )}
                    {dayNum === 22 && (
                      <div className="text-[10px] px-1.5 py-1 rounded bg-purple-500/20 text-purple-400 border border-purple-500/30 truncate font-medium">
                        Design Review
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Side Panel - Events List */}
      <div className="w-full lg:w-80 space-y-6">
        <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
          <h3 className="font-semibold mb-4">Today's Schedule</h3>
          <div className="space-y-4">
            {[
              { time: "09:00 AM", title: "Daily Standup", type: "blue" },
              { time: "11:30 AM", title: "Client Meeting", type: "orange" },
              { time: "02:00 PM", title: "Design Workshop", type: "purple" },
            ].map((event, i) => (
              <div key={i} className="flex gap-4 relative pl-4">
                <div className={cn("absolute left-0 top-0 bottom-0 w-1 rounded-full", `bg-${event.type}-500`)} />
                <div className="flex-1">
                  <h4 className="text-sm font-medium">{event.title}</h4>
                  <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                    <Clock className="size-3" />
                    <span>{event.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
          <h3 className="font-semibold mb-4">Upcoming Events</h3>
          <div className="space-y-4">
             {[1, 2, 3].map(i => (
               <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 border border-transparent hover:border-border transition-all">
                 <div className="bg-muted p-2 rounded-lg text-center min-w-[3rem]">
                   <span className="block text-xs uppercase text-muted-foreground font-bold">Oct</span>
                   <span className="block text-lg font-bold">{20 + i}</span>
                 </div>
                 <div>
                   <h4 className="text-sm font-medium">Q3 Review</h4>
                   <p className="text-xs text-muted-foreground">Conference Room A</p>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}
