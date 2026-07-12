export interface BaseApplication {
  id: string;
  type: 'vendor' | 'client';
  contactPerson: string;
  email: string;
  phone: string;
  status: string;
  createdAt: string; // ISO string format
}

export interface VendorApplication extends BaseApplication {
  type: 'vendor';
  businessName: string;
  address: string;
  website?: string;
  categories: string[];
  yearsInBusiness: string;
  portfolioLinks?: string;
  instagram?: string;
  previousClients?: string;
  areasServed: string[];
}

export interface ClientApplication extends BaseApplication {
  type: 'client';
  companyName: string;
  department: string;
  eventTitle: string;
  eventType: string;
  preferredDate: string;
  duration: string;
  expectedGuests: string;
  venuePreference: string;
  decorStyle: string;
  seatingArrangement: string;
  teaBreak: boolean;
  lunch: boolean;
  dinner: boolean;
  dietaryRequirements?: string;
  techRequirements: string[];
  premiumServices: string[];
  selectedPackage: string;
  estimatedBudget?: string;
  additionalNotes?: string;
}

export type Application = VendorApplication | ClientApplication;

export interface ApplicationRepository {
  save(application: Application): Promise<void>;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  errors?: string[];
  data?: T;
}
