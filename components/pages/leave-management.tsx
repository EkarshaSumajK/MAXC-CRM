import React from 'react';
import { CalendarDays, Check, X, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

const leaves = [
  { id: 1, name: "Alice Freeman", type: "Sick Leave", duration: "2 days", from: "Oct 24", to: "Oct 25", status: "Pending", applied: "2 hrs ago" },
  { id: 2, name: "Bob Smith", type: "Annual Leave", duration: "5 days", from: "Nov 01", to: "Nov 05", status: "Approved", applied: "1 day ago" },
  { id: 3, name: "Charlie Kim", type: "Casual Leave", duration: "1 day", from: "Oct 28", to: "Oct 28", status: "Rejected", applied: "3 days ago" },
];

export default function LeaveManagementPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "On Leave Today", value: "4" },
          { label: "Pending Requests", value: "12" },
          { label: "Approved (This Month)", value: "24" },
          { label: "Remaining Balance", value: "Avg 12" },
        ].map((stat, i) => (
          <div key={i} className="bg-card border border-border p-5 rounded-xl text-center md:text-left">
            <h3 className="text-3xl font-bold">{stat.value}</h3>
            <p className="text-muted-foreground text-sm mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-card border border-border rounded-xl">
        <div className="p-6 border-b border-border">
          <h3 className="font-semibold text-lg">Leave Requests</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground font-medium">
              <tr>
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Duration</th>
                <th className="px-6 py-4">Dates</th>
                <th className="px-6 py-4">Applied</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {leaves.map((leave) => (
                <tr key={leave.id} className="hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4 font-medium">{leave.name}</td>
                  <td className="px-6 py-4 text-muted-foreground">{leave.type}</td>
                  <td className="px-6 py-4">{leave.duration}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted w-fit px-2 py-1 rounded">
                      <CalendarDays className="size-3" />
                      {leave.from} - {leave.to}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground text-xs">{leave.applied}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-xs font-medium border",
                      leave.status === 'Approved' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                      leave.status === 'Rejected' ? "bg-rose-500/10 text-rose-500 border-rose-500/20" :
                      "bg-amber-500/10 text-amber-500 border-amber-500/20"
                    )}>
                      {leave.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {leave.status === 'Pending' ? (
                      <div className="flex justify-end gap-2">
                        <button className="p-1 rounded-md hover:bg-emerald-500/20 text-emerald-500 transition-colors" title="Approve">
                          <Check className="size-4" />
                        </button>
                        <button className="p-1 rounded-md hover:bg-rose-500/20 text-rose-500 transition-colors" title="Reject">
                          <X className="size-4" />
                        </button>
                      </div>
                    ) : (
                      <span className="text-muted-foreground text-xs">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
