import React from 'react';
import { Search, Filter, Download, MoreHorizontal, Mail, Phone } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';

const employees = [
  { id: "EMP001", name: "Sarah Connor", role: "Product Manager", dept: "Product", status: "Active", salary: 120000, joined: "Jan 12, 2022" },
  { id: "EMP002", name: "John Smith", role: "Senior Dev", dept: "Engineering", status: "Active", salary: 145000, joined: "Mar 04, 2021" },
  { id: "EMP003", name: "Emily Blunt", role: "UX Designer", dept: "Design", status: "On Leave", salary: 98000, joined: "Jun 15, 2022" },
  { id: "EMP004", name: "Michael Chang", role: "Marketing Lead", dept: "Marketing", status: "Active", salary: 110000, joined: "Aug 22, 2020" },
  { id: "EMP005", name: "Jessica Day", role: "HR Specialist", dept: "HR", status: "Active", salary: 85000, joined: "Feb 10, 2023" },
];

export default function EmployeesPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Employees", value: "124" },
          { label: "New Joiners", value: "8" },
          { label: "On Leave", value: "3" },
          { label: "Open Positions", value: "12" },
        ].map((stat) => (
          <div key={stat.label} className="bg-card border border-border p-5 rounded-xl">
            <p className="text-muted-foreground text-sm font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Main Table Card */}
      <div className="bg-card border border-border rounded-xl flex flex-col h-full">
        <div className="p-4 sm:p-6 border-b border-border flex flex-col sm:flex-row justify-between gap-4 items-center">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search by name, role, or ID..." 
              className="w-full h-10 pl-9 pr-4 rounded-lg bg-muted/50 border-transparent focus:bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg text-sm font-medium transition-colors">
              <Filter className="size-4" /> Filter
            </button>
            <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg text-sm font-medium transition-colors">
              <Download className="size-4" /> Export
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/30 text-muted-foreground font-medium border-b border-border">
              <tr>
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Role & Dept</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Joined</th>
                <th className="px-6 py-4">Salary</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {employees.map((emp) => (
                <tr key={emp.id} className="hover:bg-muted/20 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-full bg-secondary overflow-hidden">
                        <img src={`https://picsum.photos/seed/${emp.id}/200`} alt={emp.name} className="size-full object-cover" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">{emp.name}</div>
                        <div className="text-xs text-muted-foreground font-mono">{emp.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-primary transition-colors"><Mail className="size-4" /></button>
                      <button className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-primary transition-colors"><Phone className="size-4" /></button>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium">{emp.role}</div>
                    <div className="text-xs text-muted-foreground">{emp.dept}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-xs font-medium border",
                      emp.status === 'Active' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                      "bg-orange-500/10 text-orange-500 border-orange-500/20"
                    )}>
                      {emp.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{emp.joined}</td>
                  <td className="px-6 py-4 font-mono">{formatCurrency(emp.salary)}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-muted rounded-md text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreHorizontal className="size-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination mock */}
        <div className="p-4 border-t border-border flex justify-between items-center text-sm text-muted-foreground">
          <span>Showing 1-5 of 124</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded border border-border hover:bg-muted disabled:opacity-50" disabled>Prev</button>
            <button className="px-3 py-1 rounded border border-border hover:bg-muted">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
