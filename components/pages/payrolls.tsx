import React from 'react';
import { CreditCard, DollarSign, Activity, Check } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';

const payrolls = [
  { id: 1, name: "Sarah Connor", role: "Product Manager", base: 8500, ot: 0, bonus: 500, deduction: 1200, net: 7800, status: "Processed" },
  { id: 2, name: "John Smith", role: "Developer", base: 7200, ot: 450, bonus: 0, deduction: 980, net: 6670, status: "Pending" },
  { id: 3, name: "Emily Blunt", role: "Designer", base: 6800, ot: 0, bonus: 1200, deduction: 900, net: 7100, status: "Processed" },
];

export default function PayrollsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Total Payroll", value: "$154,320", icon: DollarSign },
          { title: "Pending", value: "$24,500", icon: Activity },
          { title: "Processed", value: "$129,820", icon: Check },
          { title: "Employees", value: "48", icon: CreditCard },
        ].map((item, i) => (
          <div key={i} className="bg-card border border-border p-5 rounded-xl flex items-center justify-between hover:shadow-md transition-all">
            <div>
              <p className="text-muted-foreground text-sm font-medium">{item.title}</p>
              <h3 className="text-2xl font-bold mt-1">{item.value}</h3>
            </div>
            <div className="p-3 bg-primary/10 rounded-full text-primary">
              <item.icon className="size-5" />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-card border border-border rounded-xl">
        <div className="p-6 border-b border-border">
          <h3 className="font-semibold text-lg">Payroll Records - Oct 2023</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground font-medium">
              <tr>
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4 text-right">Base Salary</th>
                <th className="px-6 py-4 text-right">Overtime</th>
                <th className="px-6 py-4 text-right">Bonuses</th>
                <th className="px-6 py-4 text-right text-rose-500">Deductions</th>
                <th className="px-6 py-4 text-right font-bold">Net Pay</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {payrolls.map((p) => (
                <tr key={p.id} className="hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium">{p.name}</div>
                      <div className="text-xs text-muted-foreground">{p.role}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right font-mono text-muted-foreground">{formatCurrency(p.base)}</td>
                  <td className="px-6 py-4 text-right font-mono text-muted-foreground">{formatCurrency(p.ot)}</td>
                  <td className="px-6 py-4 text-right font-mono text-emerald-500">+{formatCurrency(p.bonus)}</td>
                  <td className="px-6 py-4 text-right font-mono text-rose-500">-{formatCurrency(p.deduction)}</td>
                  <td className="px-6 py-4 text-right font-mono font-bold text-foreground">{formatCurrency(p.net)}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-xs font-medium border",
                      p.status === 'Processed' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-amber-500/10 text-amber-500 border-amber-500/20"
                    )}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary hover:text-primary/80 text-xs font-medium uppercase tracking-wide">
                      {p.status === 'Pending' ? 'Process' : 'View'}
                    </button>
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
