import { google } from 'googleapis';
import { Application, ApplicationRepository } from '@/types';
import { config } from '@/config';

export class GoogleSheetsRepository implements ApplicationRepository {
  private getAuthClient() {
    // Replace literal '\n' in private key from environment variables
    const privateKey = config.google.privateKey
      .replace(/^"|"$/g, '')
      .replace(/\\n/g, '\n');
    
    return new google.auth.JWT({
      email: config.google.clientEmail,
      key: privateKey,
      scopes: ['https://www.googleapis.com/auth/spreadsheets']
    });
  }

  async save(application: Application): Promise<void> {
    const auth = this.getAuthClient();
    const sheets = google.sheets({ version: 'v4', auth });

    // Map application properties to row columns matching request
    const timestamp = application.createdAt;
    const submissionId = application.id;
    const appType = application.type;
    const fullName = application.contactPerson;
    const email = application.email;
    const phone = application.phone;
    const status = application.status;

    let businessName = '';
    let company = '';
    let state = '';
    let city = '';
    let category = '';
    let message = '';

    if (application.type === 'vendor') {
      businessName = application.businessName;
      state = application.areasServed.join(', ');
      city = application.address;
      category = application.categories.join(', ');
      
      message = [
        `Website: ${application.website || 'None'}`,
        `Instagram: ${application.instagram || 'None'}`,
        `Years in Business: ${application.yearsInBusiness}`,
        `Areas Served: ${application.areasServed.join(', ')}`,
        `Notable Previous Clients: ${application.previousClients || 'None'}`,
        `Portfolio Links: ${application.portfolioLinks || 'None'}`,
        `Address: ${application.address}`
      ].join('\n');
    } else {
      company = application.companyName;
      city = application.venuePreference;
      category = application.eventType;
      
      const cateringServices = [];
      if (application.teaBreak) cateringServices.push('Tea Break & Coffee');
      if (application.lunch) cateringServices.push('Corporate Lunch');
      if (application.dinner) cateringServices.push('Gala Dinner');

      message = [
        `Event Title: ${application.eventTitle}`,
        `Department: ${application.department}`,
        `Preferred Date: ${application.preferredDate}`,
        `Duration: ${application.duration}`,
        `Expected Guests: ${application.expectedGuests} pax`,
        `Venue Preference: ${application.venuePreference}`,
        `Decor Style: ${application.decorStyle}`,
        `Seating Arrangement: ${application.seatingArrangement}`,
        `Catering Required: ${cateringServices.join(', ') || 'None'}`,
        `Dietary Requirements: ${application.dietaryRequirements || 'None'}`,
        `Technical Requirements: ${application.techRequirements.join(', ') || 'None'}`,
        `Premium Services: ${application.premiumServices.join(', ') || 'None'}`,
        `Selected Package: ${application.selectedPackage}`,
        `Estimated Budget: ${application.estimatedBudget || 'None'}`,
        `Additional Notes: ${application.additionalNotes || 'None'}`
      ].join('\n');
    }

    const row = [
      timestamp,
      submissionId,
      appType,
      fullName,
      email,
      phone,
      businessName,
      company,
      state,
      city,
      category,
      message,
      status
    ];

    try {
      await sheets.spreadsheets.values.append({
        spreadsheetId: config.google.spreadsheetId,
        range: `${config.google.sheetName}!A:M`,
        valueInputOption: 'USER_ENTERED',
        insertDataOption: 'INSERT_ROWS',
        requestBody: {
          values: [row],
        },
      });
    } catch (error) {
      console.error('Google Sheets Repository Error:', error);
      throw new Error('Failed to save application to database backing store');
    }
  }
}
