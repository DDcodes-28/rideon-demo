import React, {useMemo, useState} from 'react';
import {
  ArrowRight,
  Fuel,
  Users,
  Cog,
  CalendarCheck,
  Search,
} from 'lucide-react';
import {Car, FuelType, Screen, VehicleCategory} from '../types';
import {ASSETS, formatINR} from '../data/seedData';
import {CarImage} from './Illustrations';

interface CarCardProps {
  car: Car;
  onSelect: (car: Car) => void;
}

const CarCard: React.FC<CarCardProps> = ({car, onSelect}) => (
  <article className="bg-white rounded-2xl border border-[#E5ECF7] shadow-[0_6px_24px_rgba(12,33,66,0.06)] hover:shadow-[0_12px_32px_rgba(12,33,66,0.10)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col overflow-hidden">
    <button
      type="button"
      onClick={() => onSelect(car)}
      className="w-full aspect-[16/10] bg-white flex items-center justify-center px-5 pt-4 pb-2 focus-visible:outline-none"
      aria-label={`View ${car.name} details`}
    >
      <CarImage
        src={car.image}
        alt={car.name}
        className="w-full h-full object-contain transition-transform duration-200 hover:scale-[1.03]"
      />
    </button>

    <div className="px-5 pb-5 pt-2 flex flex-col flex-1">
      <h3 className="font-[Outfit] text-[19px] font-bold text-[#0C2142] leading-snug">
        {car.name}
      </h3>
      <p className="mt-1 text-[16px] font-semibold text-[#546B8E] tabular-nums">
        {formatINR(car.pricePerDay)} / day
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12px] font-semibold text-[#0C2142]">
        <span className="inline-flex items-center gap-1 whitespace-nowrap">
          <Fuel className="w-3.5 h-3.5 text-[#0C2142]" />
          {car.fuelType}
        </span>
        <span className="inline-flex items-center gap-1 whitespace-nowrap">
          <Users className="w-3.5 h-3.5 text-[#0C2142]" />
          {car.seats} Seats
        </span>
        <span className="inline-flex items-center gap-1 whitespace-nowrap">
          <Cog className="w-3.5 h-3.5 text-[#0C2142]" />
          {car.transmission}
        </span>
      </div>

      <button
        type="button"
        onClick={() => onSelect(car)}
        className="mt-5 w-full h-[40px] rounded-lg bg-[#2136F0] hover:bg-[#1728C9] text-white text-[14px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
      >
        <span>Book Now</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  </article>
);

interface DashboardScreenProps {
  cars: Car[];
  bookingCount: number;
  onSelectCar: (car: Car) => void;
  onNavigate: (screen: Screen) => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  cars,
  bookingCount,
  onSelectCar,
  onNavigate,
}) => {
  // Show the 3 flagship cards matching the Figma dashboard layout
  const featuredCars = useMemo(() => {
    const flagged = cars.filter((c) => c.featured);
    return (flagged.length >= 3 ? flagged : cars).slice(0, 3);
  }, [cars]);

  return (
    <div className="px-4 sm:px-8 py-6 max-w-[1160px] mx-auto space-y-7">
      {/* Welcome Banner */}
      <section className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#EEF4FF] via-[#E5F0FF] to-[#CCE0FF] border border-[#DCE8FA] grid grid-cols-1 md:grid-cols-12 items-center min-h-[220px]">
        <div className="md:col-span-6 p-7 sm:p-10 z-10">
          <h1 className="font-[Outfit] text-[clamp(2rem,3vw,2.6rem)] font-extrabold text-[#0C2142] tracking-tight leading-tight">
            Welcome Back!
          </h1>
          <p className="mt-2.5 text-[16px] text-[#4C6282]">
            Find your perfect ride for every journey.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('listings')}
            className="mt-7 h-[46px] px-7 rounded-xl bg-[#1449A8] hover:bg-[#0F3A8A] text-white text-[15px] font-semibold inline-flex items-center gap-2 shadow-sm transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap"
          >
            <span>Browse Cars</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="md:col-span-6 h-[190px] md:h-full relative overflow-hidden">
          <CarImage
            src={ASSETS.heroSedan}
            alt="Royal blue luxury coupe"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="hidden md:block absolute inset-y-0 left-0 w-20 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, #E5F0FF 0%, rgba(229,240,255,0) 100%)',
            }}
          />
        </div>
      </section>

      {/* Available Cars */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-[Outfit] text-[22px] font-bold text-[#0C2142]">
            Available Cars
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('listings')}
            className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#1449A8] hover:text-[#0B3280] transition-colors whitespace-nowrap"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCars.map((car) => (
            <CarCard key={car.id} car={car} onSelect={onSelectCar} />
          ))}
        </div>
      </section>

      {/* My Bookings Promo Strip */}
      <section className="rounded-2xl bg-[#ECF2FE] border border-[#DCE6F8] px-6 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-[#DCE8FF] flex items-center justify-center text-[#1B3BF0] shrink-0">
            <CalendarCheck className="w-8 h-8" strokeWidth={2} />
          </div>
          <div>
            <h2 className="font-[Outfit] text-[20px] font-bold text-[#0C2142]">
              My Bookings
            </h2>
            <p className="text-[14px] text-[#4B6183] mt-0.5 tabular-nums">
              {bookingCount > 0
                ? `You have ${bookingCount} ${bookingCount === 1 ? 'reservation' : 'reservations'} in your account`
                : 'Check your upcoming bookings here'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('my-bookings')}
          className="h-[44px] px-6 rounded-xl bg-[#1449A8] hover:bg-[#0F3A8A] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-1.5 shadow-sm transition-colors whitespace-nowrap shrink-0"
        >
          <span>View Bookings</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
};

