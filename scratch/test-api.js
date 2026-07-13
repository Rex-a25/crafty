/**
 * Test Script for Event Craft Applications API
 * 
 * Usage:
 * 1. Start your local Next.js server: npm run dev
 * 2. Run this script using Node: node scratch/test-api.js
 */

const API_URL = 'http://127.0.0.1:3002/api/applications';

const validVendorPayload = {
  type: 'vendor',
  businessName: 'Apex Audio Visuals',
  contactPerson: 'Chinedu Okafor',
  email: 'chinedu@apexaudio.ng',
  phone: '+2348031234567',
  address: '12 Constitution Avenue, Garki, Abuja',
  website: 'https://apexaudio.ng',
  categories: ['Sound & Lighting', 'Multimedia'],
  yearsInBusiness: '3-5',
  portfolioLinks: 'https://apexaudio.ng/portfolio\nhttps://drive.google.com/drive/folders/apex-samples',
  instagram: '@apexaudio_ng',
  previousClients: 'Google Nigeria Summit, Abuja Jazz Festival',
  areasServed: ['Abuja', 'Lagos', 'Nationwide']
};

const validClientPayload = {
  type: 'client',
  companyName: 'Nesta Oil & Gas Ltd',
  department: 'Corporate Relations',
  contactPerson: 'Fatima Yusuf',
  phone: '+2348099887766',
  email: 'f.yusuf@nestaoil.com',
  eventTitle: 'Annual Executive Retreat 2026',
  eventType: 'Retreat',
  preferredDate: '2026-11-15',
  duration: 'Full Day',
  expectedGuests: '100',
  venuePreference: 'Hybrid (Indoor/Outdoor)',
  decorStyle: 'Branded Thematic',
  seatingArrangement: 'Banquet Style',
  teaBreak: true,
  lunch: true,
  dinner: false,
  dietaryRequirements: 'Halal options and gluten-free requested.',
  techRequirements: ['Photography', 'Videography', 'Sound & Lighting Systems'],
  premiumServices: ['Protocol & VIP Transport', 'Professional Ushering Team'],
  selectedPackage: 'Standard',
  estimatedBudget: '₦4,500,000',
  additionalNotes: 'Require strict adherence to brand guidelines for decoration and ushering uniforms.'
};

const invalidPayload = {
  type: 'client',
  companyName: 'X', // too short
  // missing required fields
};

const honeypotPayload = {
  ...validVendorPayload,
  honeypot: 'bot-fill-value'
};

async function testEndpoint(name, payload) {
  console.log(`\nTesting: ${name}...`);
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    console.log(`Status: ${response.status}`);
    console.log('Response:', JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Network error requesting API:', error.message);
  }
}

async function runTests() {
  console.log('Starting API integration tests...');
  
  // Test 1: Valid Vendor Submission
  await testEndpoint('Valid Vendor Application', validVendorPayload);
  
  // Test 2: Valid Client Submission
  await testEndpoint('Valid Client Application', validClientPayload);
  
  // Test 3: Invalid Submission (Validation Check)
  await testEndpoint('Invalid Client Application (Zod validation fail)', invalidPayload);
  
  // Test 4: Honeypot Trigger (Spam Prevention Check)
  await testEndpoint('Spam Submission (Honeypot filled)', honeypotPayload);

  // Test 5: Rate Limiting Check (Spamming requests)
  console.log('\nTesting Rate Limiter (Sending multiple fast requests)...');
  for (let i = 0; i < 5; i++) {
    await testEndpoint(`Rate Limit request iteration ${i+1}`, validVendorPayload);
  }
}

runTests();
