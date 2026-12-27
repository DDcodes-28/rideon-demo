/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, {useEffect, useState} from 'react';
import {
  Booking,
  BookingDraft,
  BookingStatus,
  Car,
  PaymentMethod,
  Screen,
  UserProfile,
} from './types';
import {
  DEFAULT_PROFILE,
  INITIAL_BOOKINGS,
  INITIAL_CARS,
  PICKUP_LOCATIONS,
  calculateDays,
  getDefaultRentalDates,
} from './data/seedData';
import {LandingScreen} from './components/LandingScreen';
import {
  AdminLoginScreen,
  ForgotPasswordScreen,
  LoginScreen,
  ResetPasswordScreen,
  SignupScreen,
} from './components/AuthScreens';
import {CustomerShell} from './components/CustomerShell';
import {AdminShell} from './components/AdminShell';
import {
  CarListingsScreen,
  DashboardScreen,
} from './components/DashboardScreen';
import {CarDetailsScreen} from './components/CarDetailsScreen';
import {
  BookingSummaryScreen,
  ConfirmationScreen,
  PaymentScreen,
} from './components/BookingScreens';
import {
  MyBookingsScreen,
  ProfileScreen,
} from './components/CustomerAccountScreens';
import {
  AdminDashboardScreen,
  AdminManageBookingsScreen,
  AdminManageCarsScreen,
} from './components/AdminScreens';

