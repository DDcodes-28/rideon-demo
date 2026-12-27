export type Screen =
  | 'landing'
  | 'login'
  | 'signup'
  | 'forgot-password'
  | 'reset-password'
  | 'admin-login'
  | 'dashboard'
  | 'listings'
  | 'car-details'
  | 'booking'
  | 'payment'
  | 'confirmation'
  | 'my-bookings'
  | 'profile'
  | 'admin-dashboard'
  | 'admin-cars'
  | 'admin-bookings';

export type FuelType = 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
export type TransmissionType = 'Automatic' | 'Manual';
export type VehicleCategory = 'Sedan' | 'SUV' | 'Luxury';
export type CarAvailability = 'Available' | 'Booked';
export type BookingStatus = 'Active' | 'Confirmed' | 'Completed' | 'Cancelled';
export type PaymentMethod = 'card' | 'upi' | 'netbanking';

export interface Car {
  id: string;
  name: string;
  brand: string;
  category: VehicleCategory;
  pricePerDay: number;
  fuelType: FuelType;
  seats: number;
  transmission: TransmissionType;
  availability: CarAvailability;
  image: string;
  description: string;
  featured?: boolean;
}

export interface Booking {
  id: string;
  customerName: string;
  customerEmail: string;
  carId: string;
  carName: string;
  carImage: string;
  pricePerDay: number;
  pickupDate: string; // YYYY-MM-DD
  returnDate: string; // YYYY-MM-DD
  bookingDate: string; // YYYY-MM-DD
  pickupLocation: string;
  days: number;
  totalAmount: number;
  status: BookingStatus;
  paymentMethod: PaymentMethod;
}

export interface BookingDraft {
  carId: string;
  pickupDate: string;
  returnDate: string;
  pickupLocation: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
}
