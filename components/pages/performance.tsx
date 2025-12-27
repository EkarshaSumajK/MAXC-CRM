import React from 'react';
import { 
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { TrendingUp, TrendingDown, Award, Target } from 'lucide-react';

const performanceData = [
  { month: 'Jan', score: 65 },
  { month: 'Feb', score: 72 },
  { month: 'Mar', score: 68 },
  { month: 'Apr', score: 85 },
  { month: 'May', score: 82 },
  { month: 'Jun', score: 90 },
];

const goalsData = [
  { name: 'Sales', achieved: 85, target: 100 },
  { name: 'Dev', achieved: 92, target: 100 },
  { name: 'Marketing', achieved: 78, target: 100 },
  { name: 'Support', achieved: 88, target: 100 },
];

export default function PerformancePage() {
  return (
    <div className="space-y-6 animate-in zoom-in-95 duration-500">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Avg. Performance", value: "87%", icon: TrendingUp, color: "text-emerald-500" },
          { title: "Goals Met", value: "12/15", icon: Target, color: "text-blue-500" },
          { title: "Top Performer", value: "Design Team", icon: Award, color: "text-amber-500" },
          { title: "Needs Attention", value: "2 Employees", icon: TrendingDown, color: "text-rose-500" },
        ].map((item, i) => (
          <div key={i} className="bg-card border border-border p-6 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-medium">{item.title}</p>
              <h3 className="text-2xl font-bold mt-1">{item.value}</h3>
            </div>
            <div className={`p-3 rounded-full bg-muted/50 ${item.color}`}>
              <item.icon className="size-6" />
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="font-semibold text-lg mb-6">Performance Trend</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" axisLine={false} tickLine={false} dy={10} />
                <YAxis stroke="hsl(var(--muted-foreground))" axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--popover))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                />
                <Area type="monotone" dataKey="score" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="font-semibold text-lg mb-6">Department Goals</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={goalsData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" axisLine={false} tickLine={false} hide />
                <YAxis dataKey="name" type="category" stroke="hsl(var(--muted-foreground))" axisLine={false} tickLine={false} width={80} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ backgroundColor: 'hsl(var(--popover))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                />
                <Bar dataKey="target" stackId="a" fill="hsl(var(--muted))" radius={[0, 4, 4, 0]} barSize={20} />
                <Bar dataKey="achieved" stackId="a" fill="hsl(var(--chart-2))" radius={[4, 0, 0, 4]} barSize={20} className="-ml-full" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Team Performance List */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h3 className="font-semibold text-lg mb-4">Individual Performance</h3>
        <div className="space-y-4">
          {[
            { name: "Alice Freeman", role: "Frontend Lead", score: 98, grade: "A+" },
            { name: "Bob Smith", role: "Product Manager", score: 92, grade: "A" },
            { name: "Charlie Kim", role: "Designer", score: 88, grade: "B+" },
          ].map((member, i) => (
            <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-muted/20 hover:bg-muted/40 transition-colors">
              <div className="flex items-center gap-4">
                <img src={`https://picsum.photos/seed/${i + 50}/100`} alt={member.name} className="size-10 rounded-full object-cover" />
                <div>
                  <h4 className="font-medium">{member.name}</h4>
                  <p className="text-xs text-muted-foreground">{member.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-8 flex-1 justify-end max-w-sm">
                <div className="w-full">
                  <div className="flex justify-between text-xs mb-1">
                    <span>Progress</span>
                    <span>{member.score}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${member.score}%` }} />
                  </div>
                </div>
                <div className="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold">
                  {member.grade}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