interface CarListingsScreenProps {
  cars: Car[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectCar: (car: Car) => void;
}

export const CarListingsScreen: React.FC<CarListingsScreenProps> = ({
  cars,
  searchQuery,
  onSearchChange,
  onSelectCar,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'All' | VehicleCategory>('All');
  const [fuelFilter, setFuelFilter] = useState<'All' | FuelType>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const filteredCars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = cars.filter((car) => {
      const matchesSearch =
        !q ||
        car.name.toLowerCase().includes(q) ||
        car.brand.toLowerCase().includes(q) ||
        car.category.toLowerCase().includes(q) ||
        car.fuelType.toLowerCase().includes(q);
      const matchesCat = categoryFilter === 'All' || car.category === categoryFilter;
      const matchesFuel = fuelFilter === 'All' || car.fuelType === fuelFilter;
      return matchesSearch && matchesCat && matchesFuel;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.pricePerDay - b.pricePerDay);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.pricePerDay - a.pricePerDay);
    }
    return list;
  }, [cars, searchQuery, categoryFilter, fuelFilter, sortBy]);

  const categories: ('All' | VehicleCategory)[] = ['All', 'Sedan', 'SUV', 'Luxury'];
  const fuels: ('All' | FuelType)[] = ['All', 'Petrol', 'Diesel', 'Hybrid', 'Electric'];

  return (
    <div className="px-4 sm:px-8 py-7 max-w-[1160px] mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-[Outfit] text-[30px] font-extrabold text-[#0C2142] tracking-tight">
            Explore Our Fleet
          </h1>
          <p className="text-[15px] text-[#546B8E] mt-1 tabular-nums">
            Showing {filteredCars.length} of {cars.length} vehicles available across Bengaluru.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <label htmlFor="fleet-sort" className="text-sm font-medium text-[#546B8E]">
            Sort:
          </label>
          <select
            id="fleet-sort"
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')
            }
            className="h-10 px-3 rounded-lg bg-[#F5F8FD] border border-[#D8E3F3] text-sm font-medium text-[#0C2142] focus:outline-none focus:border-[#1449A8]"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-[#E5ECF7]">
        <div
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EFF4FC] overflow-x-auto max-w-full"
          role="group"
          aria-label="Filter by vehicle type"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-4 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
                categoryFilter === cat
                  ? 'bg-white text-[#1449A8] shadow-sm'
                  : 'text-[#526888] hover:text-[#0C2142]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-semibold text-[#546B8E]">Fuel:</span>
          {fuels.map((fuel) => (
            <button
              key={fuel}
              type="button"
              onClick={() => setFuelFilter(fuel)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                fuelFilter === fuel
                  ? 'bg-[#1449A8] text-white border-[#1449A8]'
                  : 'bg-white text-[#4A6080] border-[#D8E3F3] hover:border-[#1449A8]'
              }`}
            >
              {fuel}
            </button>
          ))}
        </div>
      </div>

      {filteredCars.length === 0 ? (
        <div className="py-16 text-center rounded-2xl border border-dashed border-[#CBD8EB] bg-[#F8FAFF]">
          <Search className="w-8 h-8 text-[#7C93B4] mx-auto mb-3" />
          <p className="text-lg font-bold text-[#0C2142]">No vehicles match your filters</p>
          <p className="text-sm text-[#546B8E] mt-1">
            Try clearing your search or selecting another category.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              setCategoryFilter('All');
              setFuelFilter('All');
            }}
            className="mt-5 px-5 py-2.5 rounded-lg bg-[#1449A8] text-white text-sm font-semibold hover:bg-[#0F3A8A]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCars.map((car) => (
            <CarCard key={car.id} car={car} onSelect={onSelectCar} />
          ))}
        </div>
      )}
    </div>
  );
};
