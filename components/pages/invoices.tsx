import React from 'react';
import { FileText, MoreHorizontal, Download, Eye, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';

const invoices = [
  { id: "INV-2024-001", client: "Acme Corp", amount: 4500.00, issueDate: "Oct 12, 2023", dueDate: "Oct 26, 2023", status: "Paid" },
  { id: "INV-2024-002", client: "Globex Inc", amount: 12500.50, issueDate: "Oct 15, 2023", dueDate: "Oct 29, 2023", status: "Pending" },
  { id: "INV-2024-003", client: "Soylent Corp", amount: 3200.00, issueDate: "Oct 18, 2023", dueDate: "Nov 01, 2023", status: "Overdue" },
  { id: "INV-2024-004", client: "Umbrella Corp", amount: 8900.00, issueDate: "Oct 20, 2023", dueDate: "Nov 03, 2023", status: "Paid" },
];

export default function InvoicesPage() {
  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Invoiced", value: "$45,200", color: "text-foreground" },
          { label: "Paid", value: "$13,400", color: "text-emerald-500" },
          { label: "Pending", value: "$28,600", color: "text-amber-500" },
          { label: "Overdue", value: "$3,200", color: "text-rose-500" },
        ].map((stat) => (
          <div key={stat.label} className="bg-card border border-border p-5 rounded-xl">
            <p className="text-muted-foreground text-xs uppercase font-bold tracking-wider">{stat.label}</p>
            <h3 className={cn("text-2xl font-bold mt-2", stat.color)}>{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="p-6 border-b border-border flex justify-between items-center">
          <h3 className="font-semibold text-lg">Recent Invoices</h3>
          <button className="text-sm text-primary hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground font-medium">
              <tr>
                <th className="px-6 py-4">Invoice ID</th>
                <th className="px-6 py-4">Client</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Dates</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 font-medium">
                      <FileText className="size-4 text-muted-foreground" />
                      {inv.id}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium">{inv.client}</td>
                  <td className="px-6 py-4 font-mono">{formatCurrency(inv.amount)}</td>
                  <td className="px-6 py-4 text-xs text-muted-foreground">
                    <div>Iss: {inv.issueDate}</div>
                    <div>Due: {inv.dueDate}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "flex items-center w-fit gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border",
                      inv.status === 'Paid' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                      inv.status === 'Pending' ? "bg-amber-500/10 text-amber-500 border-amber-500/20" :
                      "bg-rose-500/10 text-rose-500 border-rose-500/20"
                    )}>
                      {inv.status === 'Paid' && <CheckCircle2 className="size-3" />}
                      {inv.status === 'Pending' && <Clock className="size-3" />}
                      {inv.status === 'Overdue' && <AlertCircle className="size-3" />}
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 hover:bg-muted rounded-md text-muted-foreground hover:text-primary transition-colors"><Eye className="size-4" /></button>
                      <button className="p-2 hover:bg-muted rounded-md text-muted-foreground hover:text-primary transition-colors"><Download className="size-4" /></button>
                      <button className="p-2 hover:bg-muted rounded-md text-muted-foreground hover:text-foreground transition-colors"><MoreHorizontal className="size-4" /></button>
                    </div>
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
