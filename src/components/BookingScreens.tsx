import React, {useState} from 'react';
import {ArrowLeft, Check, Loader2} from 'lucide-react';
import {Booking, Car, PaymentMethod, Screen} from '../types';
import {
  PICKUP_LOCATIONS,
  calculateDays,
  formatDisplayDate,
  formatINR,
} from '../data/seedData';
import {CarImage} from './Illustrations';

interface BookingSummaryScreenProps {
  car: Car;
  pickupDate: string;
  returnDate: string;
  pickupLocation: string;
  onPickupLocationChange: (loc: string) => void;
  onBack: () => void;
  onConfirmBooking: () => void;
}

export const BookingSummaryScreen: React.FC<BookingSummaryScreenProps> = ({
  car,
  pickupDate,
  returnDate,
  pickupLocation,
  onPickupLocationChange,
  onBack,
  onConfirmBooking,
}) => {
  const days = Math.max(1, calculateDays(pickupDate, returnDate));
  const totalAmount = days * car.pricePerDay;

  return (
    <div className="px-4 sm:px-8 lg:px-10 py-8 max-w-[1060px] mx-auto">
      <button
        type="button"
        onClick={onBack}
        className="text-[13px] font-semibold text-[#1449A8] underline underline-offset-4 hover:text-[#0B3280] transition-colors"
      >
        Back to Car Details
      </button>

      <h1 className="mt-4 font-[Outfit] text-[clamp(2rem,3vw,2.35rem)] font-extrabold text-[#0C2142] tracking-tight">
        Complete Your Booking
      </h1>
      <p className="mt-1 text-[15px] text-[#5B7090]">
        Review your rental details before confirming.
      </p>

      <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Booking Details Card */}
        <section className="lg:col-span-7 bg-white rounded-2xl border border-[#DCE6F3] p-6 sm:p-7">
          <h2 className="font-[Outfit] text-[18px] font-bold text-[#0C2142]">
            Booking details
          </h2>

          <div className="mt-5 flex items-center gap-5">
            <div className="w-[168px] h-[108px] rounded-xl border border-[#E5ECF7] bg-white p-2 flex items-center justify-center shrink-0">
              <CarImage
                src={car.image}
                alt={car.name}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h3 className="font-[Outfit] text-[19px] font-bold text-[#0C2142]">
                {car.name}
              </h3>
              <p className="mt-1 text-[14px] font-semibold text-[#1449A8] tabular-nums">
                {formatINR(car.pricePerDay)} / day
              </p>
            </div>
          </div>

          <hr className="my-6 border-[#EAEFF7]" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="text-[13px] font-medium text-[#5B7090]">Pickup date</p>
              <p className="mt-1 text-[15px] font-bold text-[#0C2142] tabular-nums">
                {formatDisplayDate(pickupDate)}
              </p>
            </div>
            <div>
              <p className="text-[13px] font-medium text-[#5B7090]">Return date</p>
              <p className="mt-1 text-[15px] font-bold text-[#0C2142] tabular-nums">
                {formatDisplayDate(returnDate)}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <label
              htmlFor="pickup-location-select"
              className="block text-[13px] font-medium text-[#5B7090] mb-1.5"
            >
              Pickup location
            </label>
            <select
              id="pickup-location-select"
              value={pickupLocation}
              onChange={(e) => onPickupLocationChange(e.target.value)}
              className="w-full max-w-[340px] h-10 px-3 rounded-lg bg-[#F8FAFF] border border-[#DCE6F3] text-[15px] font-bold text-[#0C2142] focus:outline-none focus:border-[#1449A8]"
            >
              {PICKUP_LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* Right: Price Summary Card */}
        <aside className="lg:col-span-5 bg-white rounded-2xl border border-[#DCE6F3] p-6 sm:p-7 flex flex-col justify-between min-h-[300px]">
          <div>
            <h2 className="font-[Outfit] text-[18px] font-bold text-[#0C2142]">
              Price summary
            </h2>

            <div className="mt-5 flex items-center justify-between text-[15px] tabular-nums">
              <span className="text-[#1A2B45]">
                {formatINR(car.pricePerDay)} × {days} {days === 1 ? 'day' : 'days'}
              </span>
              <span className="font-bold text-[#0C2142]">
                {formatINR(totalAmount)}
              </span>
            </div>

            <hr className="my-5 border-[#EAEFF7]" />

            <div className="flex items-center justify-between gap-4">
              <span className="text-[15px] font-bold text-[#0C2142]">
                Total rental amount
              </span>
              <span className="font-[Outfit] text-[28px] font-extrabold text-[#1449A8] tabular-nums">
                {formatINR(totalAmount)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onConfirmBooking}
            className="mt-12 w-full h-[48px] rounded-lg bg-[#1449A8] hover:bg-[#0F3A8A] text-white text-[15px] font-bold shadow-sm transition-colors"
          >
            Confirm Booking
          </button>
        </aside>
      </div>
    </div>
  );
};

