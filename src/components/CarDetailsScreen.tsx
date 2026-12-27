import React, {useState} from 'react';
import {ArrowLeft, Calendar} from 'lucide-react';
import {RideOnLogo} from './RideOnLogo';
import {CarImage} from './Illustrations';
import {Car, Screen} from '../types';
import {calculateDays, formatINR} from '../data/seedData';

interface CarDetailsScreenProps {
  car: Car;
  initialPickupDate: string;
  initialReturnDate: string;
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
  onProceedToBooking: (pickupDate: string, returnDate: string) => void;
}

export const CarDetailsScreen: React.FC<CarDetailsScreenProps> = ({
  car,
  initialPickupDate,
  initialReturnDate,
  onBack,
  onNavigate,
  onProceedToBooking,
}) => {
  const [pickupDate, setPickupDate] = useState(initialPickupDate);
  const [returnDate, setReturnDate] = useState(initialReturnDate);
  const [error, setError] = useState('');

  const rentalDays = calculateDays(pickupDate, returnDate);

  const handleBookNow = () => {
    if (!pickupDate || !returnDate) {
      setError('Please select both a pickup date and a return date.');
      return;
    }
    if (rentalDays <= 0) {
      setError('Return date must be at least one day after the pickup date.');
      return;
    }
    setError('');
    onProceedToBooking(pickupDate, returnDate);
  };

  return (
    <div className="min-h-screen bg-white text-[#0C2142] flex flex-col">
      {/* Clean top brand header matching Figma */}
      <header className="px-6 sm:px-10 pt-6 pb-2 flex items-center justify-between max-w-[1440px] w-full mx-auto">
        <RideOnLogo onClick={() => onNavigate('dashboard')} size="md" />
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1449A8] hover:text-[#0B3280] transition-colors whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Fleet</span>
        </button>
      </header>

      <main className="flex-1 w-full max-w-[1260px] mx-auto px-6 sm:px-10 pb-14 flex flex-col justify-center">
        {/* Large centered studio showcase */}
        <div className="w-full max-w-[700px] mx-auto aspect-[16/9] flex items-center justify-center bg-white my-2 sm:my-4">
          <CarImage
            src={car.image}
            alt={car.name}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Details & Booking Controls */}
        <section className="mt-2 sm:mt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h1 className="font-[Outfit] text-[clamp(2rem,3.6vw,2.9rem)] font-extrabold text-[#0B1C3A] tracking-tight leading-tight">
              {car.name}
            </h1>
            {car.availability === 'Booked' && (
              <span className="text-sm font-semibold text-[#1449A8]">
                Limited Availability · Reserve for upcoming dates
              </span>
            )}
          </div>

          <p className="mt-2 tabular-nums">
            <span className="font-[Outfit] text-[28px] font-bold text-[#1449A8]">
              {formatINR(car.pricePerDay)}
            </span>
            <span className="text-[15px] text-[#5B7090] ml-1.5">/ day</span>
          </p>

          <p className="mt-4 text-[15px] font-semibold text-[#0C2142] flex flex-wrap items-center gap-x-3.5 gap-y-1">
            <span>{car.fuelType}</span>
            <span className="text-[#CBD5E1]" aria-hidden="true">
              |
            </span>
            <span>{car.seats} Seats</span>
            <span className="text-[#CBD5E1]" aria-hidden="true">
              |
            </span>
            <span>{car.transmission}</span>
          </p>

          <p className="mt-5 text-[16px] sm:text-[17px] text-[#1A2B45] leading-relaxed max-w-[920px]">
            {car.description}
          </p>

          <hr className="my-7 border-[#E2E8F0]" />

          {/* Pickup & Return Date Pickers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="pickup-date"
                className="block text-[14px] font-bold text-[#0C2142] mb-2"
              >
                Pickup Date
              </label>
              <div className="relative">
                <input
                  id="pickup-date"
                  type="date"
                  value={pickupDate}
                  onChange={(e) => {
                    setPickupDate(e.target.value);
                    setError('');
                  }}
                  className="w-full h-[52px] pl-4 pr-4 rounded-xl border border-[#CBD5E1] bg-white text-[15px] text-[#0C2142] tabular-nums focus:outline-none focus:border-[#1449A8] focus:ring-2 focus:ring-[#1449A8]/15"
                />
                <Calendar className="w-4 h-4 text-[#64748B] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none hidden" />
              </div>
            </div>

            <div>
              <label
                htmlFor="return-date"
                className="block text-[14px] font-bold text-[#0C2142] mb-2"
              >
                Return Date
              </label>
              <div className="relative">
                <input
                  id="return-date"
                  type="date"
                  value={returnDate}
                  min={pickupDate || undefined}
                  onChange={(e) => {
                    setReturnDate(e.target.value);
                    setError('');
                  }}
                  className="w-full h-[52px] pl-4 pr-4 rounded-xl border border-[#CBD5E1] bg-white text-[15px] text-[#0C2142] tabular-nums focus:outline-none focus:border-[#1449A8] focus:ring-2 focus:ring-[#1449A8]/15"
                />
              </div>
            </div>
          </div>

          {rentalDays > 0 && (
            <p className="mt-3 text-sm font-medium text-[#526888] tabular-nums">
              Estimated total: <strong className="text-[#0C2142]">{formatINR(rentalDays * car.pricePerDay)}</strong> for {rentalDays}{' '}
              {rentalDays === 1 ? 'day' : 'days'}
            </p>
          )}

          {error && (
            <p
              role="alert"
              className="mt-4 text-sm font-medium text-[#B42318] bg-[#FEECEE] border border-[#FBC7CC] rounded-xl px-4 py-2.5"
            >
              {error}
            </p>
          )}

          <button
            type="button"
            onClick={handleBookNow}
            className="mt-6 w-full h-[58px] rounded-xl bg-[#1248A8] hover:bg-[#0D3987] text-white text-[18px] font-bold shadow-sm transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0"
          >
            Book Now
          </button>
        </section>
      </main>
    </div>
  );
};
