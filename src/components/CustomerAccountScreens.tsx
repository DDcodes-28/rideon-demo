import React, {useState} from 'react';
import {ArrowLeft, CalendarDays, CheckCircle2, MapPin} from 'lucide-react';
import {Booking, BookingStatus, Screen, UserProfile} from '../types';
import {formatDisplayDate, formatINR} from '../data/seedData';
import {CarImage} from './Illustrations';

const STATUS_BADGE_MAP: Record<BookingStatus, {bg: string; text: string; dot: string}> = {
  Active: {bg: 'bg-[#E9F7EE]', text: 'text-[#156E3E]', dot: 'bg-[#1D9A54]'},
  Confirmed: {bg: 'bg-[#EAF2FF]', text: 'text-[#1449A8]', dot: 'bg-[#1449A8]'},
  Completed: {bg: 'bg-[#EEF2F7]', text: 'text-[#4A5E7A]', dot: 'bg-[#64748B]'},
  Cancelled: {bg: 'bg-[#FEECEE]', text: 'text-[#B42318]', dot: 'bg-[#D92D20]'},
};

interface MyBookingsScreenProps {
  bookings: Booking[];
  onNavigate: (screen: Screen) => void;
  onCancelBooking: (bookingId: string) => void;
}

export const MyBookingsScreen: React.FC<MyBookingsScreenProps> = ({
  bookings,
  onNavigate,
  onCancelBooking,
}) => {
  return (
    <div className="px-4 sm:px-8 py-8 max-w-[1060px] mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-[Outfit] text-[30px] font-extrabold text-[#0C2142] tracking-tight">
            My Bookings
          </h1>
          <p className="mt-1 text-[15px] text-[#5B7090]">
            Track your upcoming, active, and completed RIDEON reservations.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('listings')}
          className="h-[42px] px-5 rounded-lg bg-[#1449A8] hover:bg-[#0F3A8A] text-white text-sm font-semibold self-start sm:self-auto whitespace-nowrap transition-colors"
        >
          Book Another Car
        </button>
      </div>

      {bookings.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#CBD8EB] bg-[#F8FAFF] py-16 text-center">
          <CalendarDays className="w-10 h-10 text-[#6F88AA] mx-auto mb-3" />
          <p className="text-lg font-bold text-[#0C2142]">No bookings yet</p>
          <p className="text-sm text-[#5B7090] mt-1">
            Browse our luxury fleet to reserve your first ride.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('listings')}
            className="mt-5 px-6 py-2.5 rounded-lg bg-[#1449A8] text-white text-sm font-semibold hover:bg-[#0F3A8A]"
          >
            Browse Cars
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => {
            const badge = STATUS_BADGE_MAP[booking.status];
            return (
              <article
                key={booking.id}
                className="bg-white rounded-2xl border border-[#DCE6F3] p-5 sm:p-6 flex flex-col md:flex-row md:items-center gap-5 justify-between"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                  <div className="w-full sm:w-[144px] h-[92px] rounded-xl border border-[#E6EEF9] bg-white p-2 flex items-center justify-center shrink-0">
                    <CarImage
                      src={booking.carImage}
                      alt={booking.carName}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="font-[Outfit] text-[19px] font-bold text-[#0C2142]">
                        {booking.carName}
                      </h2>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${badge.bg} ${badge.text}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                        {booking.status}
                      </span>
                    </div>

                    <p className="mt-1 text-xs font-semibold text-[#5B7090] tabular-nums">
                      Booking ID: {booking.id} · {booking.days}{' '}
                      {booking.days === 1 ? 'day' : 'days'}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13px] text-[#314666]">
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <CalendarDays className="w-3.5 h-3.5 text-[#1449A8]" />
                        {formatDisplayDate(booking.pickupDate)} —{' '}
                        {formatDisplayDate(booking.returnDate)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#1449A8]" />
                        {booking.pickupLocation}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex md:flex-col items-center md:items-end justify-between gap-2 pt-3 md:pt-0 border-t md:border-t-0 border-[#EDF2F9] shrink-0">
                  <p className="font-[Outfit] text-[22px] font-extrabold text-[#1449A8] tabular-nums">
                    {formatINR(booking.totalAmount)}
                  </p>
                  {booking.status === 'Confirmed' && (
                    <button
                      type="button"
                      onClick={() => onCancelBooking(booking.id)}
                      className="text-xs font-semibold text-[#B42318] hover:underline"
                    >
                      Cancel Booking
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

interface ProfileScreenProps {
  profile: UserProfile;
  onSaveProfile: (updated: UserProfile) => void;
  onNavigate: (screen: Screen) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  profile,
  onSaveProfile,
  onNavigate,
}) => {
  const [fullName, setFullName] = useState(profile.fullName);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      fullName: fullName.trim() || profile.fullName,
      email: email.trim() || profile.email,
      phone: phone.trim(),
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="px-4 sm:px-8 lg:px-14 py-12 max-w-[900px] mx-auto min-h-[calc(100vh-70px)] flex flex-col justify-between">
      <div>
        <h1 className="font-[Outfit] text-[clamp(2rem,3vw,2.35rem)] font-extrabold text-[#0C2142] tracking-tight">
          Customer Profile
        </h1>
        <p className="mt-1.5 text-[15px] text-[#5B7090]">
          Manage your personal information and account security.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-7 bg-white rounded-2xl border border-[#DCE6F3] overflow-hidden"
        >
          {/* Soft blue username banner */}
          <div className="bg-[#ECF2FE] px-6 sm:px-8 py-5 border-b border-[#DCE6F3]">
            <h2 className="font-[Outfit] text-[22px] font-bold text-[#0C2142]">
              {fullName.trim() || 'Username'}
            </h2>
          </div>

          <div className="px-6 sm:px-8 py-6">
            <h3 className="font-[Outfit] text-[18px] font-bold text-[#0C2142] mb-4">
              Profile details
            </h3>

            <div className="divide-y divide-[#EDF2F9]">
              <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                <label
                  htmlFor="profile-name"
                  className="sm:col-span-4 text-[14px] font-medium text-[#526582]"
                >
                  Full Name
                </label>
                <div className="sm:col-span-8">
                  <input
                    id="profile-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full h-[42px] px-4 rounded-xl border border-[#6C9EF0] bg-white text-[14px] text-[#0C2142] focus:outline-none focus:border-[#1449A8] focus:ring-2 focus:ring-[#1449A8]/15"
                  />
                </div>
              </div>

              <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                <label
                  htmlFor="profile-email"
                  className="sm:col-span-4 text-[14px] font-medium text-[#526582]"
                >
                  Email Address
                </label>
                <div className="sm:col-span-8">
                  <input
                    id="profile-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full h-[42px] px-4 rounded-xl border border-[#6C9EF0] bg-white text-[14px] text-[#0C2142] focus:outline-none focus:border-[#1449A8] focus:ring-2 focus:ring-[#1449A8]/15"
                  />
                </div>
              </div>

              <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                <label
                  htmlFor="profile-phone"
                  className="sm:col-span-4 text-[14px] font-medium text-[#526582]"
                >
                  Phone Number
                </label>
                <div className="sm:col-span-8">
                  <input
                    id="profile-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98450 00000"
                    className="w-full h-[42px] px-4 rounded-xl border border-[#6C9EF0] bg-white text-[14px] text-[#0C2142] tabular-nums focus:outline-none focus:border-[#1449A8] focus:ring-2 focus:ring-[#1449A8]/15"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-4">
              {savedNotice && (
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#156E3E]">
                  <CheckCircle2 className="w-4 h-4" />
                  Profile updated
                </span>
              )}
              <button
                type="submit"
                className="h-[42px] px-6 rounded-lg bg-[#1449A8] hover:bg-[#0F3A8A] text-white text-sm font-semibold transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>

      <div className="mt-10">
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1449A8] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>
      </div>
    </div>
  );
};
