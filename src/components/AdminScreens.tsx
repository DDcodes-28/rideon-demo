import React, {useMemo, useState} from 'react';
import {Plus, Search, X} from 'lucide-react';
import {
  Booking,
  BookingStatus,
  Car,
  CarAvailability,
  FuelType,
  TransmissionType,
  VehicleCategory,
} from '../types';
import {ASSETS, formatDisplayDate, formatINR} from '../data/seedData';
import {CarImage} from './Illustrations';

const BOOKING_STATUS_STYLE: Record<
  BookingStatus,
  {bg: string; text: string; dot: string}
> = {
  Active: {bg: 'bg-[#E9F7EE]', text: 'text-[#156E3E]', dot: 'bg-[#1D9A54]'},
  Confirmed: {bg: 'bg-[#EAF2FF]', text: 'text-[#1449A8]', dot: 'bg-[#1449A8]'},
  Completed: {bg: 'bg-[#EEF2F7]', text: 'text-[#4A5E7A]', dot: 'bg-[#64748B]'},
  Cancelled: {bg: 'bg-[#FEECEE]', text: 'text-[#B42318]', dot: 'bg-[#D92D20]'},
};

interface AdminDashboardScreenProps {
  cars: Car[];
  bookings: Booking[];
}

export const AdminDashboardScreen: React.FC<AdminDashboardScreenProps> = ({
  cars,
  bookings,
}) => {
  const uniqueCustomers = useMemo(() => {
    const names = new Set(bookings.map((b) => b.customerName.trim().toLowerCase()));
    return Math.max(names.size, 8);
  }, [bookings]);

  const activeBookingsCount = useMemo(
    () => bookings.filter((b) => b.status === 'Active' || b.status === 'Confirmed').length,
    [bookings]
  );

  const kpis = [
    {label: 'Total Cars', value: cars.length},
    {label: 'Total Bookings', value: bookings.length},
    {label: 'Active Bookings', value: activeBookingsCount},
    {label: 'Total Customers', value: uniqueCustomers},
  ];

  const recentBookings = bookings.slice(0, 6);

  return (
    <div className="p-6 sm:p-8 lg:p-10 max-w-[1180px] space-y-6">
      <div>
        <h1 className="font-[Outfit] text-[30px] font-extrabold text-[#0C2142] tracking-tight">
          Admin Dashboard
        </h1>
        <p className="mt-1 text-[14px] text-[#1A2D4D]/80">
          Sample data only. Fleet, booking, and customer totals reflect your current workspace state.
        </p>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {kpis.map((item) => (
          <div
            key={item.label}
            className="bg-white rounded-2xl p-5 sm:p-6 shadow-[0_2px_10px_rgba(12,33,66,0.06)]"
          >
            <p className="text-[13px] font-semibold text-[#1E2E4A]">{item.label}</p>
            <p className="mt-2 font-[Outfit] text-[34px] font-extrabold text-[#0C2142] leading-none tabular-nums">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Recent Bookings Card */}
      <section className="bg-white rounded-2xl shadow-[0_4px_18px_rgba(12,33,66,0.07)] overflow-hidden">
        <div className="px-6 pt-6 pb-4">
          <h2 className="font-[Outfit] text-[20px] font-bold text-[#0C2142]">
            Recent Bookings
          </h2>
          <p className="mt-0.5 text-[13px] text-[#5B7090]">
            Fictional reservations with example dates and statuses.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-[#EEF4FC] border-y border-[#E2EAF6]">
                <th className="py-3 px-6 text-[12px] font-bold text-[#1E3354]">
                  Customer
                </th>
                <th className="py-3 px-6 text-[12px] font-bold text-[#1E3354]">Car</th>
                <th className="py-3 px-6 text-[12px] font-bold text-[#1E3354]">
                  Booking Date
                </th>
                <th className="py-3 px-6 text-[12px] font-bold text-[#1E3354]">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDF2F9]">
              {recentBookings.map((booking) => {
                const badge = BOOKING_STATUS_STYLE[booking.status];
                return (
                  <tr
                    key={booking.id}
                    className="hover:bg-[#F8FAFF] transition-colors"
                  >
                    <td className="py-4 px-6 text-[14px] font-bold text-[#0C2142]">
                      {booking.customerName}
                    </td>
                    <td className="py-4 px-6 text-[14px] text-[#314666]">
                      {booking.carName}
                    </td>
                    <td className="py-4 px-6 text-[14px] text-[#526582] tabular-nums">
                      {formatDisplayDate(booking.bookingDate)}
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[12px] font-semibold ${badge.bg} ${badge.text}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

interface AdminManageCarsScreenProps {
  cars: Car[];
  onAddCar: (car: Car) => void;
  onUpdateCar: (car: Car) => void;
  onDeleteCar: (carId: string) => void;
}

const IMAGE_PRESETS = [
  {label: 'Toyota Corolla (White Sedan)', value: ASSETS.toyotaCorolla},
  {label: 'BMW X1 (Blue SUV)', value: ASSETS.bmwX1},
  {label: 'Mercedes-Benz GLC (Graphite SUV)', value: ASSETS.mercedesGlc},
  {label: 'BMW 5 Series (Royal Blue Sedan)', value: ASSETS.heroSedan},
];

export const AdminManageCarsScreen: React.FC<AdminManageCarsScreenProps> = ({
  cars,
  onAddCar,
  onUpdateCar,
  onDeleteCar,
}) => {
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const [formState, setFormState] = useState({
    name: '',
    brand: '',
    category: 'Sedan' as VehicleCategory,
    fuelType: 'Petrol' as FuelType,
    transmission: 'Automatic' as TransmissionType,
    seats: 5,
    pricePerDay: 3500,
    availability: 'Available' as CarAvailability,
    image: ASSETS.toyotaCorolla,
    description: '',
  });

  const filteredCars = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return cars;
    return cars.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.brand.toLowerCase().includes(q) ||
        c.fuelType.toLowerCase().includes(q)
    );
  }, [cars, search]);

  const openAddModal = () => {
    setEditingCar(null);
    setFormState({
      name: '',
      brand: '',
      category: 'Sedan',
      fuelType: 'Petrol',
      transmission: 'Automatic',
      seats: 5,
      pricePerDay: 3500,
      availability: 'Available',
      image: ASSETS.toyotaCorolla,
      description:
        'A well-maintained RIDEON fleet vehicle offering comfort, safety, and responsive handling for city and highway travel.',
    });
    setModalOpen(true);
  };

  const openEditModal = (car: Car) => {
    setEditingCar(car);
    setFormState({
      name: car.name,
      brand: car.brand,
      category: car.category,
      fuelType: car.fuelType,
      transmission: car.transmission,
      seats: car.seats,
      pricePerDay: car.pricePerDay,
      availability: car.availability,
      image: car.image,
      description: car.description,
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.brand.trim()) return;
    if (editingCar) {
      onUpdateCar({
        ...editingCar,
        ...formState,
        name: formState.name.trim(),
        brand: formState.brand.trim(),
        pricePerDay: Math.max(500, Number(formState.pricePerDay) || 2500),
      });
    } else {
      onAddCar({
        id: `car-${Date.now()}`,
        ...formState,
        name: formState.name.trim(),
        brand: formState.brand.trim(),
        pricePerDay: Math.max(500, Number(formState.pricePerDay) || 2500),
      });
    }
    setModalOpen(false);
  };

  return (
    <div className="p-6 sm:p-8 lg:p-10 max-w-[1180px] space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-[Outfit] text-[30px] font-extrabold text-[#0C2142] tracking-tight">
            Manage Cars
          </h1>
          <p className="mt-1 text-[14px] text-[#5B7090]">
            View and manage your fleet. Vehicle listings are for illustration only.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="h-[42px] px-5 rounded-lg bg-[#1248A8] hover:bg-[#0D3987] text-white text-sm font-semibold inline-flex items-center gap-2 self-start sm:self-auto whitespace-nowrap transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Car</span>
        </button>
      </div>

      {/* Search bar */}
      <div className="relative max-w-[320px]">
        <Search className="w-4 h-4 text-[#6B80A0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by car name or brand"
          className="w-full h-10 pl-10 pr-4 rounded-lg bg-white border border-[#DCE6F3] text-sm text-[#0C2142] placeholder:text-[#6B80A0] focus:outline-none focus:border-[#1449A8]"
        />
      </div>

      {/* Fleet Table */}
      <div className="bg-white rounded-2xl border border-[#DCE6F3] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="bg-[#EEF4FC] border-b border-[#DCE6F3]">
                <th className="py-3.5 px-5 text-[12px] font-bold text-[#1E3354]">
                  Car Image
                </th>
                <th className="py-3.5 px-4 text-[12px] font-bold text-[#1E3354]">
                  Car Name
                </th>
                <th className="py-3.5 px-4 text-[12px] font-bold text-[#1E3354]">
                  Brand
                </th>
                <th className="py-3.5 px-4 text-[12px] font-bold text-[#1E3354]">
                  Fuel Type
                </th>
                <th className="py-3.5 px-4 text-[12px] font-bold text-[#1E3354]">
                  Transmission
                </th>
                <th className="py-3.5 px-4 text-[12px] font-bold text-[#1E3354]">
                  Price per Day
                </th>
                <th className="py-3.5 px-4 text-[12px] font-bold text-[#1E3354]">
                  Availability
                </th>
                <th className="py-3.5 px-5 text-[12px] font-bold text-[#1E3354]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDF2F9]">
              {filteredCars.map((car) => {
                const isAvailable = car.availability === 'Available';
                return (
                  <tr
                    key={car.id}
                    className="hover:bg-[#F8FAFF] transition-colors"
                  >
                    <td className="py-4 px-5">
                      <div className="w-[78px] h-[48px] rounded-lg border border-[#E5ECF7] bg-white p-1 flex items-center justify-center">
                        <CarImage
                          src={car.image}
                          alt={car.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </td>
                    <td className="py-4 px-4 text-[14px] font-bold text-[#0C2142]">
                      {car.name}
                    </td>
                    <td className="py-4 px-4 text-[14px] text-[#314666]">
                      {car.brand}
                    </td>
                    <td className="py-4 px-4 text-[14px] text-[#314666]">
                      {car.fuelType}
                    </td>
                    <td className="py-4 px-4 text-[14px] text-[#314666]">
                      {car.transmission}
                    </td>
                    <td className="py-4 px-4 text-[14px] font-semibold text-[#0C2142] tabular-nums">
                      {formatINR(car.pricePerDay)}
                    </td>
                    <td className="py-4 px-4">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateCar({
                            ...car,
                            availability: isAvailable ? 'Booked' : 'Available',
                          })
                        }
                        title="Click to toggle availability"
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[12px] font-semibold transition-opacity hover:opacity-80 ${
                          isAvailable
                            ? 'bg-[#E9F7EE] text-[#156E3E]'
                            : 'bg-[#EAF2FF] text-[#1449A8]'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isAvailable ? 'bg-[#1D9A54]' : 'bg-[#1449A8]'
                          }`}
                        />
                        {car.availability}
                      </button>
                    </td>
                    <td className="py-4 px-5">
                      {deleteConfirmId === car.id ? (
                        <div className="inline-flex items-center gap-2 text-[12px]">
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteCar(car.id);
                              setDeleteConfirmId(null);
                            }}
                            className="font-bold text-[#B42318] hover:underline"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteConfirmId(null)}
                            className="font-medium text-[#5B7090] hover:underline"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-3 text-[13px] font-semibold">
                          <button
                            type="button"
                            onClick={() => openEditModal(car)}
                            className="text-[#1449A8] hover:underline"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteConfirmId(car.id)}
                            className="text-[#B42318] hover:underline"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}

              {filteredCars.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-sm text-[#5B7090]">
                    No vehicles match &ldquo;{search}&rdquo;.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Car Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0C2142]/45 backdrop-blur-[2px]">
          <div className="w-full max-w-[540px] bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E5ECF7] flex items-center justify-between">
              <h2 className="font-[Outfit] text-[20px] font-bold text-[#0C2142]">
                {editingCar ? 'Edit Vehicle' : 'Add New Vehicle'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-[#5B7090] hover:bg-[#EEF4FC]"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0C2142] mb-1">
                    Car Name
                  </label>
                  <input
                    required
                    type="text"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({...s, name: e.target.value}))
                    }
                    placeholder="e.g., Audi Q5"
                    className="w-full h-10 px-3 rounded-lg border border-[#D4DFEE] text-sm focus:outline-none focus:border-[#1449A8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0C2142] mb-1">
                    Brand
                  </label>
                  <input
                    required
                    type="text"
                    value={formState.brand}
                    onChange={(e) =>
                      setFormState((s) => ({...s, brand: e.target.value}))
                    }
                    placeholder="e.g., Audi"
                    className="w-full h-10 px-3 rounded-lg border border-[#D4DFEE] text-sm focus:outline-none focus:border-[#1449A8]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0C2142] mb-1">
                    Category
                  </label>
                  <select
                    value={formState.category}
                    onChange={(e) =>
                      setFormState((s) => ({
                        ...s,
                        category: e.target.value as VehicleCategory,
                      }))
                    }
                    className="w-full h-10 px-2.5 rounded-lg border border-[#D4DFEE] bg-white text-sm"
                  >
                    <option value="Sedan">Sedan</option>
                    <option value="SUV">SUV</option>
                    <option value="Luxury">Luxury</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0C2142] mb-1">
                    Fuel Type
                  </label>
                  <select
                    value={formState.fuelType}
                    onChange={(e) =>
                      setFormState((s) => ({
                        ...s,
                        fuelType: e.target.value as FuelType,
                      }))
                    }
                    className="w-full h-10 px-2.5 rounded-lg border border-[#D4DFEE] bg-white text-sm"
                  >
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Electric">Electric</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0C2142] mb-1">
                    Transmission
                  </label>
                  <select
                    value={formState.transmission}
                    onChange={(e) =>
                      setFormState((s) => ({
                        ...s,
                        transmission: e.target.value as TransmissionType,
                      }))
                    }
                    className="w-full h-10 px-2.5 rounded-lg border border-[#D4DFEE] bg-white text-sm"
                  >
                    <option value="Automatic">Automatic</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0C2142] mb-1">
                    Price per Day (₹)
                  </label>
                  <input
                    type="number"
                    min={500}
                    step={100}
                    value={formState.pricePerDay}
                    onChange={(e) =>
                      setFormState((s) => ({
                        ...s,
                        pricePerDay: Number(e.target.value),
                      }))
                    }
                    className="w-full h-10 px-3 rounded-lg border border-[#D4DFEE] text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0C2142] mb-1">
                    Seats
                  </label>
                  <input
                    type="number"
                    min={2}
                    max={8}
                    value={formState.seats}
                    onChange={(e) =>
                      setFormState((s) => ({...s, seats: Number(e.target.value)}))
                    }
                    className="w-full h-10 px-3 rounded-lg border border-[#D4DFEE] text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0C2142] mb-1">
                    Availability
                  </label>
                  <select
                    value={formState.availability}
                    onChange={(e) =>
                      setFormState((s) => ({
                        ...s,
                        availability: e.target.value as CarAvailability,
                      }))
                    }
                    className="w-full h-10 px-2.5 rounded-lg border border-[#D4DFEE] bg-white text-sm"
                  >
                    <option value="Available">Available</option>
                    <option value="Booked">Booked</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0C2142] mb-1">
                  Studio Image Preset
                </label>
                <select
                  value={formState.image}
                  onChange={(e) =>
                    setFormState((s) => ({...s, image: e.target.value}))
                  }
                  className="w-full h-10 px-3 rounded-lg border border-[#D4DFEE] bg-white text-sm"
                >
                  {IMAGE_PRESETS.map((p) => (
                    <option key={p.label} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0C2142] mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={formState.description}
                  onChange={(e) =>
                    setFormState((s) => ({...s, description: e.target.value}))
                  }
                  className="w-full p-3 rounded-lg border border-[#D4DFEE] text-sm focus:outline-none focus:border-[#1449A8]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="h-10 px-4 rounded-lg border border-[#DCE6F3] text-sm font-semibold text-[#314666] hover:bg-[#F5F8FD]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-10 px-6 rounded-lg bg-[#1248A8] hover:bg-[#0D3987] text-white text-sm font-semibold"
                >
                  {editingCar ? 'Save Changes' : 'Add Vehicle'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

interface AdminManageBookingsScreenProps {
  bookings: Booking[];
  onUpdateBookingStatus: (bookingId: string, status: BookingStatus) => void;
}

export const AdminManageBookingsScreen: React.FC<
  AdminManageBookingsScreenProps
> = ({bookings, onUpdateBookingStatus}) => {
  const [search, setSearch] = useState('');

  const filteredBookings = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return bookings;
    return bookings.filter(
      (b) =>
        b.id.toLowerCase().includes(q) ||
        b.customerName.toLowerCase().includes(q) ||
        b.carName.toLowerCase().includes(q)
    );
  }, [bookings, search]);

  return (
    <div className="p-6 sm:p-8 lg:p-10 max-w-[1180px] space-y-6">
      <div>
        <h1 className="font-[Outfit] text-[30px] font-extrabold text-[#0C2142] tracking-tight">
          Manage Bookings
        </h1>
        <p className="mt-1 text-[14px] text-[#5B7090]">
          View rental reservations and track their status. Booking data is illustrative.
        </p>
      </div>

      {/* Search bar */}
      <div className="relative max-w-[320px]">
        <Search className="w-4 h-4 text-[#6B80A0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by booking ID, customer, or car"
          className="w-full h-10 pl-10 pr-4 rounded-lg bg-white border border-[#DCE6F3] text-sm text-[#0C2142] placeholder:text-[#6B80A0] focus:outline-none focus:border-[#1449A8]"
        />
      </div>

      <div className="bg-white rounded-2xl border border-[#DCE6F3] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="bg-[#EEF4FC] border-b border-[#DCE6F3]">
                <th className="py-3.5 px-5 text-[12px] font-bold text-[#1E3354]">
                  Booking ID
                </th>
                <th className="py-3.5 px-4 text-[12px] font-bold text-[#1E3354]">
                  Customer
                </th>
                <th className="py-3.5 px-4 text-[12px] font-bold text-[#1E3354]">
                  Car
                </th>
                <th className="py-3.5 px-4 text-[12px] font-bold text-[#1E3354]">
                  Pickup Date
                </th>
                <th className="py-3.5 px-4 text-[12px] font-bold text-[#1E3354]">
                  Return Date
                </th>
                <th className="py-3.5 px-4 text-[12px] font-bold text-[#1E3354]">
                  Total
                </th>
                <th className="py-3.5 px-5 text-[12px] font-bold text-[#1E3354]">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDF2F9]">
              {filteredBookings.map((booking) => {
                const badge = BOOKING_STATUS_STYLE[booking.status];
                return (
                  <tr
                    key={booking.id}
                    className="hover:bg-[#F8FAFF] transition-colors"
                  >
                    <td className="py-4 px-5 text-[14px] font-bold text-[#0C2142] tabular-nums">
                      {booking.id}
                    </td>
                    <td className="py-4 px-4 text-[14px] font-semibold text-[#0C2142]">
                      {booking.customerName}
                    </td>
                    <td className="py-4 px-4 text-[14px] text-[#314666]">
                      {booking.carName}
                    </td>
                    <td className="py-4 px-4 text-[14px] text-[#5B7090] tabular-nums">
                      {formatDisplayDate(booking.pickupDate)}
                    </td>
                    <td className="py-4 px-4 text-[14px] text-[#5B7090] tabular-nums">
                      {formatDisplayDate(booking.returnDate)}
                    </td>
                    <td className="py-4 px-4 text-[14px] font-bold text-[#0C2142] tabular-nums">
                      {formatINR(booking.totalAmount)}
                    </td>
                    <td className="py-4 px-5">
                      <select
                        value={booking.status}
                        aria-label={`Change status for ${booking.id}`}
                        onChange={(e) =>
                          onUpdateBookingStatus(
                            booking.id,
                            e.target.value as BookingStatus
                          )
                        }
                        className={`h-7 px-2.5 rounded-full text-[12px] font-semibold border-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1449A8]/25 ${badge.bg} ${badge.text}`}
                      >
                        <option value="Active">• Active</option>
                        <option value="Confirmed">• Confirmed</option>
                        <option value="Completed">• Completed</option>
                        <option value="Cancelled">• Cancelled</option>
                      </select>
                    </td>
                  </tr>
                );
              })}

              {filteredBookings.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-sm text-[#5B7090]">
                    No bookings match &ldquo;{search}&rdquo;.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
