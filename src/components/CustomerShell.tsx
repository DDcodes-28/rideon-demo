import React, {useState} from 'react';
import {
  Home,
  Calendar,
  User,
  LogOut,
  Search,
  Menu,
  X,
} from 'lucide-react';
import {RideOnLogo} from './RideOnLogo';
import {Screen} from '../types';

interface CustomerShellProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  showSearchBar?: boolean;
  children: React.ReactNode;
}

export const CustomerShell: React.FC<CustomerShellProps> = ({
  activeScreen,
  onNavigate,
  onLogout,
  searchQuery = '',
  onSearchChange,
  showSearchBar = true,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: {
    id: string;
    label: string;
    icon: React.ReactNode;
    target: Screen;
    active: boolean;
  }[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <Home className="w-[18px] h-[18px]" />,
      target: 'dashboard',
      active: activeScreen === 'dashboard' || activeScreen === 'listings',
    },
    {
      id: 'my-bookings',
      label: 'My Bookings',
      icon: <Calendar className="w-[18px] h-[18px]" />,
      target: 'my-bookings',
      active:
        activeScreen === 'my-bookings' ||
        activeScreen === 'booking' ||
        activeScreen === 'payment' ||
        activeScreen === 'confirmation',
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: <User className="w-[18px] h-[18px]" />,
      target: 'profile',
      active: activeScreen === 'profile',
    },
  ];

  const handleNav = (screen: Screen) => {
    setMobileMenuOpen(false);
    onNavigate(screen);
  };

  return (
    <div className="min-h-screen flex bg-[#F8FAFF] text-[#0C2142]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-[232px] shrink-0 bg-[#FFFFFF] border-r border-[#E4ECF7] sticky top-0 h-screen">
        <div className="px-6 pt-6 pb-8">
          <RideOnLogo onClick={() => handleNav('dashboard')} size="md" />
        </div>

        <nav className="flex flex-col gap-1.5 px-3" aria-label="Customer navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.target)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-[15px] font-medium whitespace-nowrap transition-all duration-150 ${
                item.active
                  ? 'bg-[#1248A8] text-white shadow-sm'
                  : 'text-[#445B7C] hover:bg-[#EEF4FC] hover:text-[#0C2142]'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}

          <button
            type="button"
            onClick={onLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-[15px] font-medium text-[#445B7C] hover:bg-[#FEECEE] hover:text-[#B42318] transition-colors mt-1 whitespace-nowrap"
          >
            <LogOut className="w-[18px] h-[18px]" />
            <span>Logout</span>
          </button>
        </nav>
      </aside>

      {/* Mobile Header + Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0C2142]/40 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 w-[260px] bg-white h-full flex flex-col shadow-xl">
            <div className="flex items-center justify-between px-5 py-5 border-b border-[#E4ECF7]">
              <RideOnLogo onClick={() => handleNav('dashboard')} size="sm" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg text-[#445B7C] hover:bg-[#EEF4FC]"
                aria-label="Close navigation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-1.5 p-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.target)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-[15px] font-medium whitespace-nowrap ${
                    item.active
                      ? 'bg-[#1248A8] text-white'
                      : 'text-[#445B7C] hover:bg-[#EEF4FC]'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onLogout();
                }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-[15px] font-medium text-[#445B7C] hover:bg-[#FEECEE] hover:text-[#B42318] mt-1 whitespace-nowrap"
              >
                <LogOut className="w-[18px] h-[18px]" />
                <span>Logout</span>
              </button>
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col bg-white">
        <header
          className={`sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#EAF0F8] px-4 sm:px-8 py-3.5 items-center gap-4 ${
            showSearchBar ? 'flex' : 'flex lg:hidden'
          }`}
        >
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-1 rounded-lg text-[#0C2142] hover:bg-[#EEF4FC] shrink-0"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="lg:hidden shrink-0">
              <RideOnLogo onClick={() => handleNav('dashboard')} size="sm" />
            </div>

            {showSearchBar && (
              <div className="relative flex-1 max-w-[440px]">
                <Search className="w-4 h-4 text-[#5A7194] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    onSearchChange?.(e.target.value);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && activeScreen !== 'listings') {
                      onNavigate('listings');
                    }
                  }}
                  placeholder="Search Cars"
                  aria-label="Search cars"
                  className="w-full h-10 pl-10 pr-4 rounded-full bg-[#E8EEF7] text-sm text-[#0C2142] placeholder:text-[#5A7194] border border-transparent focus:border-[#1449A8] focus:bg-white focus:outline-none transition-all"
                />
              </div>
            )}
          </header>

        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
};
