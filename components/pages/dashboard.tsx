import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line 
} from 'recharts';
import { ArrowUp, ArrowDown, Minus, MoreHorizontal, Mail, DollarSign, Wallet, Users } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';

const salesData = [
  { name: 'Jan', sales: 4000 },
  { name: 'Feb', sales: 3000 },
  { name: 'Mar', sales: 2000 },
  { name: 'Apr', sales: 2780 },
  { name: 'May', sales: 1890 },
  { name: 'Jun', sales: 2390 },
  { name: 'Jul', sales: 3490 },
  { name: 'Aug', sales: 4200 },
  { name: 'Sep', sales: 3800 },
  { name: 'Oct', sales: 5100 },
  { name: 'Nov', sales: 4600 },
  { name: 'Dec', sales: 6000 },
];

const emailData = [
  { name: 'Mon', open: 40, click: 24 },
  { name: 'Tue', open: 30, click: 13 },
  { name: 'Wed', open: 20, click: 98 },
  { name: 'Thu', open: 27, click: 39 },
  { name: 'Fri', open: 18, click: 48 },
  { name: 'Sat', open: 23, click: 38 },
  { name: 'Sun', open: 34, click: 43 },
];

const teamData = [
  { id: 1, name: "Alice Freeman", role: "Frontend Dev", dept: "Engineering", status: "Active", email: "alice@example.com" },
  { id: 2, name: "Bob Smith", role: "Product Owner", dept: "Product", status: "Away", email: "bob@example.com" },
  { id: 3, name: "Charlie Kim", role: "Designer", dept: "Design", status: "Active", email: "ckim@example.com" },
  { id: 4, name: "Diana Prince", role: "Marketing Lead", dept: "Marketing", status: "Offline", email: "diana@example.com" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Payrolls Cost", value: 124500, icon: DollarSign, delta: "+12.5%", trend: "up" },
          { title: "Total Expense", value: 45231, icon: Wallet, delta: "-2.4%", trend: "down" },
          { title: "Pending Payments", value: 12000, icon: MoreHorizontal, delta: "0.0%", trend: "neutral" },
          { title: "Total Payrolls", value: 89, icon: Users, delta: "+4", trend: "up", isCount: true },
        ].map((kpi, i) => (
          <div key={i} className="bg-card border border-border rounded-xl p-5 hover:border-primary/50 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-primary/10 rounded-lg text-primary">
                <kpi.icon className="size-5" />
              </div>
              <span className={cn(
                "text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1",
                kpi.trend === 'up' ? "bg-emerald-500/10 text-emerald-500" :
                kpi.trend === 'down' ? "bg-rose-500/10 text-rose-500" :
                "bg-yellow-500/10 text-yellow-500"
              )}>
                {kpi.trend === 'up' && <ArrowUp className="size-3" />}
                {kpi.trend === 'down' && <ArrowDown className="size-3" />}
                {kpi.trend === 'neutral' && <Minus className="size-3" />}
                {kpi.delta}
              </span>
            </div>
            <div className="space-y-1">
              <h3 className="text-2xl font-bold tracking-tight">
                {kpi.isCount ? kpi.value : formatCurrency(kpi.value)}
              </h3>
              <p className="text-sm text-muted-foreground">{kpi.title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Performance */}
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-lg">Sales Performance</h3>
            <select className="bg-muted text-sm rounded-md px-2 py-1 border-none focus:ring-0">
              <option>Last 12 Months</option>
              <option>Last 6 Months</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="hsl(var(--muted-foreground))" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  dy={10}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip 
                  cursor={{fill: 'hsl(var(--muted)/0.2)'}}
                  contentStyle={{ backgroundColor: 'hsl(var(--popover))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                  itemStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Bar 
                  dataKey="sales" 
                  fill="url(#colorSales)" 
                  radius={[4, 4, 0, 0]} 
                  barSize={32}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Email Metrics */}
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-lg">Email Metrics</h3>
            <button className="text-xs text-primary hover:underline">View Report</button>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={emailData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="hsl(var(--muted-foreground))" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  dy={10}
                />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--popover))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                  itemStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="open" 
                  stroke="hsl(var(--chart-2))" 
                  strokeWidth={3} 
                  dot={{r: 4, fill: "hsl(var(--background))", strokeWidth: 2}} 
                  activeDot={{r: 6}}
                />
                <Line 
                  type="monotone" 
                  dataKey="click" 
                  stroke="hsl(var(--chart-1))" 
                  strokeWidth={3} 
                  dot={{r: 4, fill: "hsl(var(--background))", strokeWidth: 2}} 
                  activeDot={{r: 6}}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-[hsl(var(--chart-2))]"></span>
              <span className="text-muted-foreground">Open Rate</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-[hsl(var(--chart-1))]"></span>
              <span className="text-muted-foreground">Click Rate</span>
            </div>
          </div>
        </div>
      </div>

      {/* Team Directory Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="p-6 border-b border-border flex justify-between items-center">
          <h3 className="font-semibold text-lg">Team Directory</h3>
          <button className="text-sm font-medium text-primary hover:text-primary/80">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground font-medium">
              <tr>
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {teamData.map((member) => (
                <tr key={member.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="size-9 rounded-full bg-secondary overflow-hidden">
                        <img src={`https://picsum.photos/seed/${member.id}/200`} alt={member.name} className="size-full object-cover" />
                      </div>
                      <div>
                        <div className="font-medium">{member.name}</div>
                        <div className="text-xs text-muted-foreground">{member.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{member.role}</td>
                  <td className="px-6 py-4 text-muted-foreground">{member.dept}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-0.5 rounded-full text-xs font-medium border",
                      member.status === 'Active' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                      member.status === 'Away' ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" :
                      "bg-muted text-muted-foreground border-border"
                    )}>
                      {member.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-muted rounded-md text-muted-foreground hover:text-foreground">
                      <MoreHorizontal className="size-4" />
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