const STORAGE_KEYS = {
  cars: 'rideon_cars_v1',
  bookings: 'rideon_bookings_v1',
  profile: 'rideon_profile_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('landing');
  const [cars, setCars] = useState<Car[]>(() =>
    readStorage<Car[]>(STORAGE_KEYS.cars, INITIAL_CARS)
  );
  const [bookings, setBookings] = useState<Booking[]>(() =>
    readStorage<Booking[]>(STORAGE_KEYS.bookings, INITIAL_BOOKINGS)
  );
  const [profile, setProfile] = useState<UserProfile>(() =>
    readStorage<UserProfile>(STORAGE_KEYS.profile, DEFAULT_PROFILE)
  );

  const defaultDates = getDefaultRentalDates();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCarId, setSelectedCarId] = useState<string>(INITIAL_CARS[0].id);
  const [previousFleetScreen, setPreviousFleetScreen] = useState<Screen>('dashboard');
  const [bookingDraft, setBookingDraft] = useState<BookingDraft>({
    carId: INITIAL_CARS[0].id,
    pickupDate: defaultDates.pickupDate,
    returnDate: defaultDates.returnDate,
    pickupLocation: PICKUP_LOCATIONS[0],
  });
  const [latestBooking, setLatestBooking] = useState<Booking | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persist fleet, bookings, and profile changes in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cars, JSON.stringify(cars));
    } catch {
      // ignore storage quota errors
    }
  }, [cars]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings));
    } catch {
      // ignore storage quota errors
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // ignore storage quota errors
    }
  }, [profile]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const navigate = (target: Screen) => {
    setScreen(target);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const selectedCar = cars.find((c) => c.id === selectedCarId) ?? cars[0];

  const handleSelectCar = (car: Car) => {
    setPreviousFleetScreen(screen === 'listings' ? 'listings' : 'dashboard');
    setSelectedCarId(car.id);
    setBookingDraft((prev) => ({...prev, carId: car.id}));
    navigate('car-details');
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    if (screen === 'dashboard' && q.trim().length > 0) {
      setScreen('listings');
    }
  };

  const handleProceedToBooking = (pickupDate: string, returnDate: string) => {
    setBookingDraft((prev) => ({
      ...prev,
      carId: selectedCar.id,
      pickupDate,
      returnDate,
    }));
    navigate('booking');
  };

  const handleCompletePayment = (method: PaymentMethod) => {
    const days = Math.max(
      1,
      calculateDays(bookingDraft.pickupDate, bookingDraft.returnDate)
    );
    const totalAmount = days * selectedCar.pricePerDay;
    const nextNumber = 1043 + bookings.length;
    const newBooking: Booking = {
      id: `BK-${nextNumber}`,
      customerName: profile.fullName || 'RIDEON Guest',
      customerEmail: profile.email || 'guest@rideon.example',
      carId: selectedCar.id,
      carName: selectedCar.name,
      carImage: selectedCar.image,
      pricePerDay: selectedCar.pricePerDay,
      pickupDate: bookingDraft.pickupDate,
      returnDate: bookingDraft.returnDate,
      bookingDate: new Date().toISOString().slice(0, 10),
      pickupLocation: bookingDraft.pickupLocation,
      days,
      totalAmount,
      status: 'Confirmed',
      paymentMethod: method,
    };

    setBookings((prev) => [newBooking, ...prev]);
    setLatestBooking(newBooking);
    navigate('confirmation');
    showToast(`Booking ${newBooking.id} confirmed!`);
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? {...b, status: 'Cancelled'} : b))
    );
    showToast(`Booking ${bookingId} cancelled.`);
  };

  const handleUpdateBookingStatus = (bookingId: string, status: BookingStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? {...b, status} : b))
    );
    showToast(`Updated ${bookingId} to ${status}.`);
  };

  const handleAddCar = (car: Car) => {
    setCars((prev) => [car, ...prev]);
    showToast(`${car.name} added to fleet.`);
  };

  const handleUpdateCar = (updated: Car) => {
    setCars((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    showToast(`${updated.name} updated.`);
  };

  const handleDeleteCar = (carId: string) => {
    const target = cars.find((c) => c.id === carId);
    setCars((prev) => prev.filter((c) => c.id !== carId));
    if (selectedCarId === carId && cars.length > 1) {
      const next = cars.find((c) => c.id !== carId);
      if (next) setSelectedCarId(next.id);
    }
    if (target) showToast(`${target.name} removed from fleet.`);
  };

  const handleCustomerLogin = (email: string) => {
    setProfile((prev) => ({
      ...prev,
      email,
      fullName: prev.fullName || email.split('@')[0],
    }));
    navigate('dashboard');
    showToast('Welcome back to RIDEON!');
  };

  const handleCustomerSignup = (data: Pick<UserProfile, 'fullName' | 'email'>) => {
    setProfile((prev) => ({
      ...prev,
      fullName: data.fullName,
      email: data.email,
    }));
    navigate('dashboard');
    showToast(`Account created for ${data.fullName}.`);
  };

  const renderScreen = () => {
    switch (screen) {
      case 'landing':
        return <LandingScreen onNavigate={navigate} />;

      case 'login':
        return (
          <LoginScreen
            onNavigate={navigate}
            onLoginSuccess={handleCustomerLogin}
          />
        );

      case 'signup':
        return (
          <SignupScreen
            onNavigate={navigate}
            onSignupSuccess={handleCustomerSignup}
          />
        );

      case 'forgot-password':
        return (
          <ForgotPasswordScreen
            onNavigate={navigate}
            onRequestReset={(email) => {
              showToast(`Reset link ready for ${email} (demo flow).`);
              navigate('reset-password');
            }}
          />
        );

      case 'reset-password':
        return (
          <ResetPasswordScreen
            onNavigate={navigate}
            onResetComplete={() => {
              showToast('Password reset successfully. Please log in.');
              navigate('login');
            }}
          />
        );

      case 'admin-login':
        return (
          <AdminLoginScreen
            onNavigate={navigate}
            onAdminLoginSuccess={() => {
              navigate('admin-dashboard');
              showToast('Signed in to Admin Workspace.');
            }}
          />
        );

      case 'dashboard':
        return (
          <CustomerShell
            activeScreen={screen}
            onNavigate={navigate}
            onLogout={() => navigate('landing')}
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
          >
            <DashboardScreen
              cars={cars}
              bookingCount={bookings.length}
              onSelectCar={handleSelectCar}
              onNavigate={navigate}
            />
          </CustomerShell>
        );

      case 'listings':
        return (
          <CustomerShell
            activeScreen={screen}
            onNavigate={navigate}
            onLogout={() => navigate('landing')}
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
          >
            <CarListingsScreen
              cars={cars}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSelectCar={handleSelectCar}
            />
          </CustomerShell>
        );

      case 'car-details':
        return (
          <CarDetailsScreen
            car={selectedCar}
            initialPickupDate={bookingDraft.pickupDate}
            initialReturnDate={bookingDraft.returnDate}
            onBack={() => navigate(previousFleetScreen)}
            onNavigate={navigate}
            onProceedToBooking={handleProceedToBooking}
          />
        );

      case 'booking':
        return (
          <CustomerShell
            activeScreen={screen}
            onNavigate={navigate}
            onLogout={() => navigate('landing')}
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
          >
            <BookingSummaryScreen
              car={selectedCar}
              pickupDate={bookingDraft.pickupDate}
              returnDate={bookingDraft.returnDate}
              pickupLocation={bookingDraft.pickupLocation}
              onPickupLocationChange={(loc) =>
                setBookingDraft((prev) => ({...prev, pickupLocation: loc}))
              }
              onBack={() => navigate('car-details')}
              onConfirmBooking={() => navigate('payment')}
            />
          </CustomerShell>
        );

      case 'payment':
        return (
          <CustomerShell
            activeScreen={screen}
            onNavigate={navigate}
            onLogout={() => navigate('landing')}
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
          >
            <PaymentScreen
              car={selectedCar}
              pickupDate={bookingDraft.pickupDate}
              returnDate={bookingDraft.returnDate}
              onBack={() => navigate('booking')}
              onPayNow={handleCompletePayment}
            />
          </CustomerShell>
        );

      case 'confirmation': {
        const displayBooking = latestBooking ?? bookings[0];
        return (
          <CustomerShell
            activeScreen={screen}
            onNavigate={navigate}
            onLogout={() => navigate('landing')}
            showSearchBar={false}
          >
            <ConfirmationScreen
              booking={displayBooking}
              onNavigate={navigate}
            />
          </CustomerShell>
        );
      }

      case 'my-bookings':
        return (
          <CustomerShell
            activeScreen={screen}
            onNavigate={navigate}
            onLogout={() => navigate('landing')}
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
          >
            <MyBookingsScreen
              bookings={bookings}
              onNavigate={navigate}
              onCancelBooking={handleCancelBooking}
            />
          </CustomerShell>
        );

      case 'profile':
        return (
          <CustomerShell
            activeScreen={screen}
            onNavigate={navigate}
            onLogout={() => navigate('landing')}
            showSearchBar={false}
          >
            <ProfileScreen
              profile={profile}
              onSaveProfile={(updated) => {
                setProfile(updated);
                showToast('Profile saved.');
              }}
              onNavigate={navigate}
            />
          </CustomerShell>
        );

      case 'admin-dashboard':
        return (
          <AdminShell
            activeScreen={screen}
            onNavigate={navigate}
            onLogout={() => navigate('landing')}
            canvasBg="bg-[#A9C9FA]"
          >
            <AdminDashboardScreen cars={cars} bookings={bookings} />
          </AdminShell>
        );

      case 'admin-cars':
        return (
          <AdminShell
            activeScreen={screen}
            onNavigate={navigate}
            onLogout={() => navigate('landing')}
            canvasBg="bg-[#F4F8FE]"
          >
            <AdminManageCarsScreen
              cars={cars}
              onAddCar={handleAddCar}
              onUpdateCar={handleUpdateCar}
              onDeleteCar={handleDeleteCar}
            />
          </AdminShell>
        );

      case 'admin-bookings':
        return (
          <AdminShell
            activeScreen={screen}
            onNavigate={navigate}
            onLogout={() => navigate('landing')}
            canvasBg="bg-[#F4F8FE]"
          >
            <AdminManageBookingsScreen
              bookings={bookings}
              onUpdateBookingStatus={handleUpdateBookingStatus}
            />
          </AdminShell>
        );
    }
  };

  return (
    <>
      {renderScreen()}

      {/* Non-blocking subtle toast feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 px-5 py-3 rounded-xl bg-[#0C2142] text-white text-sm font-medium shadow-xl border border-white/10 transition-all"
        >
          {toastMessage}
        </div>
      )}
    </>
  );
}
