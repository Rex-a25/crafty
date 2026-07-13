import { z } from 'zod';

export const VendorSchema = z.object({
  type: z.literal('vendor'),
  businessName: z.string().min(2, 'Business name must be at least 2 characters').max(100),
  contactPerson: z.string().min(2, 'Contact person name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(7, 'Phone number must be at least 7 characters').max(20),
  address: z.string().min(5, 'Address must be at least 5 characters').max(200),
  website: z.preprocess(
    (val) => {
      if (typeof val !== 'string' || val.trim() === '') return '';
      let url = val.trim();
      if (!/^https?:\/\//i.test(url)) {
        url = `https://${url}`;
      }
      return url;
    },
    z.string().url('Invalid website URL').optional().or(z.literal(''))
  ),
  categories: z.array(z.string()).min(1, 'Select at least one category'),
  yearsInBusiness: z.enum(['1-2', '3-5', '6-10', '10+']),
  portfolioLinks: z.string().max(1000).optional(),
  instagram: z.string().max(50).optional(),
  previousClients: z.string().max(1000).optional(),
  areasServed: z.array(z.string()).min(1, 'Select at least one area served'),
  honeypot: z.string().max(100).optional(),
});

export const ClientSchema = z.object({
  type: z.literal('client'),
  companyName: z.string().min(2, 'Company name must be at least 2 characters').max(100),
  department: z.string().min(2, 'Department name must be at least 2 characters').max(100),
  contactPerson: z.string().min(2, 'Contact person name must be at least 2 characters').max(100),
  phone: z.string().min(7, 'Phone number must be at least 7 characters').max(20),
  email: z.string().email('Invalid email address'),
  eventTitle: z.string().min(2, 'Event title must be at least 2 characters').max(100),
  eventType: z.string().min(2, 'Event type is required').max(50),
  preferredDate: z.string().refine((date) => !isNaN(Date.parse(date)), 'Invalid date format'),
  duration: z.string().min(1, 'Duration is required'),
  expectedGuests: z.enum(['50', '100', '200']),
  venuePreference: z.string().min(1, 'Venue preference is required'),
  decorStyle: z.string().min(1, 'Decoration style is required'),
  seatingArrangement: z.string().min(1, 'Seating arrangement is required'),
  teaBreak: z.boolean(),
  lunch: z.boolean(),
  dinner: z.boolean(),
  dietaryRequirements: z.string().max(500).optional(),
  techRequirements: z.array(z.string()),
  premiumServices: z.array(z.string()),
  selectedPackage: z.enum(['Basic', 'Standard', 'Premium']),
  estimatedBudget: z.string().max(50).optional(),
  additionalNotes: z.string().max(1000).optional(),
  honeypot: z.string().max(100).optional(),
});

export const ApplicationSchema = z.discriminatedUnion('type', [VendorSchema, ClientSchema]);
