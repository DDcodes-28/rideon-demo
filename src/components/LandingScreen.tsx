import React from 'react';
import {CornerDownRight} from 'lucide-react';
import {RideOnLogo} from './RideOnLogo';
import {ASSETS} from '../data/seedData';
import {Screen} from '../types';
import {CarImage} from './Illustrations';

interface LandingScreenProps {
  onNavigate: (screen: Screen) => void;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({onNavigate}) => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#DCE5F2] flex flex-col">
      {/* Full-bleed studio hero background */}
      <div className="absolute inset-0">
        <CarImage
          src={ASSETS.heroSedan}
          alt="Royal blue luxury sedan on smooth studio road"
          className="w-full h-full object-cover object-center lg:object-[68%_55%]"
        />
        {/* Soft white-blue gradient wash on left for guaranteed headline contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(244,248,255,0.94) 0%, rgba(235,242,253,0.78) 38%, rgba(220,232,250,0.16) 66%, rgba(12,33,66,0.12) 100%)',
          }}
        />
      </div>

      {/* Top Left Logo */}
      <header className="relative z-10 px-6 sm:px-10 lg:px-14 pt-6 sm:pt-8 flex items-center justify-between">
        <RideOnLogo size="lg" />
      </header>

      {/* Main Hero Content */}
      <main className="relative z-10 flex-1 flex flex-col justify-between px-6 sm:px-10 lg:px-14 pt-10 sm:pt-14 lg:pt-16 pb-8 sm:pb-12">
        <div className="max-w-xl">
          <h1 className="font-[Outfit] font-extrabold tracking-tight leading-[1.06] text-[clamp(2.75rem,5.5vw,4.75rem)]">
            <span className="block text-[#0B177F]">Your Journey,</span>
            <span className="block text-[#0066FF] mt-1">Your Way.</span>
          </h1>

          <p className="mt-6 sm:mt-8 flex items-center gap-2.5 text-lg sm:text-[22px] font-bold text-[#0D1A2B]">
            <CornerDownRight className="w-6 h-6 text-[#0D1A2B] shrink-0" strokeWidth={2.5} />
            <span>Find the perfect car for every journey.</span>
          </p>

          <div className="mt-10 sm:mt-14 flex flex-col gap-4 max-w-[260px]">
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="h-[58px] px-8 rounded-full bg-[#1C418A] hover:bg-[#143370] text-white text-xl font-bold tracking-wide shadow-lg shadow-[#0C2142]/20 transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => onNavigate('signup')}
              className="h-[58px] px-8 rounded-full bg-[#1C418A] hover:bg-[#143370] text-white text-xl font-bold tracking-wide shadow-lg shadow-[#0C2142]/20 transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0"
            >
              Sign Up
            </button>
          </div>
        </div>

        {/* Bottom Row: subtle Explore link & Admin Login button */}
        <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="text-sm font-semibold text-[#0C2142] hover:text-[#0066FF] underline underline-offset-4 transition-colors self-start"
          >
            Browse Fleet as Guest
          </button>

          <button
            type="button"
            onClick={() => onNavigate('admin-login')}
            className="h-[54px] px-9 rounded-full bg-[#1C418A] hover:bg-[#143370] text-white text-lg font-bold shadow-lg shadow-[#0C2142]/25 transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 self-end sm:self-auto"
          >
            Admin Login
          </button>
        </div>
      </main>
    </div>
  );
};