interface PaymentScreenProps {
  car: Car;
  pickupDate: string;
  returnDate: string;
  onBack: () => void;
  onPayNow: (method: PaymentMethod) => void;
}

export const PaymentScreen: React.FC<PaymentScreenProps> = ({
  car,
  pickupDate,
  returnDate,
  onBack,
  onPayNow,
}) => {
  const [method, setMethod] = useState<PaymentMethod>('card');
  const [cardholderName, setCardholderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [upiId, setUpiId] = useState('');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);

  const days = Math.max(1, calculateDays(pickupDate, returnDate));
  const totalAmount = days * car.pricePerDay;

  const formatCardNumber = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) {
      return `${digits.slice(0, 2)} / ${digits.slice(2)}`;
    }
    return digits;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (method === 'card') {
      if (!cardholderName.trim()) {
        setError('Please enter a cardholder name (demo value).');
        return;
      }
      if (cardNumber.replace(/\s/g, '').length < 12) {
        setError('Please enter a demo card number (12–16 digits).');
        return;
      }
      if (expiry.replace(/\D/g, '').length < 4) {
        setError('Please enter an expiry date in MM / YY format.');
        return;
      }
      if (cvv.replace(/\D/g, '').length < 3) {
        setError('Please enter a 3-digit demo CVV.');
        return;
      }
    } else if (method === 'upi') {
      if (!upiId.trim() || !upiId.includes('@')) {
        setError('Please enter a valid demo UPI ID (e.g., name@upi).');
        return;
      }
    }

    setError('');
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      onPayNow(method);
    }, 650);
  };

  const methods: {id: PaymentMethod; label: string}[] = [
    {id: 'card', label: 'Credit/Debit Card'},
    {id: 'upi', label: 'UPI'},
    {id: 'netbanking', label: 'Net Banking'},
  ];

  return (
    <div className="px-4 sm:px-8 lg:px-10 py-8 max-w-[1060px] mx-auto">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1449A8] underline underline-offset-4 hover:text-[#0B3280] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Booking</span>
      </button>

      <h1 className="mt-4 font-[Outfit] text-[clamp(2rem,3vw,2.35rem)] font-extrabold text-[#0C2142] tracking-tight">
        Complete Your Payment
      </h1>
      <p className="mt-1 text-[15px] text-[#5B7090]">
        Choose a payment method to complete your rental booking.
      </p>

      <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Payment Method Card */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-8 bg-white rounded-2xl border border-[#DCE6F3] p-6 sm:p-7"
          noValidate
        >
          <h2 className="font-[Outfit] text-[18px] font-bold text-[#0C2142]">
            Payment method
          </h2>

          {/* Payment Method Radio Cards */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {methods.map((m) => {
              const selected = method === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setMethod(m.id);
                    setError('');
                  }}
                  aria-pressed={selected}
                  className={`h-[44px] px-3.5 rounded-xl border text-[13px] font-semibold flex items-center gap-2.5 transition-all whitespace-nowrap ${
                    selected
                      ? 'bg-[#EEF4FF] border-[#2563EB] text-[#1449A8]'
                      : 'bg-white border-[#D6E0EE] text-[#0C2142] hover:border-[#94B2E3]'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                      selected ? 'border-[#1449A8]' : 'border-[#64748B]'
                    }`}
                  >
                    {selected && (
                      <span className="w-2 h-2 rounded-full bg-[#1449A8]" />
                    )}
                  </span>
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>

          <hr className="my-6 border-[#EAEFF7]" />

          {method === 'card' && (
            <div className="space-y-4">
              <h3 className="text-[15px] font-bold text-[#0C2142]">Card details</h3>

              <div>
                <label
                  htmlFor="cardholder-name"
                  className="block text-[13px] font-bold text-[#0C2142] mb-1.5"
                >
                  Cardholder Name
                </label>
                <input
                  id="cardholder-name"
                  type="text"
                  value={cardholderName}
                  onChange={(e) => setCardholderName(e.target.value)}
                  placeholder="Name as shown on card"
                  className="w-full h-[46px] px-4 rounded-lg border border-[#D4DFEE] text-[14px] text-[#0C2142] placeholder:text-[#7C8DA6] focus:outline-none focus:border-[#1449A8] focus:ring-2 focus:ring-[#1449A8]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="card-number"
                  className="block text-[13px] font-bold text-[#0C2142] mb-1.5"
                >
                  Card Number
                </label>
                <input
                  id="card-number"
                  type="text"
                  inputMode="numeric"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                  placeholder="0000 0000 0000 0000"
                  className="w-full h-[46px] px-4 rounded-lg border border-[#D4DFEE] text-[14px] text-[#0C2142] placeholder:text-[#7C8DA6] tabular-nums focus:outline-none focus:border-[#1449A8] focus:ring-2 focus:ring-[#1449A8]/15"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="card-expiry"
                    className="block text-[13px] font-bold text-[#0C2142] mb-1.5"
                  >
                    Expiry Date
                  </label>
                  <input
                    id="card-expiry"
                    type="text"
                    inputMode="numeric"
                    value={expiry}
                    onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                    placeholder="MM / YY"
                    className="w-full h-[46px] px-4 rounded-lg border border-[#D4DFEE] text-[14px] text-[#0C2142] placeholder:text-[#7C8DA6] tabular-nums focus:outline-none focus:border-[#1449A8] focus:ring-2 focus:ring-[#1449A8]/15"
                  />
                </div>
                <div>
                  <label
                    htmlFor="card-cvv"
                    className="block text-[13px] font-bold text-[#0C2142] mb-1.5"
                  >
                    CVV
                  </label>
                  <input
                    id="card-cvv"
                    type="password"
                    inputMode="numeric"
                    maxLength={4}
                    value={cvv}
                    onChange={(e) =>
                      setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))
                    }
                    placeholder="3-digit code"
                    className="w-full h-[46px] px-4 rounded-lg border border-[#D4DFEE] text-[14px] text-[#0C2142] placeholder:text-[#7C8DA6] tabular-nums focus:outline-none focus:border-[#1449A8] focus:ring-2 focus:ring-[#1449A8]/15"
                  />
                </div>
              </div>
            </div>
          )}

          {method === 'upi' && (
            <div className="space-y-4">
              <h3 className="text-[15px] font-bold text-[#0C2142]">UPI details</h3>
              <div>
                <label
                  htmlFor="upi-id"
                  className="block text-[13px] font-bold text-[#0C2142] mb-1.5"
                >
                  UPI ID
                </label>
                <input
                  id="upi-id"
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="yourname@okhdfcbank"
                  className="w-full h-[46px] px-4 rounded-lg border border-[#D4DFEE] text-[14px] text-[#0C2142] placeholder:text-[#7C8DA6] focus:outline-none focus:border-[#1449A8] focus:ring-2 focus:ring-[#1449A8]/15"
                />
              </div>
              <p className="text-xs text-[#5B7090]">
                Instant verification is simulated for this demo booking flow.
              </p>
            </div>
          )}

          {method === 'netbanking' && (
            <div className="space-y-4">
              <h3 className="text-[15px] font-bold text-[#0C2142]">
                Select your bank
              </h3>
              <div>
                <label
                  htmlFor="bank-select"
                  className="block text-[13px] font-bold text-[#0C2142] mb-1.5"
                >
                  Bank Name
                </label>
                <select
                  id="bank-select"
                  value={selectedBank}
                  onChange={(e) => setSelectedBank(e.target.value)}
                  className="w-full h-[46px] px-4 rounded-lg border border-[#D4DFEE] bg-white text-[14px] text-[#0C2142] focus:outline-none focus:border-[#1449A8]"
                >
                  <option>HDFC Bank</option>
                  <option>ICICI Bank</option>
                  <option>State Bank of India</option>
                  <option>Axis Bank</option>
                  <option>Kotak Mahindra Bank</option>
                </select>
              </div>
              <p className="text-xs text-[#5B7090]">
                You will not be redirected to an external bank portal in demo mode.
              </p>
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="mt-4 text-sm font-medium text-[#B42318] bg-[#FEECEE] border border-[#FBC7CC] rounded-lg px-3.5 py-2"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={processing}
            className="mt-6 w-full h-[48px] rounded-lg bg-[#1449A8] hover:bg-[#0F3A8A] disabled:bg-[#5E82C6] text-white text-[15px] font-bold shadow-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            {processing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Processing demo payment...</span>
              </>
            ) : (
              <span>Pay Now</span>
            )}
          </button>

          <p className="mt-3 text-center text-[12px] text-[#5B7090]">
            Demo only. Do not enter real payment details.
          </p>
        </form>

        {/* Right: Tinted Booking Summary Card */}
        <aside className="lg:col-span-4 rounded-2xl bg-[#EEF4FF] border border-[#DCE8FA] p-6">
          <h2 className="font-[Outfit] text-[18px] font-bold text-[#0C2142]">
            Booking summary
          </h2>

          <div className="mt-5 flex items-center gap-3.5">
            <div className="w-[84px] h-[56px] rounded-lg bg-white border border-[#DCE8FA] p-1 flex items-center justify-center shrink-0">
              <CarImage
                src={car.image}
                alt={car.name}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h3 className="text-[15px] font-bold text-[#0C2142]">{car.name}</h3>
              <p className="text-[13px] font-semibold text-[#1449A8] tabular-nums">
                {formatINR(car.pricePerDay)} / day
              </p>
            </div>
          </div>

          <hr className="my-5 border-[#D6E3F7]" />

          <dl className="space-y-3 text-[14px]">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[#5B7090]">Pickup date</dt>
              <dd className="font-bold text-[#0C2142] tabular-nums">
                {formatDisplayDate(pickupDate)}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[#5B7090]">Return date</dt>
              <dd className="font-bold text-[#0C2142] tabular-nums">
                {formatDisplayDate(returnDate)}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[#5B7090]">Rental duration</dt>
              <dd className="font-bold text-[#0C2142] tabular-nums">
                {days} {days === 1 ? 'day' : 'days'}
              </dd>
            </div>
          </dl>

          <hr className="my-5 border-[#D6E3F7]" />

          <div className="flex items-center justify-between gap-2">
            <span className="text-[15px] font-bold text-[#0C2142]">Total amount</span>
            <span className="font-[Outfit] text-[24px] font-extrabold text-[#1449A8] tabular-nums">
              {formatINR(totalAmount)}
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
};

interface ConfirmationScreenProps {
  booking: Booking;
  onNavigate: (screen: Screen) => void;
}

export const ConfirmationScreen: React.FC<ConfirmationScreenProps> = ({
  booking,
  onNavigate,
}) => {
  return (
    <div className="px-4 sm:px-8 py-14 sm:py-20 max-w-[780px] mx-auto flex flex-col items-center">
      {/* Checkmark badge */}
      <div className="w-16 h-16 rounded-full bg-[#E8F1FF] border-2 border-[#1449A8] flex items-center justify-center text-[#1449A8]">
        <Check className="w-8 h-8" strokeWidth={2.5} />
      </div>

      <h1 className="mt-5 font-[Outfit] text-[clamp(2rem,3.4vw,2.6rem)] font-extrabold text-[#0C2142] text-center tracking-tight">
        Booking Confirmed!
      </h1>
      <p className="mt-2 text-[15px] text-[#5B7090] text-center">
        Your car rental booking has been successfully confirmed. Reference:{' '}
        <span className="font-semibold text-[#0C2142] tabular-nums">{booking.id}</span>
      </p>

      {/* Summary card */}
      <section className="mt-10 w-full bg-white rounded-2xl border border-[#DCE6F3] overflow-hidden">
        <div className="p-6 sm:p-8">
          <h2 className="font-[Outfit] text-[18px] font-bold text-[#0C2142]">
            Booking summary
          </h2>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8">
            <div>
              <p className="text-[13px] font-medium text-[#5B7090]">Car</p>
              <p className="mt-1 text-[15px] font-bold text-[#0C2142]">
                {booking.carName}
              </p>
            </div>
            <div>
              <p className="text-[13px] font-medium text-[#5B7090]">Pickup location</p>
              <p className="mt-1 text-[15px] font-bold text-[#0C2142]">
                {booking.pickupLocation}
              </p>
            </div>
            <div>
              <p className="text-[13px] font-medium text-[#5B7090]">Pickup date</p>
              <p className="mt-1 text-[15px] font-bold text-[#0C2142] tabular-nums">
                {formatDisplayDate(booking.pickupDate)}
              </p>
            </div>
            <div>
              <p className="text-[13px] font-medium text-[#5B7090]">Return date</p>
              <p className="mt-1 text-[15px] font-bold text-[#0C2142] tabular-nums">
                {formatDisplayDate(booking.returnDate)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-[#F5F8FD] border-t border-[#EAEFF7] px-6 sm:px-8 py-5 flex items-center justify-between gap-4">
          <span className="text-[15px] font-bold text-[#0C2142]">
            Total rental amount
          </span>
          <span className="font-[Outfit] text-[24px] font-extrabold text-[#1449A8] tabular-nums">
            {formatINR(booking.totalAmount)}
          </span>
        </div>
      </section>

      <div className="mt-8 flex flex-col items-center gap-4">
        <button
          type="button"
          onClick={() => onNavigate('my-bookings')}
          className="h-[48px] px-10 rounded-lg bg-[#1449A8] hover:bg-[#0F3A8A] text-white text-[15px] font-bold shadow-sm transition-colors"
        >
          View My Bookings
        </button>

        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="text-[14px] font-semibold text-[#1449A8] underline underline-offset-4 hover:text-[#0B3280] transition-colors"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};
