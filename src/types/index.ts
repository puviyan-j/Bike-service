export type ThemeMode = 'light' | 'dark';

export type JobStatus =
  | 'Pending'
  | 'In Inspection'
  | 'Work In Progress'
  | 'Waiting Parts'
  | 'Quality Check'
  | 'Ready For Delivery'
  | 'Completed'
  | 'Invoiced'
  | 'Cancelled';

export type PaymentStatus = 'Paid' | 'Partial' | 'Unpaid' | 'Overdue' | 'Refunded';

export type PaymentMethod = 'UPI' | 'Cash' | 'Card' | 'NetBanking' | 'Credit';

export type FuelLevel = 'Reserve' | '1/4' | '1/2' | '3/4' | 'Full';

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  gstin?: string;
  vehiclesCount: number;
  totalSpent: number;
  outstandingBalance: number;
  createdAt: string;
  notes?: string;
  preferredContact: 'WhatsApp' | 'SMS' | 'Call';
  loyaltyPoints: number;
}

export interface Vehicle {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  registrationNumber: string; // e.g. TN 09 BX 4812
  brand: string; // e.g. Royal Enfield, Honda, Yamaha
  model: string; // e.g. Classic 350, Activa 6G, R15 V4
  year: number;
  color: string;
  chassisNumber: string;
  engineNumber: string;
  odometerReading: number; // km
  fuelLevel: FuelLevel;
  insuranceExpiryDate: string;
  pucExpiryDate: string;
  lastServiceDate: string;
  nextServiceDue: string;
  ownershipHistory?: { ownerName: string; transferredOn: string }[];
}

export interface ServiceItem {
  id: string;
  name: string;
  category: 'Labour' | 'Maintenance' | 'Inspection' | 'Washing' | 'Custom Repair';
  standardPrice: number;
  estimatedTimeMins: number;
  gstRate: number; // e.g. 18
}

export interface SparePart {
  id: string;
  partNumber: string;
  name: string;
  brand: string;
  category: 'Engine Oil' | 'Brake System' | 'Filters' | 'Electricals' | 'Chain & Sprocket' | 'Tires & Wheels' | 'Accessories' | 'General';
  hsnCode: string; // e.g. 2710
  costPrice: number;
  sellingPrice: number;
  stockQuantity: number;
  minReorderLevel: number;
  gstRate: number; // e.g. 18 or 28
  unit: 'Pcs' | 'Litre' | 'Set' | 'Bottle' | 'Pair';
  locationBay: string;
  barcode: string;
}

export interface JobCardLineItem {
  id: string;
  type: 'Service' | 'SparePart';
  itemId: string;
  name: string;
  codeOrHsn?: string;
  quantity: number;
  unitPrice: number;
  discountPct: number;
  gstRate: number;
  totalAmount: number;
  mechanicId?: string;
}

export interface VehicleInspection {
  scratchesOrDents: string[]; // e.g. ['Tank Left Dent', 'Exhaust Scratched']
  tireCondition: 'Good' | 'Moderate' | 'Worn Out';
  brakeCondition: 'Good' | 'Needs Replacement';
  batteryStatus: 'Ok' | 'Low Charge' | 'Dead';
  electricalsWorking: boolean;
  mirrorsIntact: boolean;
  toolKitPresent: boolean;
  helmetLeft: boolean;
  fuelLevel: FuelLevel;
  odometer: number;
  beforePhotos: string[];
  afterPhotos: string[];
}

export interface JobTimelineEvent {
  id: string;
  timestamp: string;
  status: JobStatus;
  updatedBy: string;
  notes?: string;
}

export interface JobCard {
  id: string; // e.g. JC-2026-0421
  customerId: string;
  customerName: string;
  customerPhone: string;
  vehicleId: string;
  registrationNumber: string;
  brandModel: string;
  odometer: number;
  assignedMechanicId?: string;
  assignedMechanicName?: string;
  status: JobStatus;
  complaints: string[];
  mechanicNotes?: string;
  inspection: VehicleInspection;
  items: JobCardLineItem[];
  estimatedCost: number;
  finalLaborCost: number;
  finalPartsCost: number;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  createdAt: string;
  expectedDeliveryTime: string;
  completedAt?: string;
  timeline: JobTimelineEvent[];
  invoiceId?: string;
}

export interface Invoice {
  id: string; // e.g. INV-2026-089
  jobCardId?: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerAddress?: string;
  customerGstin?: string;
  registrationNumber: string;
  brandModel: string;
  invoiceDate: string;
  dueDate: string;
  items: JobCardLineItem[];
  subtotal: number;
  discountAmount: number;
  cgstAmount: number;
  sgstAmount: number;
  igstAmount: number;
  totalAmount: number;
  paidAmount: number;
  balanceDue: number;
  paymentStatus: PaymentStatus;
  paymentMethod?: PaymentMethod;
  paymentHistory: {
    id: string;
    amount: number;
    method: PaymentMethod;
    transactionRef: string;
    date: string;
    recordedBy: string;
  }[];
  termsAndConditions: string;
}

export interface Employee {
  id: string;
  name: string;
  role: 'Chief Mechanic' | 'Senior Technician' | 'Junior Mechanic' | 'Service Advisor' | 'Billing Exec' | 'Workshop Manager';
  phone: string;
  email: string;
  joiningDate: string;
  salary: number;
  dailyAttendance: 'Present' | 'On Leave' | 'Half Day' | 'Absent';
  activeJobsCount: number;
  completedJobsThisMonth: number;
  efficiencyRating: number; // e.g. 4.8 / 5
  earnedIncentiveThisMonth: number;
  avatarUrl?: string;
  skills: string[];
}

export interface SystemNotification {
  id: string;
  title: string;
  message: string;
  type: 'warning' | 'info' | 'success' | 'alert';
  timestamp: string;
  read: boolean;
  linkTab?: string;
  linkId?: string;
}

export interface WorkshopSettings {
  companyName: string;
  tagline: string;
  address: string;
  cityStatePincode: string;
  phone: string;
  email: string;
  gstin: string;
  panNumber: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  upiId: string;
  defaultInvoicePrinter: 'A4' | 'Thermal';
  invoicePrefix: string;
  jobCardPrefix: string;
  termsText: string;
  enableWhatsAppAlerts: boolean;
  enableSMSAlerts: boolean;
  whatsAppApiKey?: string;
}
