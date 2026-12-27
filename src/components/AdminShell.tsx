import React, {useState} from 'react';
import {
  LayoutGrid,
  CarFront,
  CalendarDays,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import {RideOnLogo} from './RideOnLogo';
import {Screen} from '../types';

interface AdminShellProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
  canvasBg?: string;
  children: React.ReactNode;
}

export const AdminShell: React.FC<AdminShellProps> = ({
  activeScreen,
  onNavigate,
  onLogout,
  canvasBg = 'bg-[#F4F8FE]',
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: {
    id: string;
    label: string;
    icon: React.ReactNode;
    target: Screen;
  }[] = [
    {
      id: 'admin-dashboard',
      label: 'Dashboard',
      icon: <LayoutGrid className="w-[18px] h-[18px]" />,
      target: 'admin-dashboard',
    },
    {
      id: 'admin-cars',
      label: 'Manage Cars',
      icon: <CarFront className="w-[18px] h-[18px]" />,
      target: 'admin-cars',
    },
    {
      id: 'admin-bookings',
      label: 'Manage Bookings',
      icon: <CalendarDays className="w-[18px] h-[18px]" />,
      target: 'admin-bookings',
    },
  ];

  const handleNav = (screen: Screen) => {
    setMobileMenuOpen(false);
    onNavigate(screen);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0C2142]">
      {/* Top Admin Header */}
      <header className="h-[64px] shrink-0 bg-white border-b border-[#E3EAF4] px-4 sm:px-6 flex items-center gap-4 sticky top-0 z-30">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="lg:hidden p-2 -ml-1 rounded-lg text-[#0C2142] hover:bg-[#EEF4FC]"
          aria-label="Open admin menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <RideOnLogo onClick={() => handleNav('admin-dashboard')} size="sm" />
        <div className="h-5 w-px bg-[#D5DFEE]" aria-hidden="true" />
        <span className="text-[15px] font-medium text-[#526582] whitespace-nowrap">
          Admin workspace
        </span>
      </header>

      <div className="flex-1 flex min-h-0">
        {/* Desktop Admin Sidebar */}
        <aside className="hidden lg:flex lg:flex-col w-[228px] shrink-0 bg-white border-r border-[#E3EAF4] justify-between sticky top-[64px] h-[calc(100vh-64px)]">
          <div className="px-3 pt-6">
            <p className="px-4 mb-3 text-[11px] font-semibold tracking-wider text-[#5A7194] uppercase">
              Menu
            </p>
            <nav className="flex flex-col gap-1" aria-label="Admin navigation">
              {navItems.map((item) => {
                const isActive = activeScreen === item.target;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.target)}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-[14px] font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-[#1248A8] text-white shadow-sm'
                        : 'text-[#314666] hover:bg-[#EEF4FC] hover:text-[#0C2142]'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-3 border-t border-[#E8EFF8]">
            <button
              type="button"
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-[14px] font-medium text-[#314666] hover:bg-[#FEECEE] hover:text-[#B42318] transition-colors whitespace-nowrap"
            >
              <LogOut className="w-[18px] h-[18px]" />
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* Mobile Admin Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-[#0C2142]/40 backdrop-blur-[2px]"
              onClick={() => setMobileMenuOpen(false)}
            />
            <aside className="relative z-10 w-[260px] bg-white h-full flex flex-col justify-between shadow-xl">
              <div>
                <div className="flex items-center justify-between px-5 py-4 border-b border-[#E3EAF4]">
                  <RideOnLogo onClick={() => handleNav('admin-dashboard')} size="sm" />
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 rounded-lg text-[#445B7C] hover:bg-[#EEF4FC]"
                    aria-label="Close admin menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="px-3 pt-5">
                  <p className="px-4 mb-2 text-[11px] font-semibold tracking-wider text-[#5A7194] uppercase">
                    Menu
                  </p>
                  <nav className="flex flex-col gap-1">
                    {navItems.map((item) => {
                      const isActive = activeScreen === item.target;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleNav(item.target)}
                          className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-[14px] font-medium whitespace-nowrap ${
                            isActive
                              ? 'bg-[#1248A8] text-white'
                              : 'text-[#314666] hover:bg-[#EEF4FC]'
                          }`}
                        >
                          {item.icon}
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>
              </div>
              <div className="p-3 border-t border-[#E8EFF8]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout();
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-[14px] font-medium text-[#314666] hover:bg-[#FEECEE] hover:text-[#B42318]"
                >
                  <LogOut className="w-[18px] h-[18px]" />
                  <span>Logout</span>
                </button>
              </div>
            </aside>
          </div>
        )}

        {/* Main Content Canvas */}
        <main className={`flex-1 min-w-0 ${canvasBg}`}>{children}</main>
      </div>
    </div>
  );
};
