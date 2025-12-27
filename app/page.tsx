"use client";

import React, { useState } from 'react';
import { CRMLayout, ViewType } from '@/components/crm-layout';

// Page Components
import DashboardPage from '@/components/pages/dashboard';
import ProjectsPage from '@/components/pages/projects';
import CalendarPage from '@/components/pages/calendar';
import EmployeesPage from '@/components/pages/employees';
import PerformancePage from '@/components/pages/performance';
import InvoicesPage from '@/components/pages/invoices';
import PayrollsPage from '@/components/pages/payrolls';
import LeaveManagementPage from '@/components/pages/leave-management';
import RecruitmentPage from '@/components/pages/recruitment';
import NotificationsPage from '@/components/pages/notifications';
import HelpCenterPage from '@/components/pages/help-center';
import SettingsPage from '@/components/pages/settings';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <DashboardPage />;
      case 'projects': return <ProjectsPage />;
      case 'calendar': return <CalendarPage />;
      case 'employees': return <EmployeesPage />;
      case 'performance': return <PerformancePage />;
      case 'invoices': return <InvoicesPage />;
      case 'payrolls': return <PayrollsPage />;
      case 'leave-management': return <LeaveManagementPage />;
      case 'recruitment': return <RecruitmentPage />;
      case 'notifications': return <NotificationsPage />;
      case 'help-center': return <HelpCenterPage />;
      case 'settings': return <SettingsPage />;
      default: return <DashboardPage />;
    }
  };

  return (
    <CRMLayout currentView={currentView} setCurrentView={setCurrentView} children={renderView()} />
  );
}