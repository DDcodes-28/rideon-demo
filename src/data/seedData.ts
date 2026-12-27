import {Booking, Car, UserProfile} from '../types';

export const ASSETS = {
  heroSedan: '/src/assets/images/hero_royal_sedan_1798374880371.jpg',
  loginBmwHighway: '/src/assets/images/login_bmw_highway_1798374881356.jpg',
  signupSportsNight: '/src/assets/images/signup_sports_night_1798374879426.jpg',
  toyotaCorolla: '/src/assets/images/car_toyota_corolla_1798374881173.jpg',
  bmwX1: '/src/assets/images/car_bmw_x1_1798374881712.jpg',
  mercedesGlc: '/src/assets/images/car_mercedes_glc_1798374880868.jpg',
};

export const PICKUP_LOCATIONS = [
  'Bengaluru Airport (BLR)',
  'Indiranagar Lounge, Bengaluru',
  'MG Road Hub, Bengaluru',
  'Koramangala Station, Bengaluru',
  'Whitefield Tech Park, Bengaluru',
];

export const INITIAL_CARS: Car[] = [
  {
    id: 'car-corolla',
    name: 'Toyota Corolla',
    brand: 'Toyota',
    category: 'Sedan',
    pricePerDay: 2500,
    fuelType: 'Petrol',
    seats: 5,
    transmission: 'Automatic',
    availability: 'Available',
    image: ASSETS.toyotaCorolla,
    description:
      'A comfortable sedan for city drives and weekend trips. Seats five, with an automatic transmission that makes stop-and-go traffic easier.',
    featured: true,
  },
  {
    id: 'car-bmw-x1',
    name: 'BMW X1',
    brand: 'BMW',
    category: 'SUV',
    pricePerDay: 4500,
    fuelType: 'Petrol',
    seats: 5,
    transmission: 'Automatic',
    availability: 'Available',
    image: ASSETS.bmwX1,
    description:
      'A refined compact luxury SUV balancing agile handling with generous cabin space. Ideal for executive commutes and effortless highway cruising.',
    featured: true,
  },
  {
    id: 'car-mercedes-glc',
    name: 'Mercedes-Benz GLC',
    brand: 'Mercedes-Benz',
    category: 'Luxury',
    pricePerDay: 6000,
    fuelType: 'Petrol',
    seats: 5,
    transmission: 'Automatic',
    availability: 'Available',
    image: ASSETS.mercedesGlc,
    description:
      'An unmistakable luxury SUV with whisper-quiet comfort, elevated road presence, and smooth automatic power for business travel or grand getaways.',
    featured: true,
  },
  {
    id: 'car-bmw-5',
    name: 'BMW 5 Series',
    brand: 'BMW',
    category: 'Luxury',
    pricePerDay: 7200,
    fuelType: 'Petrol',
    seats: 5,
    transmission: 'Automatic',
    availability: 'Available',
    image: ASSETS.heroSedan,
    description:
      'An executive sport sedan crafted for long-distance poise and dynamic cornering, finished in signature royal blue with plush seating for five.',
    featured: false,
  },
  {
    id: 'car-corolla-hybrid',
    name: 'Toyota Corolla Hybrid',
    brand: 'Toyota',
    category: 'Sedan',
    pricePerDay: 3100,
    fuelType: 'Hybrid',
    seats: 5,
    transmission: 'Automatic',
    availability: 'Booked',
    image: ASSETS.toyotaCorolla,
    description:
      'Whisper-quiet hybrid efficiency paired with smooth automatic responsiveness for seamless urban errands and airport transfers.',
    featured: false,
  },
  {
    id: 'car-bmw-x1-msport',
    name: 'BMW X1 M Sport',
    brand: 'BMW',
    category: 'SUV',
    pricePerDay: 5200,
    fuelType: 'Diesel',
    seats: 5,
    transmission: 'Automatic',
    availability: 'Available',
    image: ASSETS.bmwX1,
    description:
      'Sport-tuned compact SUV offering brisk torque, responsive steering, and refined interior ergonomics for spirited weekend escapes.',
    featured: false,
  },
  {
    id: 'car-glc-300',
    name: 'Mercedes-Benz GLC 300',
    brand: 'Mercedes-Benz',
    category: 'Luxury',
    pricePerDay: 6800,
    fuelType: 'Hybrid',
    seats: 5,
    transmission: 'Automatic',
    availability: 'Booked',
    image: ASSETS.mercedesGlc,
    description:
      'Flagship midsize SUV featuring mild-hybrid composure, panoramic visibility, and commanding comfort tailored for VIP journeys.',
    featured: false,
  },
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'BK-1042',
    customerName: 'Aarav Sharma',
    customerEmail: 'aarav.sharma@example.com',
    carId: 'car-corolla',
    carName: 'Toyota Corolla',
    carImage: ASSETS.toyotaCorolla,
    pricePerDay: 2500,
    pickupDate: '2026-12-22',
    returnDate: '2026-12-25',
    bookingDate: '2026-12-22',
    pickupLocation: 'Bengaluru Airport (BLR)',
    days: 3,
    totalAmount: 7500,
    status: 'Active',
    paymentMethod: 'card',
  },
  {
    id: 'BK-1041',
    customerName: 'Priya Mehta',
    customerEmail: 'priya.mehta@example.com',
    carId: 'car-bmw-x1',
    carName: 'BMW X1',
    carImage: ASSETS.bmwX1,
    pricePerDay: 4500,
    pickupDate: '2026-12-28',
    returnDate: '2026-12-30',
    bookingDate: '2026-12-22',
    pickupLocation: 'Indiranagar Lounge, Bengaluru',
    days: 2,
    totalAmount: 9000,
    status: 'Confirmed',
    paymentMethod: 'upi',
  },
  {
    id: 'BK-1040',
    customerName: 'Rohan Patel',
    customerEmail: 'rohan.patel@example.com',
    carId: 'car-mercedes-glc',
    carName: 'Mercedes-Benz GLC',
    carImage: ASSETS.mercedesGlc,
    pricePerDay: 6000,
    pickupDate: '2026-12-21',
    returnDate: '2026-12-24',
    bookingDate: '2026-12-21',
    pickupLocation: 'MG Road Hub, Bengaluru',
    days: 3,
    totalAmount: 18000,
    status: 'Active',
    paymentMethod: 'netbanking',
  },
  {
    id: 'BK-1039',
    customerName: 'Ananya Rao',
    customerEmail: 'ananya.rao@example.com',
    carId: 'car-corolla',
    carName: 'Toyota Corolla',
    carImage: ASSETS.toyotaCorolla,
    pricePerDay: 2500,
    pickupDate: '2026-12-20',
    returnDate: '2026-12-22',
    bookingDate: '2026-12-20',
    pickupLocation: 'Bengaluru Airport (BLR)',
    days: 2,
    totalAmount: 5000,
    status: 'Completed',
    paymentMethod: 'card',
  },
  {
    id: 'BK-1038',
    customerName: 'Vikram Singh',
    customerEmail: 'vikram.singh@example.com',
    carId: 'car-mercedes-glc',
    carName: 'Mercedes-Benz GLC',
    carImage: ASSETS.mercedesGlc,
    pricePerDay: 6000,
    pickupDate: '2026-12-23',
    returnDate: '2026-12-26',
    bookingDate: '2026-12-19',
    pickupLocation: 'Whitefield Tech Park, Bengaluru',
    days: 3,
    totalAmount: 18000,
    status: 'Confirmed',
    paymentMethod: 'card',
  },
];

export const DEFAULT_PROFILE: UserProfile = {
  fullName: 'Aarav Sharma',
  email: 'aarav.sharma@example.com',
  phone: '+91 98450 21840',
};

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return '—';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function calculateDays(pickupDate: string, returnDate: string): number {
  if (!pickupDate || !returnDate) return 0;
  const start = new Date(`${pickupDate}T00:00:00`);
  const end = new Date(`${returnDate}T00:00:00`);
  const diffMs = end.getTime() - start.getTime();
  const days = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return days > 0 ? days : 0;
}

export function getDefaultRentalDates(): {pickupDate: string; returnDate: string} {
  return {
    pickupDate: '2027-01-08',
    returnDate: '2027-01-11',
  };
}
