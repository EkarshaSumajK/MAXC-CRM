import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  FolderKanban,
  Calendar,
  Briefcase,
  Settings,
  Bell,
  Search,
  Menu,
  MessageSquare,
  Users,
  FileText,
  CreditCard,
  UserPlus,
  BarChart,
  HelpCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Mail,
  Plus
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { BRAND } from "@/lib/constants";

// Types
export type ViewType = 
  | 'dashboard'
  | 'projects'
  | 'calendar'
  | 'leave-management'
  | 'settings'
  | 'notifications'
  | 'performance'
  | 'payrolls'
  | 'invoices'
  | 'employees'
  | 'recruitment'
  | 'help-center';

interface CRMLayoutProps {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  children: React.ReactNode;
}

interface NavItem {
  id: ViewType;
  label: string;
  icon: React.ElementType;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'calendar', label: 'Calendar', icon: Calendar },
  { id: 'leave-management', label: 'Leave Mgmt', icon: Briefcase },
  { id: 'employees', label: 'Employees', icon: Users },
  { id: 'performance', label: 'Performance', icon: BarChart },
  { id: 'payrolls', label: 'Payrolls', icon: CreditCard },
  { id: 'invoices', label: 'Invoices', icon: FileText },
  { id: 'recruitment', label: 'Recruitment', icon: UserPlus },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'help-center', label: 'Help Center', icon: HelpCircle },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function CRMLayout({ currentView, setCurrentView, children }: CRMLayoutProps) {
  const isMobile = useIsMobile();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Toggle sidebar with keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'b') {
        e.preventDefault();
        setSidebarOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close sidebar on mobile route change simulation
  useEffect(() => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  }, [currentView, isMobile]);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar Overlay for Mobile */}
      {isMobile && sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-border bg-card/50 backdrop-blur-xl transition-all duration-300 ease-in-out md:relative",
          sidebarOpen ? "w-64 translate-x-0" : "-translate-x-full w-0 md:translate-x-0 md:w-20"
        )}
      >
        {/* Brand Header */}
        <div className="flex items-center h-16 px-4 border-b border-border">
          <div className="flex items-center justify-center size-8 rounded-lg bg-primary text-primary-foreground font-bold text-xl mr-3 shrink-0">
            {BRAND.initial}
          </div>
          <span className={cn(
            "font-semibold text-lg tracking-tight whitespace-nowrap overflow-hidden transition-all duration-300",
            sidebarOpen ? "opacity-100 w-auto" : "opacity-0 w-0 md:hidden"
          )}>
            {BRAND.name}
          </span>
        </div>

        {/* Sidebar Search */}
        {sidebarOpen && (
          <div className="p-4 pb-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full h-9 pl-9 pr-4 rounded-md bg-muted/50 border-none text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        )}

        {/* Nav Items */}
        <nav className="flex-1 overflow-y-auto py-4 space-y-1 px-2 scrollbar-thin">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={cn(
                "flex items-center w-full px-3 py-2.5 rounded-md text-sm font-medium transition-colors group",
                currentView === item.id 
                  ? "bg-primary/10 text-primary" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
              title={!sidebarOpen ? item.label : undefined}
            >
              <item.icon className={cn(
                "size-5 shrink-0 transition-colors",
                currentView === item.id ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
              )} />
              <span className={cn(
                "ml-3 whitespace-nowrap overflow-hidden transition-all duration-300",
                sidebarOpen ? "opacity-100 w-auto" : "opacity-0 w-0 md:hidden"
              )}>
                {item.label}
              </span>
              {item.id === 'notifications' && (
                <span className={cn(
                  "ml-auto flex size-2 rounded-full bg-destructive transition-all",
                  sidebarOpen ? "opacity-100" : "opacity-0 md:hidden"
                )} />
              )}
            </button>
          ))}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-border">
          <button className={cn(
            "flex items-center w-full px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors",
            !sidebarOpen && "justify-center px-0"
          )}>
            <LogOut className="size-5 shrink-0" />
            <span className={cn(
              "ml-3 whitespace-nowrap overflow-hidden transition-all",
              sidebarOpen ? "opacity-100 w-auto" : "opacity-0 w-0 md:hidden"
            )}>
              Logout
            </span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-background">
        {/* Top Bar */}
        <header className="h-16 border-b border-border bg-background/80 backdrop-blur-md flex items-center justify-between px-4 sm:px-6 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
              aria-label="Toggle Sidebar"
            >
              <Menu className="size-5" />
            </button>
            <h1 className="text-lg font-semibold capitalize hidden sm:block">
              {currentView.replace('-', ' ')}
            </h1>
            
            {/* Segmented Ghost Buttons */}
            <div className="hidden md:flex bg-muted/30 rounded-lg p-0.5 ml-4">
              {['Overview', 'Order', 'Sales'].map((tab) => (
                <button 
                  key={tab}
                  className="px-3 py-1 text-xs font-medium rounded-md text-muted-foreground hover:bg-background/50 hover:text-foreground transition-all hover:shadow-sm"
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            {/* Right Search */}
            <div className="relative hidden md:block">
              <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search anything..."
                className="w-48 lg:w-64 h-9 pl-9 pr-4 rounded-full bg-muted/30 border border-transparent focus:border-border text-sm transition-all focus:w-72 focus:outline-none"
              />
            </div>

            {/* Icons */}
            <button className="relative p-2 rounded-full hover:bg-muted text-muted-foreground transition-colors">
              <Mail className="size-5" />
            </button>
            <button 
              className="relative p-2 rounded-full hover:bg-muted text-muted-foreground transition-colors"
              onClick={() => setCurrentView('notifications')}
            >
              <Bell className="size-5" />
              <span className="absolute top-2 right-2 size-2 bg-destructive rounded-full border-2 border-background" />
            </button>

            {/* Invite Button */}
            <button className="hidden sm:flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-1.5 rounded-full text-sm font-medium transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-primary">
              <Plus className="size-4" />
              <span>Invite</span>
            </button>

            {/* User Avatar */}
            <div className="size-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 ring-2 ring-background cursor-pointer hover:ring-border transition-all">
              <img 
                src="https://picsum.photos/100/100" 
                alt="User" 
                className="size-full rounded-full object-cover opacity-90 hover:opacity-100" 
              />
            </div>
          </div>
        </header>

        {/* Page Content Scroller */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 scrollbar-hide">
          <div className="max-w-7xl mx-auto w-full space-y-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}